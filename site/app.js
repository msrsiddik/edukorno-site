(() => {
  "use strict";

  // ---- Settings -------------------------------------------------------------------
  // WhatsApp number, international form without "+" or spaces.
  const WHATSAPP_NUMBER = "8801577686887";
  // Cloudflare Web Analytics beacon token (dash.cloudflare.com › Analytics › Web Analytics).
  // Empty: no analytics script loads.
  const CF_BEACON_TOKEN = "";
  // Web apps on edukorno.top subdomains. url: null shows "coming".
  const WEB_LINKS = [
    { bn: "স্কুল পোর্টাল", en: "School portal", url: null },
    { bn: "শিক্ষকের পাতা", en: "Teacher's page", url: null },
  ];
  // Before launch: no download anywhere, "coming 1 January 2027" instead.
  // Launch day: set true. Download buttons come back and the release manifest loads.
  const LAUNCH_OPEN = false;
  let CHANNEL_URL = "https://dl.edukorno.top/channels/stable.json";
  const DOWNLOAD_HOST = "dl.edukorno.top";
  // Local preview only: ?channel=<url> on localhost tries another envelope.
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    const c = new URLSearchParams(location.search).get("channel");
    if (c) CHANNEL_URL = c;
  }
  // ----------------------------------------------------------------------------------

  document.documentElement.classList.add("js");

  const EN = {
    skip: "Skip to content",
    navLabel: "Page sections",
    navCompare: "Why it's different", navFeatures: "Features", navPhones: "Phones", navPrice: "Price", navSchool: "Schools",
    navDownload: "Download",
    themeDark: "Dark colours",
    heroTitle1: "No internet?", heroTitle2: "Keep studying.",
    heroLead: "Keep your class 9 to 12 textbooks on your phone. Stuck on something? Ask. It explains straight from the book and tells you which page it's on. No internet needed.",
    dlLabel: "Download for Android",
    dlChecking: "Checking the latest version…",
    launchLabel: "The Android app is coming", launchDate: "1 January 2027",
    notifyBtn: "Tell us on WhatsApp", notifyNote: "Send us a message and we'll let you know the day it's out.",
    footAndroidSoon: "1 January",
    q0: "When is the app coming?", a0: "1 January 2027. Send us a message on WhatsApp and we'll tell you that day.",
    heroTrial: "Pro is free for the first 10 days. Reading, search and MCQs are always free.",
    desktopSoon: "Computer app on the way",
    qrAlt: "QR code for edukorno.top",
    qrCaption: "Scan with your phone camera",
    phoneAria: "Sample: with no internet, it answers from a biology textbook and shows the page number",
    phoneTime: "10:40", phoneOffline: "No internet",
    phoneTitle: "Biology", phoneSub: "Class 9–10 · Chapter 4",
    pageHead: "Photosynthesis", pageNo: "Page 42",
    pageText: "Green plants, <mark>in the presence of sunlight and with the help of chlorophyll, use water and carbon dioxide</mark> to make carbohydrate food…",
    phoneQ: "What does photosynthesis need?",
    phoneA: "Four things: water, carbon dioxide, sunlight and the leaf's chlorophyll. The food is made in the green parts of the leaf, and oxygen comes out.",
    phoneCite: "From the book · page 42",
    chip1: "Example", chip2: "Make MCQs", chip3: "Read aloud",
    askBar: "Type or say a question…",
    phoneCaption: "Sample screen",
    cmpTitle: "How it's different from other AI apps",
    cmpLead: "Most AI apps send your question to a server somewhere far away, and the answer comes back over the internet. EduKorno's AI lives inside your phone. That one change makes a lot of difference:",
    cmpTopic: "Topic", cmpOther: "Typical AI app",
    c1t: "Internet", c1o: "Needed for every question. Lose the signal, lose the answer.", c1e: "Only for the first download. After that it works in the village, on the bus, in a power cut.",
    c2t: "How often you can ask", c2o: "Many apps cap you per day or per month.", c2e: "No cap on Pro. Ask a hundred times the night before an exam if you need to.",
    c3t: "Data cost", c3o: "Every answer uses MB.", c3e: "Studying uses no data at all.",
    c4t: "Where answers come from", c4o: "All over the internet. May not match your textbook.", c4e: "Your own textbook, with the page it came from, so you can check.",
    c5t: "Speed", c5o: "Slow internet, slow answers.", c5e: "No waiting on the network. Speed depends only on your phone.",
    c6t: "Your questions", c6o: "Stored on the company's servers.", c6e: "Never leave your phone.",
    featTitle: "What helps when you sit down to study",
    featLead: "Class 9–10 and 11–12 textbooks, Bangla version. The pages look exactly like the printed book.",
    fgBasic: "For everyone", planFree: "Free", fgBasicSub: "Runs on any Android phone",
    f1t: "Read the books", f1d: "The whole book on your phone. Next time, it opens where you stopped.",
    f2t: "Search the books", f2d: "Type a word and see which book and page it's on.",
    f3t: "MCQ practice", f3d: "Questions from the chapter you just read. At the end, see what you got wrong.",
    f4t: "Flashcards", f4d: "Key points on cards, brought back just before you'd forget them.",
    f5t: "Fill in the blanks", f5d: "Turns your reading into blanks so you can test yourself.",
    f6t: "Math practice", f6d: "New problems built by rule. You won't get the same one twice.",
    f7t: "Read aloud", f7d: "Eyes tired? It reads the book to you.",
    f8t: "Text from a photo", f8d: "Snap your notebook or notes; it pulls out the text and keeps it with your studies.",
    fgPro: "What the AI does", fgProSub: "On phones with 6 GB RAM or more, as much as you like",
    p1t: "Explain a page", p1d: "Put your finger on a hard paragraph. It explains in plain words, with an everyday example if you want one.",
    p2t: "Ask the book", p2d: "Type or say what you want to know. It searches the book and answers with the page number.",
    p3t: "Your own questions", p3d: "Fresh MCQs, true/false and short questions from exactly the part you just read.",
    p4t: "Recite check", p4d: "Say a poem or a definition out loud. It shows where you skipped or slipped a word.",
    proNote: "All the AI runs inside your phone. Download it once, then use it anywhere, as often as you like, with no internet.",
    phTitle: "What runs on your phone",
    phLead: "The AI runs inside the phone, so more RAM means it can do more. The app looks at your phone and picks the right model on its own.",
    thRam: "Phone RAM", thWorks: "What runs", thFeel: "How it feels",
    t1r: "Any phone", t1w: "Reading, search, MCQs, flashcards, blanks, math, read aloud, school attendance, results and fees.", t1f: "Books and practice run fine on ordinary phones. The AI won't write explanations.",
    t2r: "4 GB", t2w: "All of the above, plus speech-to-text and searching your notes by meaning.", t2f: "Runs well. Turning speech into text can take a few seconds.",
    t3r: "6 GB or more", t3w: "Every AI feature: explaining pages, examples, your own questions, asking the book, recite check. The AI model is about 1.5 GB.", t3f: "Answers appear line by line, so you're not left waiting for the whole thing. If the phone gets too warm, the app switches to a smaller model.",
    t4r: "8 GB or more", t4w: "The larger AI model runs too, and writes more neatly.", t4f: "The best experience. The computer app will run at this level.",
    n1: "Needs Android 8 or later. For the AI the phone must be 64-bit, which almost every phone from the last few years is.",
    n2: "The app is about 80 MB. Books and AI need more space depending on what you download, from a few hundred MB to 1–2 GB.",
    n3: "You need internet once to download, Wi-Fi is best. After that, none for studying.",
    n4: "To see your RAM: Settings › About phone.",
    prTitle: "Price",
    prLead: "Reading and practice are free for everyone. The AI features are in Pro, for a small monthly fee. Pro is completely free for the first 10 days, so try it first.",
    basicFor: "On any Android phone, always",
    bl1: "Every class 9–12 book", bl2: "Search the books", bl3: "MCQs, flashcards, blanks, math practice", bl4: "Read aloud, text from photos",
    basicBtn: "Download and start",
    trialPill: "10 days free", proPrice: "Monthly, low price",
    proFor: "We're still setting the price and will post it here. Runs on phones with 6 GB RAM or more.",
    pl1: "Everything in Basic", pl2: "Page explanations, examples", pl3: "Ask the book, answers with page numbers", pl4: "New questions from your reading, recite check", pl5: "No limits, no internet",
    proBtn: "Try 10 days free",
    planAfter: "If you don't subscribe after 10 days, the app keeps working. Only the AI features stop; books and practice carry on as before.",
    scTitle: "For schools too, in the same app",
    scLead: "When a school uses EduKorno, guardians, students and teachers each find what they need right in the app. No more calling the office to ask.",
    r1t: "Guardians", r1d: "How many days your child came to school this month, how the exams went, what fees are due and paid, and the school's notices. Sign in with your phone number and an SMS code.",
    r2t: "Students", r2d: "Your own attendance, results, class routine and notices. And all the study features, of course.",
    r3t: "Teachers", r3d: "Take attendance in class and enter exam marks. Works without internet and sends everything once it's back.",
    btTitle: "For batch and coaching teachers", soonTag: "Coming",
    btLead: "Run your own batches? We're building a way to move all of it from notebooks onto your phone:",
    bt1: "Student list, batches", bt2: "Daily attendance", bt3: "Who paid which month's fee", bt4: "AI-made tests from the book", bt5: "Results straight to guardians' phones",
    scBtn: "Tell us if your school wants it",
    inTitle: "How to install",
    inLead: "The app isn't on the Play Store yet, so you download it straight from this site. The first time, your phone will ask a question or two. Nothing to worry about.",
    s1t: "Download", s1d: "Tap the download button on this site. “EduKorno.apk” lands in your phone's Downloads.",
    s2t: "Allow it", s2d: "Open the file. Your phone may say installs from here aren't allowed. If it takes you to Settings, turn on “Allow from this source” and come back.",
    s3t: "Tap Install", s3d: "Google Play Protect may show a warning. Follow the picture below.",
    s4t: "Pick your class", s4d: "Open the app, choose your class, download the books and AI. That's it, study offline from then on.",
    ppTitle: "If Play Protect warns you",
    ppWhy: "Google shows this for new apps from outside the Play Store, because it hasn't checked them itself yet. It doesn't mean anything is wrong with the app. Once we're on the Play Store, it won't appear.",
    pp1: "<b>If it says “Unsafe app blocked”:</b> tap “More details”, then “Install anyway”.",
    pp2: "<b>If it asks “Send app for scan?”:</b> tap either “Scan app” or “Don't send”. The install carries on after that.",
    pp3: "If your phone is in Bangla, the words will be in Bangla; the buttons are in the same places.",
    ppSafe: "The app and every update are signed with our own key. If the signature doesn't match, the phone won't install it. So download only from edukorno.top, nowhere else.",
    inNote: "When a new version comes out, the app tells you itself. No need to come back here.",
    faqTitle: "Questions people ask",
    q1: "Does it really work with no internet at all?", a1: "You need internet once to download the books and AI. After that, reading, explanations and practice all work offline. Only new school information (attendance, results, notices) needs internet.",
    q2: "What happens after 10 days?", a2: "If you subscribe, Pro keeps going. If not, the AI features stop, but reading, search, MCQs and cards stay free as before.",
    q3: "My phone has 4 GB RAM. Should I get Pro?", a3: "Better not. Pro's AI needs 6 GB RAM or more to run properly. Everything in Basic runs well on 4 GB.",
    q4: "Is it safe to install outside the Play Store?", a4: "The app and every update are signed with our own key. The phone won't install it if the signature doesn't match. Just make sure you're downloading from edukorno.top.",
    q5: "Are English version books available?", a5: "Bangla version books are available now. The app itself can be used in Bangla or English.",
    ctTitle: "Got a question?",
    ctLead: "Price, setting it up at your school, stuck while installing, anything. Message us on WhatsApp for a quick reply.",
    waBtn: "Message on WhatsApp",
    footLine: "Textbooks and AI, on your phone.",
    footApps: "Apps", footDesktop: "Computer", soonShort: "coming",
    footWeb: "On the web", footContact: "Contact", footPrivacy: "Privacy", footTerms: "Terms of use",
  };

  const T = {
    bn: {
      dlVersion: (v, s) => `Version ${v} · ${s} · Wi-Fi-তে download করা ভালো`,
      dlSoon: "প্রথম version আসছে",
      dlSoonMeta: "এখনো download-এর জন্য তৈরি হয়নি। WhatsApp-এ জানিয়ে রাখলে আসামাত্র খবর দেব।",
      dlError: "Latest version আনা গেল না। ইন্টারনেট দেখে <a href=\"#\" class=\"js-retry\">আবার চেষ্টা করো</a>।",
      dlUnavailable: "Download এখনো চালু হয়নি। একটু পরে <a href=\"#\" class=\"js-retry\">আবার দেখো</a>।",
      mb: (n) => `${n} MB`,
      you: (gb) => `এই ফোনে আনুমানিক ${gb} GB বা তার বেশি RAM আছে`,
      youShort: "তোমার ফোন",
      soon: "আসছে",
      waSoon: "WhatsApp নম্বর আসছে",
      themeDark: "রাতের রং", themeLight: "দিনের রং",
    },
    en: {
      dlVersion: (v, s) => `Version ${v} · ${s} · Wi-Fi recommended`,
      dlSoon: "First version coming",
      dlSoonMeta: "Not ready to download yet. Message us on WhatsApp and we'll let you know the moment it is.",
      dlError: "Couldn't fetch the latest version. Check your internet and <a href=\"#\" class=\"js-retry\">try again</a>.",
      dlUnavailable: "Download isn't open yet. <a href=\"#\" class=\"js-retry\">Check again</a> a little later.",
      mb: (n) => `${n} MB`,
      you: (gb) => `This phone has about ${gb} GB RAM or more`,
      youShort: "Your phone",
      soon: "coming",
      waSoon: "WhatsApp number coming",
      themeDark: "Dark colours", themeLight: "Light colours",
    },
  };

  const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  const bnDigits = (s) => String(s).replace(/[0-9]/g, (d) => BN_DIGITS[d]);

  let lang = "bn";
  try {
    const q = new URLSearchParams(location.search).get("lang");
    lang = q === "en" || q === "bn" ? q : (localStorage.getItem("lang") || "bn");
  } catch (_) {}
  if (lang !== "en") lang = "bn";

  const nodes = Array.from(document.querySelectorAll("[data-i18n]"));
  const bnText = new Map(nodes.map((n) => [n, n.innerHTML]));
  const attrNodes = Array.from(document.querySelectorAll("[data-i18n-aria],[data-i18n-alt]"));
  const bnAttr = new Map(attrNodes.map((n) => [n, { aria: n.getAttribute("aria-label"), alt: n.getAttribute("alt") }]));
  const bnTitle = document.title;
  const bnDesc = document.querySelector('meta[name="description"]').content;

  let release = null; // {state: "ok"|"soon"|"error", manifest}

  function applyLang() {
    document.documentElement.lang = lang;
    for (const n of nodes) {
      const k = n.dataset.i18n;
      n.innerHTML = lang === "en" && EN[k] ? EN[k] : bnText.get(n);
    }
    for (const n of attrNodes) {
      const orig = bnAttr.get(n);
      if (n.dataset.i18nAria) n.setAttribute("aria-label", lang === "en" ? EN[n.dataset.i18nAria] : orig.aria);
      if (n.dataset.i18nAlt) n.setAttribute("alt", lang === "en" ? EN[n.dataset.i18nAlt] : orig.alt);
    }
    document.title = lang === "en" ? "EduKorno · No internet? Keep studying." : bnTitle;
    document.querySelector('meta[name="description"]').content = lang === "en" ? EN.heroLead : bnDesc;
    const btn = document.getElementById("lang-toggle");
    btn.textContent = lang === "en" ? "বাংলা" : "English";
    btn.lang = lang === "en" ? "bn" : "en";
    btn.setAttribute("aria-label", lang === "en" ? "বাংলায় দেখাও" : "Show in English");
    const y = new Date().getFullYear();
    document.getElementById("year").textContent = lang === "bn" ? bnDigits(y) : y;
    renderRelease();
    renderWebLinks();
    renderDeviceGuess();
    renderWhatsApp();
    renderTheme();
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    lang = lang === "en" ? "bn" : "en";
    try { localStorage.setItem("lang", lang); } catch (_) {}
    applyLang();
  });

  // ---- Theme ----
  const root = document.documentElement;
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  function renderTheme() {
    const b = document.getElementById("theme-toggle");
    b.setAttribute("aria-label", isDark() ? T[lang].themeLight : T[lang].themeDark);
    document.querySelector('meta[name="theme-color"]').content = isDark() ? "#0E1122" : "#1E2A5E";
  }
  document.getElementById("theme-toggle").addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
    renderTheme();
  });

  // ---- Release (signed envelope from R2) ----
  const mainBtn = document.querySelector(".js-download-main");
  const dockBtn = document.querySelector(".js-dock-btn");

  async function loadRelease() {
    release = null;
    for (const b of [mainBtn, dockBtn]) { b.removeAttribute("aria-disabled"); b.setAttribute("href", "#download"); }
    renderRelease();
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 10000);
    try {
      const res = await fetch(CHANNEL_URL, { cache: "no-cache", signal: ctl.signal });
      if (res.status === 404 || res.status === 403) { release = { state: "soon" }; return; }
      if (!res.ok) throw new Error("HTTP " + res.status);
      const env = await res.json();
      const bytes = Uint8Array.from(atob(env.manifest), (c) => c.charCodeAt(0));
      const m = JSON.parse(new TextDecoder().decode(bytes));
      const u = new URL(m.url);
      if (u.protocol !== "https:" || u.host !== DOWNLOAD_HOST) throw new Error("unexpected host");
      if (!m.versionName || !(m.size > 0)) throw new Error("bad manifest");
      release = { state: m.rollout === 0 ? "soon" : "ok", manifest: m };
    } catch (e) {
      release = { state: "error" };
    } finally {
      clearTimeout(timer);
      renderRelease();
    }
  }

  function renderRelease() {
    if (!LAUNCH_OPEN) return;
    const t = T[lang];
    const meta = document.querySelector(".js-download-meta");
    const label = document.querySelector(".js-download-label");
    if (!release) {
      meta.innerHTML = lang === "en" ? EN.dlChecking : bnText.get(meta);
      return;
    }
    if (release.state === "ok") {
      const m = release.manifest;
      const size = Math.round(m.size / 1048576);
      const v = lang === "bn" ? bnDigits(m.versionName) : m.versionName;
      meta.textContent = t.dlVersion(v, t.mb(lang === "bn" ? bnDigits(size) : size));
      for (const a of [mainBtn, dockBtn, ...document.querySelectorAll(".foot .js-download")]) {
        a.href = m.url;
        a.setAttribute("download", `EduKorno-${m.versionName}.apk`);
        a.removeAttribute("aria-disabled");
      }
    } else {
      for (const b of [mainBtn, dockBtn]) { b.setAttribute("aria-disabled", "true"); b.removeAttribute("href"); }
      if (release.state === "soon") {
        label.textContent = t.dlSoon;
        dockBtn.lastElementChild.textContent = t.dlSoon;
        meta.textContent = t.dlSoonMeta;
      } else {
        meta.innerHTML = navigator.onLine === false ? t.dlError : t.dlUnavailable;
        const r = meta.querySelector(".js-retry");
        if (r) r.addEventListener("click", (e) => { e.preventDefault(); loadRelease(); });
      }
    }
  }

  // ---- Web links ----
  function renderWebLinks() {
    const ul = document.getElementById("web-links");
    ul.innerHTML = "";
    for (const l of WEB_LINKS) {
      const li = document.createElement("li");
      if (l.url) {
        const a = document.createElement("a");
        a.href = l.url; a.textContent = l[lang];
        li.append(a);
      } else {
        li.append(l[lang] + " ");
        const em = document.createElement("em");
        em.textContent = T[lang].soon;
        li.append(em);
      }
      ul.append(li);
    }
  }

  // ---- Device RAM hint (Chrome on Android reports a rounded value, capped at 8) ----
  function renderDeviceGuess() {
    const box = document.getElementById("device-guess");
    const mem = navigator.deviceMemory;
    const android = /Android/i.test(navigator.userAgent);
    document.querySelectorAll(".tier-row.is-you").forEach((r) => r.classList.remove("is-you"));
    if (!android || !mem) { box.hidden = true; return; }
    const tier = [8, 6, 4].find((g) => mem >= g) || 2;
    box.textContent = T[lang].you(lang === "bn" ? bnDigits(mem) : mem);
    box.hidden = false;
    const row = document.querySelector(`.tier-row[data-ram="${tier}"]`);
    if (row) {
      row.classList.add("is-you");
      row.querySelector(".tier-ram b").dataset.you = T[lang].youShort;
    }
  }

  // ---- WhatsApp ----
  const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text || "EduKorno")}`;
  function renderWhatsApp() {
    document.querySelectorAll(".js-wa").forEach((a) => {
      let soon = a.nextElementSibling;
      if (!WHATSAPP_NUMBER && (!soon || !soon.classList.contains("wa-soon"))) {
        soon = document.createElement("span");
        soon.className = "wa-soon";
        soon.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-whatsapp"/></svg><span></span>';
        a.after(soon);
      }
      if (soon && soon.classList.contains("wa-soon")) {
        soon.lastChild.textContent = T[lang].waSoon;
        soon.hidden = !!WHATSAPP_NUMBER;
      }
      a.hidden = !WHATSAPP_NUMBER;
      if (WHATSAPP_NUMBER) {
        a.href = waUrl(a.dataset.waText);
        a.target = "_blank";
        a.rel = "noopener";
      }
    });
    document.querySelectorAll(".js-wa-link").forEach((a) => {
      a.closest("li").hidden = !WHATSAPP_NUMBER;
      if (WHATSAPP_NUMBER) { a.href = waUrl(); a.target = "_blank"; a.rel = "noopener"; }
    });
  }

  // ---- Header border, phone reveal, mobile download dock ----
  const top = document.querySelector(".top");
  const onScroll = () => top.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const phone = document.querySelector(".phone");
  setTimeout(() => phone.classList.add("is-on"), 450);

  if (LAUNCH_OPEN) {
    document.querySelectorAll(".js-launch-only").forEach((el) => { el.hidden = false; });
    document.querySelectorAll(".js-prelaunch").forEach((el) => { el.hidden = true; });
  }
  const dock = document.getElementById("dock");
  if (LAUNCH_OPEN && "IntersectionObserver" in window) {
    let heroVisible = true, footVisible = false;
    const sync = () => {
      const on = !heroVisible && !footVisible;
      dock.classList.toggle("is-on", on);
      dock.setAttribute("aria-hidden", on ? "false" : "true");
      dockBtn.tabIndex = on ? 0 : -1;
    };
    new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; sync(); }).observe(mainBtn);
    new IntersectionObserver(([e]) => { footVisible = e.isIntersecting; sync(); }).observe(document.querySelector(".foot"));
  }

  // ---- Analytics (cookie-free), only when a token is set ----
  if (CF_BEACON_TOKEN) {
    const s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.dataset.cfBeacon = JSON.stringify({ token: CF_BEACON_TOKEN });
    document.head.append(s);
  }

  applyLang();
  if (LAUNCH_OPEN) loadRelease();
})();
