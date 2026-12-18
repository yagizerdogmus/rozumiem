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
  const VERB_USES = window.VERB_USES || {};
  const KEY = "rozumiem.v2";
  const OLD_BOXES = [1, 1, 2, 4, 8, 16, 32];   // pre-2026-12-18 scheduler, only for migrating saves
  // Mission length: he picks 5 / 10 / 15 min (remembered). ~4 cards a minute.
  const LEN_CARDS = { 5: 20, 10: 40, 15: 60 };
  const GRADUATE_STEPS = 2;   // a new word needs 2 good looks in one session before it leaves the session
  const START_EASE = 2.3;     // interval growth per good review (1 → 3 → 7 → 16 → 37 days…)
  const MAX_AGAIN = 3;        // after 3 "Again"s in one session a word waits until tomorrow (mission always ends)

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

  /* ---------- spaced repetition ----------
     Each word: state "learning" (being drilled this session), "review"
     (spaced out over days, gap grows ×ease each good review) or "known"
     (he said "I know this already" — only a check every month or two).
     Grades: again / good / easy. */
  if (!S.len || !LEN_CARDS[S.len]) S.len = 5;
  // migrate old Leitner boxes → review cards, keeping their due dates
  Object.keys(S.srs).forEach(id => {
    const o = S.srs[id];
    if (!o.state) S.srs[id] = { state: "review", step: 0, ivl: OLD_BOXES[o.box || 0] || 1, ease: START_EASE, reps: o.reps || 1, lapses: 0, due: o.due || todayStr() };
  });
  // One-time (2026-12-18): words tapped "Rozumiem" under the old system were never really
  // drilled — he asked for all of them back in the queue now. Reset to a 1-day gap, due today.
  // ("known" skips are left alone.)
  if (!S.recall1) {
    Object.values(S.srs).forEach(st => { if (st.state !== "known") { if (st.state === "review") st.ivl = 1; st.due = todayStr(); } });
    S.recall1 = true; save();
  }

  // Pure: what happens to card `prev` if graded `grade`. Returns { st, again }
  // where `again` = show it again later in this same session.
  function schedule(prev, grade) {
    const t = todayStr();
    const st = prev ? { ...prev } : { state: "learning", step: 0, ivl: 0, ease: START_EASE, reps: 0, lapses: 0 };
    st.reps = (st.reps || 0) + 1;
    let again = false;
    if (st.state === "learning") {
      if (grade === "again") { st.step = 0; again = true; }
      else if (grade === "easy") { st.state = "review"; st.ivl = st.lapses ? 2 : 3; }
      else { st.step = (st.step || 0) + 1; if (st.step >= GRADUATE_STEPS) { st.state = "review"; st.ivl = 1; } else again = true; }
    } else if (st.state === "review") {
      if (grade === "again") { st.lapses = (st.lapses || 0) + 1; st.ease = Math.max(1.3, st.ease - 0.2); st.state = "learning"; st.step = 0; again = true; }
      else if (grade === "easy") { st.ivl = Math.max(st.ivl + 2, Math.round(st.ivl * st.ease * 1.3)); st.ease += 0.15; }
      else st.ivl = Math.max(st.ivl + 1, Math.round(st.ivl * st.ease));
    } else { // known
      if (grade === "again") { st.state = "learning"; st.step = 0; st.ease = START_EASE; again = true; }
      else st.ivl = Math.round(st.ivl * (grade === "easy" ? 2.5 : 2));
    }
    st.ivl = Math.min(st.ivl, 365);
    st.due = again ? t : addDays(t, st.ivl);
    return { st, again };
  }
  function whenLabel(id, grade) {
    const { st, again } = schedule(S.srs[id], grade);
    if (again) return "again soon";
    const d = st.ivl;
    return d <= 1 ? "tomorrow" : d < 30 ? `${d} days` : d < 365 ? `${Math.round(d / 30)} mo` : "1 yr";
  }
  function markKnown(id) {
    const ivl = 45 + Math.floor(Math.random() * 31);   // spread the checks out
    S.srs[id] = { ...(S.srs[id] || { reps: 0, lapses: 0 }), state: "known", step: 0, ivl, ease: START_EASE, due: addDays(todayStr(), ivl) };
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
  // Reviews that are due come first (unfinished learning words, then oldest due);
  // whatever room is left goes to new words (each new word costs ~3 looks).
  // So when reviews pile up, new words pause until you've caught up.
  function buildMission() {
    const T = LEN_CARDS[S.len];
    const t = todayStr();
    const C = curriculum();
    const rank = { learning: 0, review: 1, known: 2 };
    const due = C.filter(id => S.srs[id] && S.srs[id].due <= t)
      .sort((a, b) => (rank[S.srs[a].state] - rank[S.srs[b].state]) || S.srs[a].due.localeCompare(S.srs[b].due));
    const reviews = due.slice(0, T);
    const nNew = Math.max(0, Math.floor((T - reviews.length) / 2.5));
    const fresh = C.filter(id => !seen(id)).slice(0, nNew);
    // spread the new words evenly through the reviews
    const q = reviews.slice();
    fresh.forEach((id, i) => q.splice(Math.round((i + 1) * reviews.length / (fresh.length + 1)) + i, 0, id));
    return { queue: q, nNew: fresh.length, nRev: reviews.length, practice: false };
  }
  // Nothing due and nothing new: optional practice of the soonest-due words.
  // Practice never pushes a word further out; only "Again" counts.
  function buildPractice() {
    const ids = curriculum().filter(seen).sort((a, b) => S.srs[a].due.localeCompare(S.srs[b].due)).slice(0, LEN_CARDS[S.len]);
    return { queue: ids, nNew: 0, nRev: ids.length, practice: true };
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
  // A verb card shows one of its real sentences, rotating with each review,
  // so jedz / jesz / zjadłaś / jemy all get heard as the same verb.
  function useFor(id) {
    const u = VERB_USES[id]; if (!u || !u.length) return null;
    const k = ((S.srs[id] && S.srs[id].reps) || 0) % u.length;
    return { pl: u[k][0], en: u[k][1], label: u[k][2], clip: `${id}_${k + 1}` };
  }
  const plain = (s) => s.replace(/\*/g, "");
  const marked = (s) => esc(s).replace(/\*([^*]+)\*/g, "<mark>$1</mark>");

  function playItem(item, btn) {
    if (item.use) item = { id: item.use.clip, pl: plain(item.use.pl) };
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
  let pendingReload = false;
  function renderHome() {
    if (pendingReload) { location.reload(); return; }
    const node = currentPlace().node;
    const m = buildMission();
    const didToday = missionsToday();
    const pick = `<div class="lenpick" role="group" aria-label="Mission length">${[5, 10, 15].map(n =>
      `<button class="lenbtn${S.len === n ? " on" : ""}" data-len="${n}">${n} min</button>`).join("")}</div>`;

    let ctaBlock;
    if (m.queue.length === 0) {
      ctaBlock = `${pick}<div class="node-meta">All caught up — nothing due and no new words left right now. Your brain's digesting.</div>
                  <button class="cta secondary" id="go">PRACTICE ANYWAY</button>`;
    } else {
      const parts = [];
      if (m.nRev) parts.push(`${m.nRev} to review`);
      if (m.nNew) parts.push(`${m.nNew} new word${m.nNew !== 1 ? "s" : ""}`);
      const meta = parts.join(" · ") + (m.nNew === 0 && m.nRev >= LEN_CARDS[S.len] ? " — catching up first" : "");
      ctaBlock = `
        <div class="node-name">${esc(node.title)} <span style="color:var(--ink-faint);font-weight:500;font-size:14px">· ${esc(node.en)}</span></div>
        <div class="node-meta">${didToday ? "Bonus round · " : "Today · "}${meta}</div>
        <div class="nodebar"><i style="width:${Math.round(nodeSeen(node)/node.items.length*100)}%"></i></div>
        ${pick}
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
    if ($("go")) $("go").onclick = () => startMission(m.queue.length ? m : buildPractice());
    document.querySelectorAll(".lenbtn").forEach(b => b.onclick = () => { S.len = +b.dataset.len; save(); renderHome(); });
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
  // A mission is a queue of card ids. Words still being learned get pushed back
  // into the queue a few cards later, so a new word comes round 2+ times.
  let M = null;
  function startMission(m) {
    M = { ...m, queue: m.queue.slice(), pos: 0, againN: {}, looks: 0, known: 0, newIds: m.queue.filter(id => !seen(id)) };
    if (!M.queue.length) return;
    renderStep();
  }

  function renderStep() {
    const id = M.queue[M.pos], st = S.srs[id];
    const use = useFor(id);
    const item = use ? { ...ITEMS[id], use } : ITEMS[id];
    const tag = item.topic ? "catch the topic" : item.type === "glue" ? "glue word" : item.kind === "phrase" ? "phrase" : (item.pos === "verb" ? "verb" : "word");
    const badge = !st ? ["new", "new word"] : st.state === "learning" ? ["learning", "learning"] : st.state === "known" ? ["known", "quick check"] : ["review", "review"];
    const left = M.queue.length - M.pos;
    H(`
      <div class="steps-top">
        <div class="pbar"><i style="width:${Math.round(M.pos / M.queue.length * 100)}%"></i></div>
        <div class="pstep">${left} left</div>
      </div>
      <div class="card fcard" id="fc">
        <div class="card-top"><span class="card-tag">${tag}</span><span class="state-tag s-${badge[0]}">${badge[1]}</span></div>
        ${use ? `<div class="phrase">${marked(use.pl)}</div><div class="pron"></div>`
              : `<div class="phrase">${esc(item.pl)}</div><div class="pron">${esc(item.pron || "")}</div>`}
        <button class="listen" id="listen"><span class="play">▶</span> Listen</button>
        <div id="back"></div>
        <div class="fliphint" id="fliphint"><span>↻</span> Tap the card to flip</div>
      </div>
      ${st && st.state === "known" ? "" : `<button class="knowit" id="know">I know this already — skip it</button>`}
    `);
    $("listen").onclick = (e) => { e.stopPropagation(); playItem(item, e.currentTarget); };
    $("fc").onclick = () => { if (!$("fc").classList.contains("flipped")) flip(item); };
    if ($("know")) $("know").onclick = () => knowIt(id);
    playItem(item, $("listen"));
  }

  function flip(item) {
    const fc = $("fc");
    fc.classList.add("flipped", "flipping");
    setTimeout(() => { reveal(item); fc.classList.remove("flipping"); }, 170);
  }

  function reveal(item) {
    let body = "";
    if (item.img) body += `<div class="img-emoji">${item.img}</div>`;
    if (item.topic) body += `<div class="topic">Catch the topic → <b>${esc(item.topic)}</b></div>`;
    if (item.use) {
      // verb card: the sentence's meaning, then which verb it is and what form
      body += `<div class="meaning">${esc(item.use.en)}</div>`;
      body += `<div class="verbroot"><span>from</span> <b>${esc(item.pl)}</b> · ${esc(item.en)}<div class="uselabel">${esc(item.use.label)}</div></div>`;
      const forms = (item.forms || "").split("·").map(s => s.trim()).filter(Boolean)
        .map(f => `<span class="form-chip">${esc(f)}</span>`).join("");
      if (forms) body += `<div class="forms">${forms}</div>`;
    } else {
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
    }
    const lbl = (g) => (M.practice && g !== "again") ? "no change" : whenLabel(item.id, g);
    $("fliphint").remove();
    $("back").innerHTML = `
      <div class="panel">
        ${body}
        <div class="grades">
          <button class="gbtn g-again" data-g="again">Again<small>${lbl("again")}</small></button>
          <button class="gbtn g-good" data-g="good">Got it<small>${lbl("good")}</small></button>
          <button class="gbtn g-easy" data-g="easy">Easy<small>${lbl("easy")}</small></button>
        </div>
        <button class="heard" id="heard">✦ I heard this with my family</button>
      </div>`;
    document.querySelectorAll(".gbtn").forEach(b => b.onclick = (e) => { e.stopPropagation(); grade(item.id, b.dataset.g); });
    $("heard").onclick = (e) => { e.stopPropagation(); addConnection(item.use ? { pl: plain(item.use.pl), en: item.use.en } : item); toast("Logged as a connection ✦"); };
  }

  function grade(id, g) {
    if (!(M.practice && g !== "again")) {
      const { st, again } = schedule(S.srs[id], g);
      let requeue = again;
      if (g === "again") {
        M.againN[id] = (M.againN[id] || 0) + 1;
        // stubborn word: stop drilling it today, it comes back first thing tomorrow
        if (M.againN[id] >= MAX_AGAIN) { requeue = false; st.due = addDays(todayStr(), 1); }
      }
      S.srs[id] = st;
      if (requeue) M.queue.splice(Math.min(M.pos + 1 + (g === "again" ? 3 : 6), M.queue.length), 0, id);
    }
    advance();
  }

  function knowIt(id) {
    markKnown(id);
    M.known++;
    M.queue = M.queue.filter((x, i) => i <= M.pos || x !== id);
    toast("Skipped ✓ — a quick check in a month or two");
    advance();
  }

  function advance() {
    M.looks++; M.pos++;
    save(); renderStreak();
    if (M.pos >= M.queue.length) return finishMission();
    renderStep();
  }

  function finishMission() {
    const t = todayStr();
    S.missions[t] = (S.missions[t] || 0) + 1;
    markShowedUp(); save(); renderStreak(); confetti();
    const s = streak();
    const banked = M.newIds.filter(id => S.srs[id] && S.srs[id].state === "review").length;
    const stats = [`${M.looks} cards`];
    if (banked) stats.push(`${banked} new word${banked !== 1 ? "s" : ""} in the bank`);
    if (M.known) stats.push(`${M.known} marked known`);
    H(`
      <div class="done">
        <div class="seed">🛰️</div>
        <h2>MISSION COMPLETE</h2>
        <div class="dstats">${stats.join(" · ")}</div>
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
  // Updates: check for a new version whenever the app is opened or brought back from the
  // background (iPhone PWAs often resume without reloading). When a new version takes over,
  // reload at the next safe moment — never in the middle of a mission.
  if ("serviceWorker" in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
    }).catch(() => {});
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController) return;            // first install, nothing to refresh
      if (!M || !$("fc")) location.reload(); else pendingReload = true;
    });
  }
})();
