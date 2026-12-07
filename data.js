/* ============================================================
   Seed deck — the HOME world: things a Polish mama says to her small
   daughter (commands + comfort), things she narrates about HERSELF
   ("I'm going to clean now", 1st-person), plus the "glue" words that
   make fast speech impossible to follow until you know them.

   Fields:
     pl      Polish
     en      meaning
     lit     (optional) literal / note that helps it stick
     pron    rough English-ish pronunciation
     type    'phrase' | 'glue'
   Daughter → feminine forms are used on purpose.
   ============================================================ */

window.DECK = [
  // ── everyday commands & routine ───────────────────────────
  { id: "p01", type: "phrase", pl: "Chodź tutaj.",        en: "Come here.",                pron: "hohtch TOO-tie" },
  { id: "p02", type: "phrase", pl: "Już idziemy.",         en: "We're going now.",          pron: "yoosh ee-DJEH-myh", lit: "już = now/already — you'll hear it constantly" },
  { id: "p03", type: "phrase", pl: "Poczekaj chwilę.",     en: "Wait a moment.",            pron: "po-CHEH-kai HFEE-leh" },
  { id: "p04", type: "phrase", pl: "Daj mi rękę.",         en: "Give me your hand.",        pron: "dai mee REN-keh" },
  { id: "p05", type: "phrase", pl: "Umyj ręce.",           en: "Wash your hands.",          pron: "OO-myh REN-tseh" },
  { id: "p06", type: "phrase", pl: "Czas spać.",           en: "Time to sleep.",            pron: "chas spahtch" },
  { id: "p07", type: "phrase", pl: "Usiądź, proszę.",      en: "Sit down, please.",         pron: "OO-shawntch PRO-sheh" },
  { id: "p08", type: "phrase", pl: "Zostaw to.",           en: "Leave it / put that down.", pron: "ZOS-taf toh" },
  { id: "p09", type: "phrase", pl: "Chodźmy do łazienki.", en: "Let's go to the bathroom.", pron: "HOHTCH-myh do wah-ZHEN-kee" },
  { id: "p10", type: "phrase", pl: "Nie teraz.",           en: "Not now.",                  pron: "nyeh TEH-ras" },

  // ── eating & wanting ──────────────────────────────────────
  { id: "p11", type: "phrase", pl: "Jesteś głodna?",       en: "Are you hungry?",           pron: "YES-tesh GWOD-nah", lit: "głodna = hungry (said to a girl)" },
  { id: "p12", type: "phrase", pl: "Chcesz pić?",          en: "Do you want a drink?",      pron: "htsesh peetch" },
  { id: "p13", type: "phrase", pl: "Zjedz jeszcze trochę.",en: "Eat a little more.",        pron: "zyedz YESH-cheh TRO-heh" },
  { id: "p14", type: "phrase", pl: "Chcesz jeszcze?",      en: "Do you want more?",         pron: "htsesh YESH-cheh" },
  { id: "p15", type: "phrase", pl: "Już nie chcę.",        en: "I don't want (any) more.",  pron: "yoosh nyeh htseh", lit: "the answer you'll hear back from her" },

  // ── feelings, comfort, affection ──────────────────────────
  { id: "p16", type: "phrase", pl: "Nie płacz.",           en: "Don't cry.",                pron: "nyeh pwahch" },
  { id: "p17", type: "phrase", pl: "Już dobrze.",          en: "It's okay now. / There there.", pron: "yoosh DOB-zheh" },
  { id: "p18", type: "phrase", pl: "Kocham cię.",          en: "I love you.",               pron: "KO-hahm cheh" },
  { id: "p19", type: "phrase", pl: "Daj buzi.",            en: "Give a kiss.",              pron: "dai BOO-zhee" },
  { id: "p20", type: "phrase", pl: "Jesteś zmęczona?",     en: "Are you tired?",            pron: "YES-tesh zmen-CHO-nah" },

  // ── attention & praise ────────────────────────────────────
  { id: "p21", type: "phrase", pl: "Spójrz na mnie.",      en: "Look at me.",               pron: "spooysh nah mnyeh" },
  { id: "p22", type: "phrase", pl: "Co robisz?",           en: "What are you doing?",       pron: "tso RO-beesh" },
  { id: "p23", type: "phrase", pl: "Pokaż mi.",            en: "Show me.",                  pron: "PO-kash mee" },
  { id: "p24", type: "phrase", pl: "Brawo! Grzeczna dziewczynka.", en: "Well done! Good girl.", pron: "BRAH-vo GZHECH-nah djev-CHIN-kah" },
  { id: "p25", type: "phrase", pl: "Ostrożnie!",           en: "Careful!",                  pron: "os-TROZH-nyeh" },

  // ── Mama about HERSELF: "I'm going to…", 1st-person narration ─
  { id: "p26", type: "phrase", pl: "Zaraz wracam.",        en: "I'll be right back.",       pron: "ZAH-ras VRAH-tsam", lit: "zaraz = in a sec · wracam = I (fem/masc same) come back" },
  { id: "p27", type: "phrase", pl: "Idę do kuchni.",       en: "I'm going to the kitchen.", pron: "EE-deh do KOOH-nyee", lit: "idę = I'm going (on foot)" },
  { id: "p28", type: "phrase", pl: "Muszę posprzątać.",    en: "I have to tidy up.",        pron: "MOO-sheh po-SPSHOWN-tatch", lit: "muszę = I have to — you'll hear this constantly" },
  { id: "p29", type: "phrase", pl: "Robię obiad.",         en: "I'm making lunch.",         pron: "RO-byeh OH-byat" },
  { id: "p30", type: "phrase", pl: "Muszę się przygotować.",en:"I have to get ready.",      pron: "MOO-sheh sheh pshi-go-TO-vatch", lit: "się = -self (getting oneself ready)" },
  { id: "p31", type: "phrase", pl: "Idę pod prysznic.",    en: "I'm going for a shower.",   pron: "EE-deh pot PRISH-nyits" },
  { id: "p32", type: "phrase", pl: "Jestem zmęczona.",     en: "I'm tired.",                pron: "YES-tem zmen-CHO-nah", lit: "zmęczona = tired, said by a woman (-a ending)" },
  { id: "p33", type: "phrase", pl: "Sprzątam teraz.",      en: "I'm cleaning now.",         pron: "SPSHOWN-tam TEH-ras" },
  { id: "p34", type: "phrase", pl: "Muszę iść.",           en: "I have to go.",             pron: "MOO-sheh eeshtch" },
  { id: "p35", type: "phrase", pl: "Zaraz to zrobię.",     en: "I'll do it in a moment.",   pron: "ZAH-ras to ZRO-byeh", lit: "zrobię = I'll get it done (one-off, finished action)" },
  { id: "p36", type: "phrase", pl: "Idę do pracy.",        en: "I'm going to work.",        pron: "EE-deh do PRAH-tsih" },
  { id: "p37", type: "phrase", pl: "Muszę coś zrobić.",    en: "I have to do something.",   pron: "MOO-sheh tsosh ZRO-beetch" },

  // ── STAGE 2 · adult conversation: catch the TOPIC, not every word ─
  { id: "p38", type: "phrase", topic: "Weather & plans ☁️",      pl: "Myślę, że jutro będzie padać.", en: "I think it'll rain tomorrow.", pron: "MISH-leh zheh YOO-tro BEN-jeh PAH-datch" },
  { id: "p39", type: "phrase", topic: "A family visit 🚗",        pl: "Jedziemy do babci.",      en: "We're going to grandma's.",  pron: "yeh-DJEH-myh do BAHB-chee" },
  { id: "p40", type: "phrase", topic: "Health 🩺",                pl: "Muszę iść do lekarza.",   en: "I have to go to the doctor.", pron: "MOO-sheh eeshtch do leh-KAH-zhah" },
  { id: "p41", type: "phrase", topic: "The food 🍽️",             pl: "To było bardzo smaczne.", en: "That was very tasty.",       pron: "to BIH-wo BAR-dzo SMACH-neh" },
  { id: "p42", type: "phrase", topic: "The kids 👶",              pl: "Dziecko już śpi.",        en: "The child's asleep now.",    pron: "DJETS-ko yoosh shpee" },
  { id: "p43", type: "phrase", topic: "Money 💰",                 pl: "Wszystko jest takie drogie.", en: "Everything's so expensive.", pron: "FSHIST-ko yest TAH-kyeh DRO-gyeh" },
  { id: "p44", type: "phrase", topic: "A greeting 👋",            pl: "Jak się masz?",           en: "How are you?",               pron: "yahk sheh mash" },
  { id: "p45", type: "phrase", topic: "Catching up 💬",           pl: "Co u ciebie?",            en: "What's new with you?",       pron: "tso oo CHEH-byeh" },
  { id: "p46", type: "phrase", topic: "A story from the past ⏪", pl: "Pamiętasz, jak…?",        en: "Do you remember when…?",     pron: "pah-MYEN-tash yahk" },
  { id: "p47", type: "phrase", topic: "Work 💼",                  pl: "Muszę wracać do pracy.",  en: "I have to get back to work.", pron: "MOO-sheh VRAH-tsatch do PRAH-tsih" },

  // ── STAGE 1 depth · more of what Mama says at home ─────────
  { id: "p48", type: "phrase", pl: "Idziemy spać.",        en: "We're going to sleep.",     pron: "ee-DJEH-myh spatch" },
  { id: "p49", type: "phrase", pl: "Umyjemy zęby.",        en: "Let's brush our teeth.",    pron: "oo-my-YEH-myh ZEM-byh" },
  { id: "p50", type: "phrase", pl: "Gdzie jest miś?",      en: "Where's teddy?",            pron: "gjeh yest meesh" },
  { id: "p51", type: "phrase", pl: "Chodź na rączki.",     en: "Come, up you come.",        pron: "hotch nah RONCH-kee", lit: "“na rączki” = into my arms (to be picked up)" },
  { id: "p52", type: "phrase", pl: "Nie wkładaj tego do buzi.", en: "Don't put that in your mouth.", pron: "nyeh FKWAH-dai TEH-go do BOO-zhee" },
  { id: "p53", type: "phrase", pl: "Zobacz, piesek!",      en: "Look, a doggy!",            pron: "ZO-bach PYE-sek" },
  { id: "p54", type: "phrase", pl: "Jesteś taka duża!",    en: "You're so big!",            pron: "YES-tesh TAH-kah DOO-zhah", lit: "taka / duża = feminine (said to a girl)" },
  { id: "p55", type: "phrase", pl: "Powiedz dziękuję.",    en: "Say thank you.",            pron: "PO-vyedz djen-KOO-yeh" },
  { id: "p56", type: "phrase", pl: "Idziemy na spacer.",   en: "We're going for a walk.",   pron: "ee-DJEH-myh nah SPAH-tser" },
  { id: "p57", type: "phrase", pl: "Masz brudne rączki.",  en: "Your hands are dirty.",     pron: "mash BROOD-neh RONCH-kee" },
  { id: "p58", type: "phrase", pl: "Zjedz śniadanie.",     en: "Eat your breakfast.",       pron: "zyedz shnyah-DAH-nyeh" },
  { id: "p59", type: "phrase", pl: "Daj to mamie.",        en: "Give it to mummy.",         pron: "dai to MAH-myeh" },
  { id: "p60", type: "phrase", pl: "Już późno.",           en: "It's late now.",            pron: "yoosh POOZH-no" },

  // ── STAGE 2 depth · more adult conversation (catch the topic) ─
  { id: "p61", type: "phrase", topic: "Catching up 💬",      pl: "Długo się nie widzieliśmy.", en: "We haven't seen each other in ages.", pron: "DWOO-go sheh nyeh vee-dje-LEESH-myh" },
  { id: "p62", type: "phrase", topic: "A greeting 👋",       pl: "Jak leci?",               en: "How's it going?",            pron: "yahk LEH-tsee" },
  { id: "p63", type: "phrase", topic: "Catching up 💬",      pl: "Co słychać?",             en: "What's new?",                pron: "tso SWIH-hatch" },
  { id: "p64", type: "phrase", topic: "Offering a drink ☕",  pl: "Napijesz się kawy?",      en: "Fancy a coffee?",            pron: "nah-PEE-yesh sheh KAH-vyh" },
  { id: "p65", type: "phrase", topic: "At the table 🍽️",     pl: "Smacznego!",              en: "Enjoy your meal!",           pron: "smach-NEH-go" },
  { id: "p66", type: "phrase", topic: "Busy / work ⏳",       pl: "Jestem bardzo zajęty.",   en: "I'm very busy.",             pron: "YES-tem BAR-dzo zah-YEN-ty" },
  { id: "p67", type: "phrase", topic: "Weather ☁️",          pl: "Pogoda jest okropna.",    en: "The weather's awful.",       pron: "po-GO-dah yest o-KROP-nah" },
  { id: "p68", type: "phrase", topic: "The kids 👶",         pl: "Dzieci szybko rosną.",    en: "Kids grow up so fast.",      pron: "DJEH-chee SHIB-ko ROS-non" },
  { id: "p69", type: "phrase", topic: "Saying goodbye 👋",   pl: "Muszę już iść.",          en: "I have to go now.",          pron: "MOO-sheh yoosh eeshtch" },
  { id: "p70", type: "phrase", topic: "Saying goodbye 👋",   pl: "Trzymaj się!",            en: "Take care!",                 pron: "TSHIH-mai sheh" },

  // ── STAGE 3 · your daughter talking back (toddler Polish) ──
  { id: "p71", type: "phrase", pl: "Mama, patrz!",         en: "Mummy, look!",              pron: "MAH-mah pahtsh", lit: "her constant running commentary" },
  { id: "p72", type: "phrase", pl: "Ja sama!",             en: "Me, by myself!",            pron: "yah SAH-mah", lit: "sama = a girl doing it herself" },
  { id: "p73", type: "phrase", pl: "Nie chcę!",            en: "I don't want to!",          pron: "nyeh htseh" },
  { id: "p74", type: "phrase", pl: "Moje!",               en: "Mine!",                     pron: "MO-yeh" },
  { id: "p75", type: "phrase", pl: "Co to?",               en: "What's this?",              pron: "tso to", lit: "a toddler's favourite question" },
  { id: "p76", type: "phrase", pl: "Jeszcze raz!",         en: "Again!",                    pron: "YESH-cheh rahs" },
  { id: "p77", type: "phrase", pl: "Boli!",                en: "It hurts!",                 pron: "BO-lee" },
  { id: "p78", type: "phrase", pl: "Nie ma.",              en: "All gone.",                 pron: "nyeh mah", lit: "toddler for “it's gone / finished”" },
  { id: "p79", type: "phrase", pl: "Chcę pić.",            en: "I want a drink.",           pron: "htseh peetch" },
  { id: "p80", type: "phrase", pl: "Gdzie tata?",          en: "Where's daddy?",            pron: "gjeh TAH-tah" },
  { id: "p81", type: "phrase", pl: "Mama, chodź!",         en: "Mummy, come!",              pron: "MAH-mah hotch" },
  { id: "p82", type: "phrase", pl: "Daj, daj!",            en: "Gimme, gimme!",             pron: "dai dai" },
  { id: "p83", type: "phrase", pl: "Chcę jeszcze.",        en: "I want more.",              pron: "htseh YESH-cheh" },

  // ── the glue: tiny words that wreck comprehension ─────────
  { id: "g01", type: "glue", pl: "już",      en: "already / now",          pron: "yoosh",      lit: "“Już idziemy” = we're going NOW. “Już nie” = not any more." },
  { id: "g02", type: "glue", pl: "jeszcze",  en: "still / yet / more",     pron: "YESH-cheh",  lit: "“jeszcze raz” = one more time. “jeszcze nie” = not yet." },
  { id: "g03", type: "glue", pl: "teraz",    en: "now",                    pron: "TEH-ras",    lit: "“nie teraz” = not now." },
  { id: "g04", type: "glue", pl: "tylko",    en: "only / just",            pron: "TIL-ko",     lit: "“tylko trochę” = just a little." },
  { id: "g05", type: "glue", pl: "bo",       en: "because",                pron: "bo",         lit: "tiny word, carries the whole reason in a sentence." },
  { id: "g06", type: "glue", pl: "żeby",     en: "so that / (in order) to",pron: "ZHEH-byh",   lit: "“chodź, żeby…” = come so that… — flags a reason is coming." },
  { id: "g07", type: "glue", pl: "może",     en: "maybe / perhaps",        pron: "MO-zheh" },
  { id: "g08", type: "glue", pl: "przecież", en: "but… / after all",       pron: "PSHEH-chesh",lit: "emphatic — “but you KNOW this already”. Very common, easy to miss." },
  { id: "g09", type: "glue", pl: "zaraz",    en: "in a moment / right away",pron: "ZAH-ras",   lit: "“zaraz” = hang on, one sec." },
  { id: "g10", type: "glue", pl: "potem",    en: "later / afterwards",     pron: "PO-tem",     lit: "“potem” = we'll do it later." },

  // ── question words: catching these tells you the SHAPE of what's asked ─
  { id: "g11", type: "glue", pl: "kto",      en: "who",                    pron: "kto",        lit: "catch this and you know they're asking about a person." },
  { id: "g12", type: "glue", pl: "co",       en: "what",                   pron: "tso" },
  { id: "g13", type: "glue", pl: "gdzie",    en: "where",                  pron: "gjeh" },
  { id: "g14", type: "glue", pl: "kiedy",    en: "when",                   pron: "KYEH-dy" },
  { id: "g15", type: "glue", pl: "dlaczego", en: "why",                    pron: "dlah-CHEH-go" },
  { id: "g16", type: "glue", pl: "jak",      en: "how",                    pron: "yahk",       lit: "“jak się masz?” = how are you?" },
  { id: "g17", type: "glue", pl: "jutro",    en: "tomorrow",               pron: "YOO-tro" },
  { id: "g18", type: "glue", pl: "wczoraj",  en: "yesterday",              pron: "FCHO-rai" },

  // ── NEW (2026-12-07) · more of what Mama says at home ──────
  { id: "p84", type: "phrase", pl: "Nie rusz.",          en: "Don't touch.",              pron: "nyeh roosh" },
  { id: "p85", type: "phrase", pl: "Oddaj to.",          en: "Give it back.",             pron: "OD-dai toh" },
  { id: "p86", type: "phrase", pl: "Chodź do mnie.",     en: "Come to me.",               pron: "hotch do mnyeh" },
  { id: "p87", type: "phrase", pl: "Przestań.",          en: "Stop it.",                  pron: "PSHES-tahn" },
  { id: "p88", type: "phrase", pl: "Co się stało?",      en: "What happened?",            pron: "tso sheh STAH-wo" },
  { id: "p89", type: "phrase", pl: "Gdzie boli?",        en: "Where does it hurt?",       pron: "gjeh BO-lee" },
  { id: "p90", type: "phrase", pl: "Dobranoc.",          en: "Good night.",               pron: "do-BRAH-nots" },
  { id: "p91", type: "phrase", pl: "Umyj buzię.",        en: "Wash your face.",           pron: "OO-myh BOO-zheh", lit: "buzia = little face/mouth (to a child)" },
  { id: "p92", type: "phrase", pl: "Zaraz zjemy.",       en: "We'll eat in a moment.",    pron: "ZAH-ras ZYEH-myh" },
  { id: "p93", type: "phrase", pl: "Powoli.",            en: "Slowly. / Easy does it.",   pron: "po-VO-lee" },

  // ── NEW · more adult conversation (catch the topic) ────────
  { id: "p94", type: "phrase", topic: "Catching up 💬", pl: "Jak minął dzień?",       en: "How was your day?",          pron: "yahk MEE-now djehn" },
  { id: "p95", type: "phrase", topic: "The kids 👶",    pl: "Jak dzieci?",            en: "How are the kids?",          pron: "yahk DJEH-chee" },
  { id: "p96", type: "phrase", topic: "Plans 🚗",       pl: "Kiedy przyjedziecie?",   en: "When are you coming over?",  pron: "KYEH-dy pshi-yeh-DJEH-cheh" },
  { id: "p97", type: "phrase", topic: "Agreeing 👍",    pl: "No właśnie!",            en: "Exactly! / Right!",          pron: "no VWASH-nyeh" },
  { id: "p98", type: "phrase", topic: "Prices 💰",      pl: "Strasznie drogo.",       en: "Awfully expensive.",         pron: "STRASH-nyeh DRO-go" },
  { id: "p99", type: "phrase", topic: "Dashing off ⏳", pl: "Muszę lecieć.",          en: "I've got to run.",           pron: "MOO-sheh LEH-chetch", lit: "lecieć = to fly; here = dash off" },

  // ── NEW · your daughter talking back (toddler Polish) ──────
  { id: "p100", type: "phrase", pl: "Tam!",             en: "There! (pointing)",         pron: "tahm" },
  { id: "p101", type: "phrase", pl: "Pa pa!",           en: "Bye bye!",                  pron: "pah pah" },
  { id: "p102", type: "phrase", pl: "Mamo!",            en: "Mummy! (calling you)",      pron: "MAH-mo", lit: "the shape she uses to call out to you" },
  { id: "p103", type: "phrase", pl: "Do góry!",         en: "Up! (pick me up)",          pron: "do GOO-ry" },
  { id: "p104", type: "phrase", pl: "Koniec.",          en: "Finished. / All done.",     pron: "KO-nyets" },
  { id: "p105", type: "phrase", pl: "Chcę to.",         en: "I want this.",              pron: "htseh toh" },

  // ── NEW glue · the connectors adult speech leans on ────────
  { id: "g19", type: "glue", pl: "naprawdę",   en: "really",             pron: "nah-PRAHV-deh", lit: "“naprawdę?” = really? — flags surprise/doubt" },
  { id: "g20", type: "glue", pl: "chyba",      en: "probably / I guess", pron: "HIH-bah",       lit: "hedging word — “chyba tak” = I think so" },
  { id: "g21", type: "glue", pl: "właśnie",    en: "exactly / just now", pron: "VWASH-nyeh",    lit: "“no właśnie!” = exactly! — strong agreement" },
  { id: "g22", type: "glue", pl: "oczywiście", en: "of course",          pron: "o-chi-VEESH-cheh" },
];

