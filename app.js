/* ============================================================
   Rozumiem — single guided path. No menu, no choices.
   One button tells you what to do: run today's mission.
   ②+① blend: fixed daily mission (the engine) along a visible
   path of levels (the progress). Built for ADHD: zero decisions,
   tiny floor, instant reward, forgiving streak.
   ============================================================ */

(() => {
  "use strict";

  const { DECK, VOCAB, NOUNS, STAGES } = window;
  const KEY = "rozumiem.v2";
  const BOXES = [1, 1, 2, 4, 8, 16, 32];
  const MISSION_MAX = 4;

  /* ---------- item index ---------- */
  const ITEMS = {};
  DECK.forEach(d => ITEMS[d.id] = { ...d, kind: d.type === "glue" ? "word" : "phrase" });
  [...VOCAB, ...NOUNS].forEach(w => ITEMS[w.id] = { ...w, kind: "word" });
  // A stage unlocks once every earlier stage is fully learned (and non-empty).
  function stageUnlocked(si) {
    for (let k = 0; k < si; k++) {
      const prev = STAGES[k];
      if (!prev.nodes.length || !prev.nodes.every(n => n.items.every(seen))) return false;
    }
    return true;
  }
  const unlockedStages = () => STAGES.filter((_, i) => stageUnlocked(i));
  const curriculum = () => unlockedStages().flatMap(s => s.nodes).flatMap(n => n.items);

  /* ---------- dates ---------- */
  const todayStr = () => new Date().toLocaleDateString("en-CA");
  const addDays = (d, n) => { const t = new Date(d + "T00:00:00"); t.setDate(t.getDate() + n); return t.toLocaleDateString("en-CA"); };

  /* ---------- state ---------- */
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  let S = Object.assign({ srs: {}, log: [], connections: [], captures: [], missions: {} }, load());
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  /* ---------- SRS ---------- */
  function rate(id, got) {
    const st = S.srs[id] || { box: 0, reps: 0 };
    st.box = got ? Math.min(st.box + 1, BOXES.length - 1) : 0;
    st.due = addDays(todayStr(), BOXES[st.box]);
    st.reps = (st.reps || 0) + 1;
    S.srs[id] = st;
  }
  const seen = (id) => !!S.srs[id];

  /* ---------- streak (forgiving) ---------- */
  function markShowedUp() { const t = todayStr(); if (!S.log.includes(t)) { S.log.push(t); } }
  function streak() {
    const set = new Set(S.log); let n = 0, cur = todayStr();
    if (!set.has(cur)) cur = addDays(cur, -1);
    while (set.has(cur)) { n++; cur = addDays(cur, -1); }
    return n;
  }
  const missionsToday = () => (S.missions[todayStr()] || 0);

  /* ---------- path position ---------- */
  const nodeSeen = (n) => n.items.filter(seen).length;
  const nodeDone = (n) => n.items.length > 0 && nodeSeen(n) === n.items.length;
  // The first node (across unlocked stages) that still has something unseen.
  function currentPlace() {
    for (let i = 0; i < STAGES.length; i++) {
      if (!stageUnlocked(i)) break;
      const s = STAGES[i];
      const n = s.nodes.find(nd => nd.items.some(id => !seen(id)));
      if (n) return { stage: s, node: n };
    }
    const uns = unlockedStages();
    const last = uns[uns.length - 1];
    return { stage: last, node: last.nodes[last.nodes.length - 1] };
  }

  /* ---------- mission builder ---------- */
  function buildMission() {
    const t = todayStr();
    const C = curriculum();
    const due = C.filter(id => S.srs[id] && S.srs[id].due <= t);
    const unseen = C.filter(id => !seen(id));
    const steps = [];
    unseen.slice(0, 2).forEach(id => steps.push(id));
    due.forEach(id => { if (steps.length < MISSION_MAX && !steps.includes(id)) steps.push(id); });
    [...unseen, ...due].forEach(id => { if (steps.length < MISSION_MAX && !steps.includes(id)) steps.push(id); });
    // guarantee at least one phrase if the pool has one
    if (steps.length && !steps.some(id => ITEMS[id].kind === "phrase")) {
      const ph = [...unseen, ...due].find(id => ITEMS[id].kind === "phrase");
      if (ph) steps[steps.length - 1] = ph;
    }
    return steps;
  }

  /* ---------- speech ----------
     Primary: a pre-baked Polish clip (audio/<id>.m4a, generated with
     the Zosia pl-PL voice) — same voice on every device, works offline.
     Fallback: the browser's own Polish voice, if a clip is missing. */
  let plVoice = null;
  const pickVoice = () => { const vs = speechSynthesis.getVoices(); plVoice = vs.find(v => v.lang && v.lang.toLowerCase().startsWith("pl")) || null; };
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text, btn) {
    if (!("speechSynthesis" in window)) { if (btn) btn.classList.remove("speaking"); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "pl-PL"; u.rate = 0.82; if (plVoice) u.voice = plVoice;
    if (btn) { btn.classList.add("speaking"); u.onend = () => btn.classList.remove("speaking"); }
    speechSynthesis.speak(u);
  }
  let curAudio = null;
  function playItem(item, btn) {
    if (curAudio) { try { curAudio.pause(); } catch {} curAudio = null; }
    speechSynthesis && speechSynthesis.cancel();
    let handled = false;
    const clear = () => { if (btn) btn.classList.remove("speaking"); };
    if (btn) btn.classList.add("speaking");
    const a = new Audio(`audio/${encodeURIComponent(item.id)}.m4a`);
    curAudio = a;
    a.onended = clear;
    a.onerror = () => { if (handled) return; handled = true; clear(); speak(item.pl, btn); };
    a.play().then(() => { handled = true; }).catch(() => { if (handled) return; handled = true; clear(); speak(item.pl, btn); });
  }

  /* ---------- helpers ---------- */
  const view = document.getElementById("view");
  const H = (html) => { view.innerHTML = html; };
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;" }[c]));
  const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const $ = (id) => document.getElementById(id);
  let toastT;
  function toast(msg) { const el = $("toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 1900); }
  function confetti() {
    const cols = ["#B57BFF", "#D96BC9", "#F6995C", "#5FD0D6", "#8A5CF0"];
    for (let i = 0; i < 46; i++) {
      const c = document.createElement("div"); c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw"; c.style.background = cols[i % cols.length];
      c.style.animationDuration = (1.1 + Math.random() * 1.1) + "s";
      c.style.animationDelay = (Math.random() * 0.25) + "s";
      c.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.appendChild(c); setTimeout(() => c.remove(), 2600);
    }
  }
  function renderStreak() { $("snum").textContent = streak(); }

  /* ============================================================
     HOME — the mission hub (one clear action) + the path
     ============================================================ */
  function renderHome() {
    const node = currentPlace().node;
    const mission = buildMission();
    const words = mission.filter(id => ITEMS[id].kind === "word").length;
    const phrases = mission.filter(id => ITEMS[id].kind === "phrase").length;
    const didToday = missionsToday();

    let ctaBlock;
    if (mission.length === 0) {
      ctaBlock = `<div class="node-meta">Nothing due right now — your brain's still digesting. Come back later.</div>
                  <button class="cta secondary" id="go">Review anyway</button>`;
    } else {
      const meta = `${words} word${words!==1?"s":""}${phrases?` + ${phrases} phrase${phrases>1?"s":""}`:""} · ~2 min`;
      ctaBlock = `
        <div class="node-name">${esc(node.title)} <span style="color:var(--ink-faint);font-weight:500;font-size:14px">· ${esc(node.en)}</span></div>
        <div class="node-meta">${didToday ? "Bonus round — " : "Today's mission · "}${meta}</div>
        <div class="nodebar"><i style="width:${Math.round(nodeSeen(node)/node.items.length*100)}%"></i></div>
        <button class="cta" id="go">${didToday ? "ONE MORE MISSION" : "START MISSION"}</button>`;
    }

    H(`
      <div class="mhead">
        <div class="mkicker">${didToday ? "Nice — you showed up ✓" : "Your mission"}</div>
        <div class="mstage">What do I do today?<small>One mission. That's it. The app picks what you need.</small></div>
      </div>
      <div class="mcard">${ctaBlock}</div>
      ${renderMap()}
    `);
    if ($("go")) $("go").onclick = startMission;
    bindMap();
  }

  function renderMap() {
    const cur = currentPlace().node;
    const blocks = STAGES.map((s, i) => {
      if (!stageUnlocked(i)) {
        return `<div class="sector locked">
          <div class="sector-head">
            <div class="st">${esc(s.title)}<small>${esc(s.pl)}</small></div>
            <div class="lock">🔒 locked</div>
          </div>
          <div class="sector-blurb">${esc(s.blurb)}</div>
        </div>`;
      }
      const nodes = s.nodes.length ? s.nodes.map((n, j) => {
        const cls = nodeDone(n) ? "done" : (n === cur ? "current" : "");
        const mark = nodeDone(n) ? "✓" : (j + 1);
        return `<div class="node ${cls}">
          <div class="dotn">${mark}</div>
          <div class="nlabel">${esc(n.title)}<small>${esc(n.en)}</small></div>
          <div class="ncount">${nodeSeen(n)}/${n.items.length}</div>
        </div>`;
      }).join("") : `<div class="sector-blurb">${esc(s.blurb)} <em>(coming soon)</em></div>`;
      return `<div class="sector">
        <div class="sector-head">
          <div class="st">${esc(s.title)}<small>${esc(s.pl)}</small></div>
        </div>
        ${nodes}
      </div>`;
    }).join("");
    return `<div class="map"><div class="map-title">Your journey</div>${blocks}</div>`;
  }
  function bindMap() { /* nodes are not tappable on purpose — the path has no menu */ }

  /* ============================================================
     MISSION FLOW — fixed steps, one action each
     ============================================================ */
  let mission = [], step = 0, requeued = null;
  function startMission() { mission = buildMission(); step = 0; requeued = new Set(); if (!mission.length) return; renderStep(); }

  function renderStep() {
    const item = ITEMS[mission[step]];
    const n = mission.length;
    const tag = item.topic ? "catch the topic" : item.type === "glue" ? "glue word" : item.kind === "phrase" ? "phrase" : (item.pos === "verb" ? "verb" : "word");
    H(`
      <div class="steps-top">
        <div class="pbar"><i style="width:${Math.round(step / n * 100)}%"></i></div>
        <div class="pstep">${step + 1}/${n}</div>
      </div>
      <div class="card">
        <span class="card-tag">${tag}</span>
        ${item.img ? `<div class="img-emoji">${item.img}</div>` : ""}
        <div class="phrase">${esc(item.pl)}</div>
        <div class="pron">${esc(item.pron || "")}</div>
        <button class="listen" id="listen"><span class="play">▶</span> Listen</button>
        <div class="reveal-zone" id="rz"><button class="showbtn" id="showBtn">Show meaning</button></div>
      </div>
    `);
    $("listen").onclick = (e) => playItem(item, e.currentTarget);
    $("showBtn").onclick = () => reveal(item);
  }

  function reveal(item) {
    let body = "";
    if (item.topic) body += `<div class="topic">Catch the topic → <b>${esc(item.topic)}</b></div>`;
    body += `<div class="meaning">${esc(item.en)}</div>`;
    if (item.kind === "phrase") {
      if (item.lit) body += `<div class="literal">${esc(item.lit)}</div>`;
    } else {
      if (item.lit) body += `<div class="literal">${esc(item.lit)}</div>`;
      const forms = (item.forms || "").split("·").map(s => s.trim()).filter(Boolean)
        .map(f => `<span class="form-chip">${esc(f)}</span>`).join("");
      if (forms) body += `<div class="forms">${forms}</div>`;
      if (item.ex) body += `<div class="example"><b>${esc(item.ex)}</b> &nbsp;<span>${esc(item.exEn)}</span></div>`;
    }
    $("rz").innerHTML = `
      <div class="panel">
        ${body}
        <div class="rate">
          <button class="btn btn-ghost" id="again">Not yet</button>
          <button class="btn btn-primary" id="got">Rozumiem ✓</button>
        </div>
        <button class="heard" id="heard">✦ I heard this with my family</button>
      </div>`;
    $("got").onclick = () => nextStep(item, true);
    $("again").onclick = () => nextStep(item, false);
    $("heard").onclick = () => { addConnection(item); toast("Logged as a connection ✦"); };
  }

  function nextStep(item, got) {
    rate(item.id, got);
    // Give a missed word ONE more look later this mission — but only once,
    // so "Not yet" always moves forward and the mission always ends.
    if (!got && requeued && !requeued.has(item.id)) { requeued.add(item.id); mission.push(item.id); }
    step++;
    save(); renderStreak();
    if (step >= mission.length) return finishMission();
    renderStep();
  }

  function finishMission() {
    const t = todayStr();
    S.missions[t] = (S.missions[t] || 0) + 1;
    markShowedUp(); save(); renderStreak(); confetti();
    const s = streak();
    H(`
      <div class="done">
        <div class="seed">🛰️</div>
        <h2>MISSION COMPLETE</h2>
        <p>${s > 1 ? `Day ${s} in orbit. Small and steady — that's the whole game.` : "You showed up. That's the whole game."}</p>
        <p style="margin-top:14px;color:var(--ink)">Caught any Polish with your family today?</p>
        <div class="more">
          <button class="btn btn-ghost" id="logc">✦ Log a connection</button>
          <button class="cta" id="base">BACK TO BASE</button>
        </div>
      </div>`);
    $("logc").onclick = () => {
      const txt = prompt("What did you catch? (a word, a phrase, even just the topic)");
      if (txt && txt.trim()) { S.connections.unshift({ pl: txt.trim(), en: "", date: t }); save(); toast("Logged ✦"); }
    };
    $("base").onclick = () => switchTab("mission");
  }

  /* ============================================================
     CONNECTIONS — the trophy wall + capture-to-decode
     ============================================================ */
  function addConnection(item) { S.connections.unshift({ pl: item.pl, en: item.en, date: todayStr() }); save(); }

  function renderConnections() {
    const c = S.connections;
    const wins = c.length === 0
      ? `<div class="empty"><div class="big">✦</div><p>Every bit of real Polish you catch with your family lands here — proof the wall is coming down.</p></div>`
      : c.map(w => `<div class="win"><div class="wpl">${esc(w.pl)}</div>${w.en?`<div class="wen">${esc(w.en)}</div>`:""}<div class="wdate">caught ${fmtDate(w.date)}</div></div>`).join("");
    const caps = S.captures.length
      ? `<div class="sub-h">To decode later</div>` + S.captures.map(x => `<div class="cap"><div class="ctext">${esc(x.text)}</div><div class="cstatus">${x.status==="explained"?"explained":"waiting"}</div></div>`).join("")
      : "";
    H(`
      <div class="section-head"><h1>Connections</h1>
        <p>${c.length === 0 ? "Proof the wall is coming down." : `${c.length} moment${c.length>1?"s":""} you understood your family.`}</p></div>
      <button class="add-win" id="addC">✦ I understood something today</button>
      <button class="add-win" id="addCap">↯ Heard something I didn't get — save it</button>
      ${wins}
      ${caps}
    `);
    $("addC").onclick = () => { const t = prompt("What did you understand?"); if (t && t.trim()) { S.connections.unshift({ pl: t.trim(), en: "", date: todayStr() }); save(); renderConnections(); toast("Logged ✦"); } };
    $("addCap").onclick = () => { const t = prompt("What did you hear? (rough spelling is fine)"); if (t && t.trim()) { S.captures.unshift({ text: t.trim(), date: todayStr(), status: "new" }); save(); renderConnections(); toast("Saved to decode ↯"); } };
  }

  /* ---------- tabs ---------- */
  function switchTab(tab) {
    document.querySelectorAll(".tab").forEach(b => b.classList.toggle("is-active", b.dataset.tab === tab));
    (tab === "connections" ? renderConnections : renderHome)();
  }
  document.querySelectorAll(".tab").forEach(b => b.onclick = () => switchTab(b.dataset.tab));

  /* ---------- boot ---------- */
  renderStreak();
  renderHome();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