/* ============================================================
   VOCAB — words to build from (~60 known → more). Verb-first,
   because that's the gap. Verbs are shown the way you'll HEAR
   them (common conjugated forms) + a real example, not lonely
   infinitives. pos: verb | adv | adj
   ============================================================ */

window.VOCAB = [
  // ── core verbs ────────────────────────────────────────────
  { id: "v01", pos: "verb", pl: "być",       en: "to be",            forms: "jestem · jesteś · jest", ex: "Jesteś głodna?", exEn: "Are you hungry?", pron: "byh-ch (soft ch)" },
  { id: "v02", pos: "verb", pl: "mieć",      en: "to have",          forms: "mam · masz · ma",        ex: "Masz to?", exEn: "Do you have it?", pron: "myetch" },
  { id: "v03", pos: "verb", pl: "chcieć",    en: "to want",          forms: "chcę · chcesz · chce",   ex: "Chcesz pić?", exEn: "Do you want a drink?", pron: "HTCHETCH" },
  { id: "v04", pos: "verb", pl: "móc",       en: "can / to be able", forms: "mogę · możesz · może",   ex: "Możesz to zrobić.", exEn: "You can do it.", pron: "moots" },
  { id: "v05", pos: "verb", pl: "iść",       en: "to go (on foot)",  forms: "idę · idziesz · idziemy",ex: "Już idziemy.", exEn: "We're going now.", pron: "eeshtch" },
  { id: "v06", pos: "verb", pl: "jeść",      en: "to eat",           forms: "jem · jesz · je",        ex: "Zjedz trochę.", exEn: "Eat a little.", pron: "yeshtch" },
  { id: "v07", pos: "verb", pl: "pić",       en: "to drink",         forms: "piję · pijesz · pije",   ex: "Pij wodę.", exEn: "Drink water.", pron: "peetch" },
  { id: "v08", pos: "verb", pl: "robić",     en: "to do / make",     forms: "robię · robisz · robi",  ex: "Co robisz?", exEn: "What are you doing?", pron: "RO-beetch" },
  { id: "v09", pos: "verb", pl: "wiedzieć",  en: "to know (a fact)", forms: "wiem · wiesz · wie",     ex: "Nie wiem.", exEn: "I don't know.", pron: "VYEH-djetch" },
  { id: "v10", pos: "verb", pl: "widzieć",   en: "to see",           forms: "widzę · widzisz · widzi",ex: "Widzisz to?", exEn: "Do you see it?", pron: "VEE-djetch" },
  { id: "v11", pos: "verb", pl: "dać",       en: "to give",          forms: "daj · dam · da",         ex: "Daj mi rękę.", exEn: "Give me your hand.", pron: "datch" },
  { id: "v12", pos: "verb", pl: "mówić",     en: "to speak / say",   forms: "mówię · mówisz · mówi",  ex: "Co mówisz?", exEn: "What are you saying?", pron: "MOO-veetch" },
  { id: "v13", pos: "verb", pl: "słuchać",   en: "to listen",        forms: "słucham · słuchaj",      ex: "Słuchaj mnie.", exEn: "Listen to me.", pron: "SWOO-hatch" },
  { id: "v14", pos: "verb", pl: "czekać",    en: "to wait",          forms: "czekam · czekaj",        ex: "Poczekaj chwilę.", exEn: "Wait a moment.", pron: "CHEH-katch" },
  { id: "v15", pos: "verb", pl: "spać",      en: "to sleep",         forms: "śpię · śpisz · śpi",     ex: "Czas spać.", exEn: "Time to sleep.", pron: "spatch" },
  { id: "v16", pos: "verb", pl: "płakać",    en: "to cry",           forms: "płaczę · płacze",        ex: "Nie płacz.", exEn: "Don't cry.", pron: "PWAH-katch" },
  { id: "v17", pos: "verb", pl: "bawić się", en: "to play",          forms: "bawię się · baw się",    ex: "Baw się ładnie.", exEn: "Play nicely.", pron: "BAH-veetch sheh" },
  { id: "v18", pos: "verb", pl: "myć",       en: "to wash",          forms: "myję · myj · umyj",      ex: "Umyj ręce.", exEn: "Wash your hands.", pron: "mitch" },
  { id: "v19", pos: "verb", pl: "usiąść",    en: "to sit down",      forms: "usiądź · siądź",         ex: "Usiądź, proszę.", exEn: "Sit down, please.", pron: "OO-shawntch" },
  { id: "v20", pos: "verb", pl: "lubić",     en: "to like",          forms: "lubię · lubisz · lubi",  ex: "Lubisz to?", exEn: "Do you like it?", pron: "LOO-beetch" },
  { id: "v21", pos: "verb", pl: "kochać",    en: "to love",          forms: "kocham · kochasz",       ex: "Kocham cię.", exEn: "I love you.", pron: "KO-hatch" },
  { id: "v22", pos: "verb", pl: "pomóc",     en: "to help",          forms: "pomagam · pomóż",        ex: "Pomóż mi.", exEn: "Help me.", pron: "PO-moots" },
  { id: "v23", pos: "verb", pl: "otworzyć",  en: "to open",          forms: "otwórz · otwieram",      ex: "Otwórz buzię.", exEn: "Open your mouth.", pron: "ot-FOH-zhitch" },
  { id: "v24", pos: "verb", pl: "zamknąć",   en: "to close",         forms: "zamknij · zamykam",      ex: "Zamknij drzwi.", exEn: "Close the door.", pron: "ZAHMK-nawntch" },
  { id: "v25", pos: "verb", pl: "spojrzeć",  en: "to look",          forms: "spójrz · patrz",         ex: "Spójrz na mnie.", exEn: "Look at me.", pron: "SPOOY-zhetch" },
  { id: "v26", pos: "verb", pl: "wziąć",     en: "to take",          forms: "weź · wezmę",            ex: "Weź to.", exEn: "Take it.", pron: "vzhawntch" },
  { id: "v27", pos: "verb", pl: "zostawić",  en: "to leave (sth)",   forms: "zostaw · zostawiam",     ex: "Zostaw to.", exEn: "Leave it.", pron: "zos-TAH-veetch" },
  { id: "v28", pos: "verb", pl: "chodzić",   en: "to come / walk",   forms: "chodź · chodźmy",        ex: "Chodź tutaj.", exEn: "Come here.", pron: "HO-djeetch" },
  { id: "v29", pos: "verb", pl: "potrzebować",en:"to need",          forms: "potrzebuję",             ex: "Potrzebuję pomocy.", exEn: "I need help.", pron: "po-tsheh-BO-vatch" },
  { id: "v30", pos: "verb", pl: "dziękować", en: "to thank",         forms: "dziękuję",               ex: "Dziękuję.", exEn: "Thank you.", pron: "djen-KOO-vatch" },
  { id: "v31", pos: "verb", pl: "przepraszać",en:"to apologise",     forms: "przepraszam",            ex: "Przepraszam.", exEn: "Sorry.", pron: "psheh-PRAH-shatch" },
  { id: "v32", pos: "verb", pl: "stać",      en: "to stand / stop",  forms: "stoję · stój",           ex: "Stój!", exEn: "Stop! / Stand!", pron: "statch" },

  // ── verbs for self-narration ("I'm doing…") ───────────────
  { id: "v33", pos: "verb", pl: "musieć",     en: "must / to have to", forms: "muszę · musisz · musi",  ex: "Muszę iść.", exEn: "I have to go.", pron: "MOO-shetch" },
  { id: "v34", pos: "verb", pl: "sprzątać",   en: "to tidy / clean",   forms: "sprzątam · posprzątać",  ex: "Muszę posprzątać.", exEn: "I have to tidy up.", pron: "SPSHOWN-tatch" },
  { id: "v35", pos: "verb", pl: "wracać",     en: "to come back",      forms: "wracam · wrócę",         ex: "Zaraz wracam.", exEn: "I'll be right back.", pron: "VRAH-tsatch" },
  { id: "v36", pos: "verb", pl: "gotować",    en: "to cook",           forms: "gotuję · gotujesz",      ex: "Gotuję obiad.", exEn: "I'm cooking lunch.", pron: "go-TO-vatch" },
  { id: "v37", pos: "verb", pl: "przygotować się", en: "to get ready", forms: "przygotuję się · muszę się przygotować", ex: "Muszę się przygotować.", exEn: "I have to get ready.", pron: "pshi-go-TO-vatch sheh" },
  { id: "v38", pos: "verb", pl: "pracować",   en: "to work",           forms: "pracuję · pracujesz",    ex: "Idę do pracy.", exEn: "I'm going to work.", pron: "prah-TSO-vatch" },
  { id: "v39", pos: "verb", pl: "zrobić",     en: "to do (finish)",    forms: "zrobię · zrób",          ex: "Zaraz to zrobię.", exEn: "I'll do it in a sec.", pron: "ZRO-beetch" },

  // ── verbs for adult talk (Stage 2) ────────────────────────
  { id: "v40", pos: "verb", pl: "myśleć",     en: "to think",          forms: "myślę · myślisz",        ex: "Myślę, że tak.", exEn: "I think so.", pron: "MISH-letch" },
  { id: "v41", pos: "verb", pl: "jechać",     en: "to go (by vehicle)",forms: "jadę · jedziemy",        ex: "Jedziemy do babci.", exEn: "We're going to grandma's.", pron: "YEH-hatch" },
  { id: "v42", pos: "verb", pl: "kupić",      en: "to buy",            forms: "kupię · kupuję",         ex: "Muszę to kupić.", exEn: "I have to buy it.", pron: "KOO-peetch" },

  // ── care & comfort verbs (Stage 1 depth) ──────────────────
  { id: "v43", pos: "verb", pl: "ubierać się", en: "to get dressed",   forms: "ubieram się · ubierz się", ex: "Ubierz się.", exEn: "Get dressed.", pron: "oo-BYEH-ratch sheh" },
  { id: "v44", pos: "verb", pl: "całować",    en: "to kiss",           forms: "całuję · daj całusa",    ex: "Daj całusa.", exEn: "Give a kiss.", pron: "tsah-WO-vatch" },
  { id: "v45", pos: "verb", pl: "przytulić",  en: "to hug",            forms: "przytulę · przytul",     ex: "Chodź, przytulę cię.", exEn: "Come, I'll hug you.", pron: "pshi-TOO-leetch" },
  { id: "v46", pos: "verb", pl: "bać się",    en: "to be afraid",      forms: "boję się · nie bój się", ex: "Nie bój się.", exEn: "Don't be afraid.", pron: "batch sheh" },
  { id: "v47", pos: "verb", pl: "upaść",      en: "to fall",           forms: "upadnę · nie upadnij",   ex: "Nie upadnij.", exEn: "Don't fall.", pron: "OO-pashtch" },

  // ── handy adverbs / adjectives ────────────────────────────
  { id: "a01", pos: "adv", pl: "dobrze",  en: "well / good / okay", ex: "Już dobrze.", exEn: "It's okay now.", pron: "DOB-zheh" },
  { id: "a02", pos: "adv", pl: "ładnie",  en: "nicely",             ex: "Baw się ładnie.", exEn: "Play nicely.", pron: "WAD-nyeh" },
  { id: "a03", pos: "adv", pl: "szybko",  en: "quickly / fast",     ex: "Chodź szybko.", exEn: "Come quickly.", pron: "SHIB-ko" },
  { id: "a04", pos: "adv", pl: "wolno",   en: "slowly / allowed",   ex: "Nie wolno.", exEn: "Not allowed.", pron: "VOL-no" },
  { id: "a05", pos: "adv", pl: "dużo",    en: "a lot / much",       ex: "Za dużo.", exEn: "Too much.", pron: "DOO-zho" },
  { id: "a06", pos: "adj", pl: "grzeczna",en: "well-behaved (girl)",ex: "Grzeczna dziewczynka.", exEn: "Good girl.", pron: "GZHECH-nah" },
  // adult-talk descriptors (Stage 2)
  { id: "a07", pos: "adv", pl: "zimno",   en: "cold",               ex: "Jest zimno.", exEn: "It's cold.", pron: "ZHEEM-no" },
  { id: "a08", pos: "adv", pl: "ciepło",  en: "warm",               ex: "Jest ciepło.", exEn: "It's warm.", pron: "CHEP-wo" },
  { id: "a09", pos: "adj", pl: "smaczne", en: "tasty",              ex: "To jest smaczne.", exEn: "This is tasty.", pron: "SMACH-neh" },
  { id: "a10", pos: "adv", pl: "drogo",   en: "expensive(ly)",      ex: "To jest drogie.", exEn: "That's expensive.", pron: "DRO-go" },
  // more descriptors (Stage 1 & 2 depth)
  { id: "a11", pos: "adv", pl: "mało",    en: "little / few",       ex: "Za mało.", exEn: "Too little.", pron: "MAH-wo" },
  { id: "a12", pos: "adj", pl: "brudny",  en: "dirty",              ex: "Brudne ręce.", exEn: "Dirty hands.", pron: "BROOD-ny" },
  { id: "a13", pos: "adj", pl: "czysty",  en: "clean",              ex: "Czyste ręce.", exEn: "Clean hands.", pron: "CHIS-ty" },
  { id: "a14", pos: "adj", pl: "mokry",   en: "wet",                ex: "Jesteś mokra.", exEn: "You're wet.", pron: "MOK-ry" },
  { id: "a15", pos: "adv", pl: "bardzo",  en: "very",               ex: "Bardzo dobrze.", exEn: "Very good.", pron: "BAR-dzo" },
  { id: "a16", pos: "adv", pl: "trochę",  en: "a little / a bit",   ex: "Tylko trochę.", exEn: "Just a bit.", pron: "TRO-heh" },
  { id: "a17", pos: "adv", pl: "zawsze",  en: "always",             ex: "Zawsze tak mówisz.", exEn: "You always say that.", pron: "ZAHF-sheh" },
  { id: "a18", pos: "adv", pl: "nigdy",   en: "never",              ex: "Nigdy więcej.", exEn: "Never again.", pron: "NEEG-dy" },

  // ── NEW (2026-12-07) · more everyday verbs (heard forms) ───
  { id: "v48", pos: "verb", pl: "wstawać",   en: "to get up",        forms: "wstaję · wstawaj",       ex: "Wstawaj!", exEn: "Get up!", pron: "fstah-VATCH" },
  { id: "v49", pos: "verb", pl: "biegać",    en: "to run",           forms: "biegam · nie biegaj",    ex: "Nie biegaj.", exEn: "Don't run.", pron: "BYEH-gatch" },
  { id: "v50", pos: "verb", pl: "rysować",   en: "to draw",          forms: "rysuję · rysujesz",      ex: "Co rysujesz?", exEn: "What are you drawing?", pron: "ri-SO-vatch" },
  { id: "v51", pos: "verb", pl: "czytać",    en: "to read",          forms: "czytam · czytaj",        ex: "Poczytam ci.", exEn: "I'll read to you.", pron: "CHIH-tatch" },
  { id: "v52", pos: "verb", pl: "śpiewać",   en: "to sing",          forms: "śpiewam · śpiewaj",      ex: "Zaśpiewam ci.", exEn: "I'll sing to you.", pron: "SHPYEH-vatch" },
  { id: "v53", pos: "verb", pl: "budzić się", en: "to wake up",      forms: "budzę się · obudź się",  ex: "Obudź się.", exEn: "Wake up.", pron: "BOO-djeetch sheh" },
  { id: "v54", pos: "verb", pl: "zadzwonić", en: "to call / phone",  forms: "zadzwonię · zadzwoń",    ex: "Zadzwonię do ciebie.", exEn: "I'll call you.", pron: "zah-DZVO-neetch" },

  // ── NEW adverb ─────────────────────────────────────────────
  { id: "a19", pos: "adv", pl: "tanio",   en: "cheap(ly)",          ex: "To było tanio.", exEn: "That was cheap.", pron: "TAH-nyo" },
];

/* ============================================================
   NOUNS — concrete words get a cheap visual (emoji for now; swap
   for illustrations later). Image = instant form→meaning mapping.
   ============================================================ */
window.NOUNS = [
  { id: "n01", pos: "noun", img: "💧", pl: "woda",    en: "water",      pron: "VO-dah" },
  { id: "n02", pos: "noun", img: "🥛", pl: "mleko",   en: "milk",       pron: "MLEH-ko" },
  { id: "n03", pos: "noun", img: "🍎", pl: "jabłko",  en: "apple",      pron: "YAP-ko" },
  { id: "n04", pos: "noun", img: "🍞", pl: "chleb",   en: "bread",      pron: "hlep" },
  { id: "n05", pos: "noun", img: "🍌", pl: "banan",   en: "banana",     pron: "BAH-nahn" },
  { id: "n06", pos: "noun", img: "🍲", pl: "zupa",    en: "soup",       pron: "ZOO-pah" },
  { id: "n07", pos: "noun", img: "✋", pl: "ręka",    en: "hand",       pron: "REN-kah" },
  { id: "n08", pos: "noun", img: "🧸", pl: "miś",     en: "teddy bear", pron: "meesh" },
  { id: "n09", pos: "noun", img: "📖", pl: "książka", en: "book",       pron: "KSHOWN-shkah" },
  { id: "n10", pos: "noun", img: "⚽", pl: "piłka",   en: "ball",       pron: "PEEW-kah" },
  { id: "n11", pos: "noun", img: "🛏️", pl: "łóżko",  en: "bed",        pron: "WOOZH-ko" },
  { id: "n12", pos: "noun", img: "🐱", pl: "kot",     en: "cat",        pron: "kot" },
  { id: "n13", pos: "noun", img: "🐶", pl: "pies",    en: "dog",        pron: "pyes" },
  { id: "n14", pos: "noun", img: "👟", pl: "but",     en: "shoe",       pron: "boot" },
  { id: "n15", pos: "noun", img: "☀️", pl: "słońce",  en: "sun",        pron: "SWON-tseh" },
  // things Mama narrates about her own routine
  { id: "n16", pos: "noun", img: "🍽️", pl: "obiad",    en: "lunch / dinner", pron: "OH-byat" },
  { id: "n17", pos: "noun", img: "🚿", pl: "prysznic", en: "shower",     pron: "PRISH-nyits" },
  { id: "n18", pos: "noun", img: "💼", pl: "praca",    en: "work",       pron: "PRAH-tsah" },
  { id: "n19", pos: "noun", img: "🍳", pl: "kuchnia",  en: "kitchen",    pron: "KOOH-nyah" },
  // STAGE 2 — people & topics that tell you WHAT the family is talking about
  { id: "n20", pos: "noun", img: "👵", pl: "babcia",   en: "grandma",    pron: "BAHB-chah" },
  { id: "n21", pos: "noun", img: "👴", pl: "dziadek",  en: "grandpa",    pron: "DJAH-dek" },
  { id: "n22", pos: "noun", img: "👩", pl: "ciocia",   en: "auntie",     pron: "CHOH-chah" },
  { id: "n23", pos: "noun", img: "👨", pl: "wujek",    en: "uncle",      pron: "VOO-yek" },
  { id: "n24", pos: "noun", img: "👧", pl: "siostra",  en: "sister",     pron: "SHOS-trah" },
  { id: "n25", pos: "noun", img: "👦", pl: "brat",     en: "brother",    pron: "braht" },
  { id: "n26", pos: "noun", img: "👶", pl: "dziecko",  en: "child",      pron: "DJETS-ko" },
  { id: "n27", pos: "noun", img: "👪", pl: "rodzina",  en: "family",     pron: "ro-DJEE-nah" },
  { id: "n28", pos: "noun", img: "🌦️", pl: "pogoda",   en: "weather",    pron: "po-GO-dah" },
  { id: "n29", pos: "noun", img: "🌧️", pl: "deszcz",   en: "rain",       pron: "deshtch" },
  { id: "n30", pos: "noun", img: "❄️", pl: "śnieg",    en: "snow",       pron: "shnyeg" },
  { id: "n31", pos: "noun", img: "🏠", pl: "dom",      en: "home / house", pron: "dom" },
  { id: "n32", pos: "noun", img: "💰", pl: "pieniądze",en: "money",      pron: "pye-NYOWN-dzeh" },
  { id: "n33", pos: "noun", img: "👔", pl: "szef",     en: "boss",       pron: "shef" },
  { id: "n34", pos: "noun", img: "🩺", pl: "lekarz",   en: "doctor",     pron: "LEH-kash" },
  { id: "n35", pos: "noun", img: "🤒", pl: "chory",    en: "sick / ill", pron: "HO-ry" },
  { id: "n36", pos: "noun", img: "📅", pl: "spotkanie",en: "get-together / meeting", pron: "spot-KAH-nyeh" },
  // STAGE 1 depth — body, clothes, home, more food
  { id: "n37", pos: "noun", img: "👁️", pl: "oko",      en: "eye",        pron: "OH-ko" },
  { id: "n38", pos: "noun", img: "👂", pl: "ucho",     en: "ear",        pron: "OO-ho" },
  { id: "n39", pos: "noun", img: "🦶", pl: "noga",     en: "leg / foot", pron: "NO-gah" },
  { id: "n40", pos: "noun", img: "👕", pl: "koszulka", en: "top / shirt", pron: "ko-SHOOL-kah" },
  { id: "n41", pos: "noun", img: "🧦", pl: "skarpetki",en: "socks",      pron: "skar-PET-kee" },
  { id: "n42", pos: "noun", img: "🧥", pl: "kurtka",   en: "jacket",     pron: "KOORT-kah" },
  { id: "n43", pos: "noun", img: "🥄", pl: "łyżka",    en: "spoon",      pron: "WISH-kah" },
  { id: "n44", pos: "noun", img: "🧼", pl: "mydło",    en: "soap",       pron: "MID-wo" },
  { id: "n45", pos: "noun", img: "🪥", pl: "szczoteczka", en: "toothbrush", pron: "shcho-TECH-kah" },
  { id: "n46", pos: "noun", img: "🚗", pl: "samochód", en: "car",        pron: "sah-MO-hoot" },
  { id: "n47", pos: "noun", img: "🎈", pl: "balon",    en: "balloon",    pron: "BAH-lon" },
  { id: "n48", pos: "noun", img: "🧃", pl: "sok",      en: "juice",      pron: "sok" },
  { id: "n49", pos: "noun", img: "🍪", pl: "ciastko",  en: "cookie",     pron: "CHAST-ko" },
  { id: "n50", pos: "noun", img: "🧀", pl: "ser",      en: "cheese",     pron: "ser" },
  { id: "n51", pos: "noun", img: "🥚", pl: "jajko",    en: "egg",        pron: "YAI-ko" },
  { id: "n52", pos: "noun", img: "🚽", pl: "nocnik",   en: "potty",      pron: "NOTS-neek" },
  { id: "n53", pos: "noun", img: "👚", pl: "ubranko",  en: "little outfit", pron: "oo-BRAHN-ko" },
  // STAGE 2 depth — adult topic anchors
  { id: "n54", pos: "noun", img: "☕", pl: "kawa",     en: "coffee",     pron: "KAH-vah" },
  { id: "n55", pos: "noun", img: "🍰", pl: "ciasto",   en: "cake",       pron: "CHAS-to" },
  { id: "n56", pos: "noun", img: "🎁", pl: "prezent",  en: "present / gift", pron: "PREH-zent" },
  { id: "n57", pos: "noun", img: "🏥", pl: "szpital",  en: "hospital",   pron: "SHPEE-tahl" },
  { id: "n58", pos: "noun", img: "✈️", pl: "wakacje",  en: "holiday",    pron: "vah-KATS-yeh" },
  { id: "n59", pos: "noun", img: "🕐", pl: "czas",     en: "time",       pron: "chas" },
  { id: "n60", pos: "noun", img: "📞", pl: "telefon",  en: "phone",      pron: "teh-LEH-fon" },
  // STAGE 3 — toddler / baby words your daughter uses
  { id: "n61", pos: "noun", img: "🐕", pl: "piesek",   en: "doggy",      pron: "PYE-sek" },
  { id: "n62", pos: "noun", img: "🐈", pl: "kotek",    en: "kitty",      pron: "KO-tek" },
  { id: "n63", pos: "noun", img: "👶", pl: "lala",     en: "dolly",      pron: "LAH-lah" },
  { id: "n64", pos: "noun", img: "🍽️", pl: "am",       en: "nom (baby: eating)", pron: "ahm" },
  { id: "n65", pos: "noun", img: "😴", pl: "lulu",     en: "sleepy-byes (baby: sleep)", pron: "LOO-loo" },
  { id: "n66", pos: "noun", img: "🚽", pl: "siku",     en: "wee-wee (baby: toilet)", pron: "SHEE-koo" },
  { id: "n67", pos: "noun", img: "👩", pl: "mama",     en: "mummy",      pron: "MAH-mah" },
  { id: "n68", pos: "noun", img: "👨", pl: "tata",     en: "daddy",      pron: "TAH-tah" },
  // ── NEW (2026-12-07) · home: food, body, things ──
  { id: "n69", pos: "noun", img: "🍽️", pl: "jedzenie", en: "food",       pron: "yeh-DZEH-nyeh" },
  { id: "n70", pos: "noun", img: "🥤", pl: "kubek",    en: "cup / mug",  pron: "KOO-bek" },
  { id: "n71", pos: "noun", img: "🦷", pl: "zęby",     en: "teeth",      pron: "ZEM-byh" },
  { id: "n72", pos: "noun", img: "🪀", pl: "zabawka",  en: "toy",        pron: "zah-BAHF-kah" },
  { id: "n73", pos: "noun", img: "🚪", pl: "drzwi",    en: "door",       pron: "jveeh" },
  { id: "n74", pos: "noun", img: "💡", pl: "światło",  en: "light",      pron: "SHFYAT-wo" },
  // ── NEW · adult-talk anchors ──
  { id: "n75", pos: "noun", img: "📅", pl: "weekend",  en: "weekend",    pron: "WEE-kend" },
  { id: "n76", pos: "noun", img: "🛒", pl: "sklep",    en: "shop",       pron: "sklep" },
  { id: "n77", pos: "noun", img: "🍲", pl: "kolacja",  en: "dinner / supper", pron: "ko-LAHTS-yah" },
  // ── NEW · toddler words ──
  { id: "n78", pos: "noun", img: "🐶", pl: "hau hau",  en: "woof-woof (baby: doggy)", pron: "how how" },
  { id: "n79", pos: "noun", img: "👶", pl: "bobo",     en: "baby (toddler word)",     pron: "BO-bo" },
];

/* ============================================================
   STAGES — the single path you climb. Stage 1 is live; 2 & 3 are
   the widening goal (adult-conversation gist, then your daughter's
   speech), shown locked so the destination is always visible.
   Each node lists the item ids it teaches (phrases + words mixed).
   ============================================================ */
window.STAGES = [
  {
    key: "home", title: "The Kitchen Table", pl: "Przy kuchennym stole", locked: false,
    blurb: "Understand what Mama says to your daughter — and what she says about herself.",
    nodes: [
      { title: "Pierwsze słowa", en: "First words",      items: ["g01", "g03", "g02", "g09", "g10", "g04", "g07", "g05", "v28", "v05", "v14", "p01", "p10", "p02", "p03", "p86"] },
      { title: "Przy stole",     en: "At the table",     items: ["v06", "v07", "v03", "v20", "n01", "n02", "n03", "n04", "n69", "n70", "p11", "p12", "p13", "p14", "p15", "a16", "a05"] },
      { title: "Więcej jedzenia", en: "More food",       items: ["n05", "n06", "n48", "n49", "n50", "n51", "n43", "v02", "v11", "v26", "a11", "a15", "p58", "p59", "p92"] },
      { title: "Ciało i ręce",   en: "Body & hands",     items: ["n07", "n37", "n38", "n39", "n71", "v18", "v25", "a12", "a13", "p04", "p05", "p57", "p21", "p23", "p22", "p91"] },
      { title: "Kąpiel",         en: "Bath time",        items: ["n52", "n44", "n45", "n73", "n74", "v23", "v24", "v19", "a14", "p49", "p09", "p07"] },
      { title: "Ubieranie",      en: "Getting dressed",  items: ["v43", "v29", "v22", "v30", "n40", "n41", "n42", "n14", "n53", "a03", "a04", "a02", "p56", "p55"] },
      { title: "Zabawa",         en: "Playtime",         items: ["v17", "v10", "v08", "v49", "v50", "n08", "n09", "n10", "n47", "n46", "n12", "n13", "n15", "n72", "a06", "p50", "p53", "p24"] },
      { title: "Uczucia",        en: "Feelings & cuddles", items: ["v16", "v21", "v44", "v45", "v46", "v47", "a01", "p16", "p17", "p18", "p19", "p20", "p54", "p51", "p88", "p89"] },
      { title: "Dzień i noc",    en: "Day & night",      items: ["v15", "v01", "v04", "v09", "v12", "v13", "v31", "v48", "v53", "v51", "v52", "n11", "g06", "g08", "p06", "p48", "p60", "p90"] },
      // ── Mama narrating herself (1st person) ──
      { title: "Muszę…",         en: "I have to…",       items: ["v33", "v34", "v39", "n19", "n16", "p28", "p33", "p37", "p34", "p35", "p27", "p29"] },
      { title: "Wychodzę",       en: "Heading out",      items: ["v35", "v36", "v37", "v38", "n17", "n18", "p26", "p30", "p31", "p32", "p36"] },
      // ── discipline & safety ──
      { title: "Nie rusz!",      en: "No & stop",        items: ["p84", "p85", "p87", "p93", "p08", "p25", "p52", "v32", "v27"] },
    ],
  },
  {
    key: "family", title: "The Family Table", pl: "Rodzinny stół", locked: false,
    blurb: "Catch the TOPIC of adult conversation — the 80/20, not every word.",
    nodes: [
      { title: "Rodzina",        en: "Who's who",        items: ["n20", "n21", "n22", "n23", "n24", "n25", "n26", "n27", "n31", "v41", "p39", "p42", "p68"] },
      { title: "Pytania",        en: "Question words",   items: ["g11", "g12", "g13", "g14", "g15", "g16", "g17", "g18", "n59", "p44", "p45", "p46"] },
      { title: "Powitania",      en: "Greetings & small talk", items: ["v40", "a17", "a18", "n60", "n54", "n77", "p62", "p63", "p61", "p69", "p70", "p66", "p64"] },
      { title: "Plany i pogoda", en: "Plans & weather",  items: ["v42", "n28", "n29", "n30", "n33", "n36", "n58", "n75", "a07", "a08", "p38", "p67", "p47", "p96"] },
      { title: "Pieniądze i zdrowie", en: "Money, food & health", items: ["n32", "n34", "n35", "n55", "n56", "n57", "n76", "a09", "a10", "a19", "p41", "p43", "p40", "p65", "p98"] },
      { title: "Reakcje",        en: "Reactions & glue", items: ["g19", "g20", "g21", "g22", "v54", "p97", "p99", "p94", "p95"] },
    ],
  },
  {
    key: "ears", title: "Small Ears", pl: "Małe uszy", locked: false,
    blurb: "Understand your daughter talking back — the Polish bits (she'll mix in your language too; those you'll already get).",
    nodes: [
      { title: "Mama, patrz!",   en: "Mummy, look!",     items: ["n67", "n68", "n64", "p71", "p80", "p81", "p75", "p76", "p82", "p79", "p83"] },
      { title: "Moje! Ja sama!", en: "Mine! By myself!", items: ["n61", "n62", "n63", "n65", "n66", "p74", "p73", "p78", "p72", "p77"] },
      { title: "Pa pa!",         en: "Bye & up",         items: ["p100", "p101", "p102", "p103", "p104", "p105", "n78", "n79"] },
    ],
  },
];
