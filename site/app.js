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
  // Before launch: no download anywhere, "coming 10 January 2027" instead.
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
    heroLead: "30 textbooks for class 9–10 and 4 for class 11–12, right on your phone. Type a question and it finds the closest places in the books, with the page number. Once they're downloaded, you don't need internet to study.",
    dlLabel: "Download for Android",
    dlChecking: "Checking the latest version…",
    launchLabel: "The Android app is coming", launchDate: "10 January 2027",
    notifyBtn: "Tell us on WhatsApp", notifyNote: "Send us a message and we'll let you know the day it's out.",
    footAndroidSoon: "10 January",
    q0: "When is the app coming?", a0: "10 January 2027. Send us a message on WhatsApp and we'll tell you that day.",
    heroTrial: "Everything for studying in the app today is free.",
    desktopSoon: "Computer app on the way",
    qrAlt: "QR code for edukorno.top",
    qrCaption: "Scan with your phone camera",
    phoneAria: "Sample: with no internet, it shows the places in a chemistry textbook closest to the question, with page numbers",
    phoneTime: "10:40", phoneOffline: "No internet",
    phoneTitle: "Chemistry", phoneSub: "Class 9–10 · Chapter 5",
    pageHead: "How metals conduct electricity", pageNo: "Page 105",
    pageText: "All metals conduct electricity well. <mark>The electrons that move freely in a metal's crystal carry the current.</mark>",
    phoneQ: "Why does electricity flow through metal?",
    chip1: "Key points", chip2: "MCQs", chip3: "Cards",
    askBar: "Type a question",
    phoneCaption: "Sample screen",
    cmpTitle: "How it's different from searching online",
    cmpLead: "Stuck on something, most of us search online. EduKorno looks in your own textbooks, right inside the phone. Here's what that changes:",
    cmpTopic: "Topic", cmpOther: "Searching online",
    c1t: "Internet", c1o: "Needed every time. Lose the signal and the search stops.", c1e: "Not needed once you've downloaded. It works in the village, on the bus, in a power cut.",
    c2t: "Where it looks", c2o: "All over the internet. May not match your textbook.", c2e: "In your own textbooks, with the page it found, so you can check.",
    c3t: "Data cost", c3o: "Every search uses MB.", c3e: "After the download, reading and searching use no data at all.",
    c4t: "What it shows", c4o: "Things written by all sorts of people. Hard to tell which is right.", c4e: "The places closest to your question, in the book's own words. You read them and work out the answer.",
    c5t: "Focus", c5o: "It's easy to end up in ads and videos.", c5e: "No ads.",
    c6t: "Your questions", c6o: "Go to the servers of whatever company you typed them into.", c6e: "The questions you type stay on your phone. Even we don't get them.",
    featTitle: "What helps when you sit down to study",
    featLead: "30 books for class 9–10, and Sahityapath, Sahapath, English for Today and ICT for class 11–12. The pages look exactly like the printed book.",
    fgBasic: "Books and finding things", planFree: "Free", fgBasicSub: "On Android 8 or later",
    f1t: "Read the books", f1d: "The whole book on your phone. Open any page without internet.",
    f2t: "Find a word", f2d: "Type a word and see which book and page it's on.",
    f3t: "MCQ practice", f3d: "Questions from the lesson you just read, made from the book's own lines. At the end, see what you got wrong.",
    f4t: "Flashcards", f4d: "Key points on cards, brought back just before you'd forget them.",
    f5t: "Fill in the blanks", f5d: "Turns your reading into blanks so you can test yourself.",
    f6t: "Math practice", f6d: "Problems built by rule. New numbers every time.",
    f8t: "Text from a photo", f8d: "Snap a page of a book or printed notes and it pulls out the text. Fix any slips and keep it with your studies. It needs a small one-time download of about 25 MB.",
    fgPro: "Practice and getting ready", fgProSub: "See for yourself how much stuck",
    p4t: "Recite check", p4d: "Say a poem or a definition out loud. It shows where you skipped or slipped a word. To do it without internet you need the speech model.",
    proNote: "<b>If you write about an emergency</b>, the app tries to bring up 999 and other help numbers. But don't wait for an app when you're in danger: call an adult or 999 straight away.",
    fzt: "Zoom in on a page",
    fzd: "Spread two fingers over small print or a picture, or just double-tap.",
    fat: "Ask the book",
    fad: "Type a question in your own words. It shows the closest places in the book, with page numbers. Bangla typed in English letters works too.",
    fkt: "Key points",
    fkd: "A lesson's most useful lines in one place, exactly as the book has them.",
    fpt: "Study planner",
    fpd: "Write down what to study on which day and tick it off. Your exam dates stay in view too.",
    basicName: "Basic",
    proName: "Pro and Max",
    phoneNear: "Closest places in the book",
    phoneP2: "8.4 Making electricity by chemical reaction · page 190",
    phoneP3: "How crystals form · page 103",
    phTitle: "What runs on your phone",
    phLead: "Books and practice run fine on ordinary phones. With a bit more RAM, finding things gets better.",
    thRam: "Phone RAM", thWorks: "What runs", thFeel: "Good to know",
    t1r: "Any phone", t1w: "Reading, word search, key points, MCQs, cards, blanks, math, the planner, school attendance, results and fees.", t1f: "Type a question and it looks for places in the book by matching words.",
    t2r: "3 GB or more", t2w: "All of the above, plus finding places by what your question means, and speech-to-text without internet.", t2f: "These need two small one-time downloads: about 165 MB for search and about 30 MB for speech in Bangla.",
    n1: "Needs Android 8 or later. Finding by meaning and offline speech need a 64-bit phone, which most phones from the last few years are.",
    n2: "The app is about 80 MB. A book is 10 to 35 MB; all 34 together come to about 700 MB. Download only the ones you need.",
    n3: "You need internet to sign in the first time and to download; Wi-Fi is best. After that, none for studying.",
    n4: "To see your RAM: Settings › About phone.",
    prTitle: "Price",
    prLead: "Everything for studying in the app today is free. There's nothing to buy.",
    basicFor: "On any phone with Android 8 or later",
    bl1: "30 books for class 9–10 and 4 for class 11–12", bl2: "Word search, and the places closest to your question", bl3: "Key points, MCQs, cards, blanks, math, recite check", bl4: "Study planner, page zoom, text from photos",
    basicBtn: "Download and start",
    proPrice: "Coming soon",
    proFor: "Not out yet, so there's nothing to buy.",
    pl1: "Everything in Basic", pl2: "Plus help from AI",
    planAfter: "AI sometimes writes wrong things and sounds very sure of them. So we won't switch it on until it passes our safety test. When it does, we'll say so here.",
    scTitle: "For schools too, in the same app",
    scLead: "When a school uses EduKorno, guardians, students and teachers each find what they need right in the app. No more calling the office to ask.",
    r1t: "Guardians", r1d: "How many days your child came to school this month, how the exams went, what fees are due and paid, and the school's notices. Sign in with your phone number and an SMS code.",
    r2t: "Students", r2d: "Your own attendance, results, class routine and notices. And all the study features, of course.",
    r3t: "Teachers", r3d: "Take attendance in class and enter exam marks. Works without internet. Once you're back online, open the app and it sends everything.",
    btTitle: "For batch and coaching teachers", soonTag: "Coming",
    btLead: "Run your own batches? We're building a way to move all of it from notebooks onto your phone:",
    bt1: "Student list, batches", bt2: "Daily attendance", bt3: "Who paid which month's fee", bt4: "Tests and marks", bt5: "Results straight to guardians' phones",
    scBtn: "Tell us if your school wants it",
    inTitle: "How to install",
    inLead: "The app isn't on the Play Store yet, so you download it straight from this site. The first time, your phone will ask a question or two. Nothing to worry about.",
    s1t: "Download", s1d: "Tap the download button on this site. An APK file named “edukorno” lands in your phone's Downloads.",
    s2t: "Allow it", s2d: "Open the file. Your phone may say installs from here aren't allowed. If it takes you to Settings, turn on “Allow from this source” and come back.",
    s3t: "Tap Install", s3d: "Google Play Protect may show a warning. Follow the picture below.",
    s4t: "Sign in, pick your class", s4d: "Enter your phone number and you'll get a code by SMS. Then pick your class and download the books. It works even if your school doesn't use EduKorno.",
    ppTitle: "If Play Protect warns you",
    ppWhy: "Google shows this for new apps from outside the Play Store, because it hasn't checked them itself yet. It doesn't mean anything is wrong with the app. Once we're on the Play Store, it won't appear.",
    pp1: "<b>If it says “Unsafe app blocked”:</b> tap “More details”, then “Install anyway”.",
    pp2: "<b>If it asks “Send app for scan?”:</b> tap either “Scan app” or “Don't send”. The install carries on after that.",
    pp3: "If your phone is in Bangla, the words will be in Bangla; the buttons are in the same places.",
    ppSafe: "The app and every update are signed with our own key. If an update's signature doesn't match, the phone won't install it. So download only from edukorno.top, nowhere else.",
    inNote: "When a new version comes out, the app tells you itself. No need to come back here.",
    faqTitle: "Questions people ask",
    q1: "Does it really work with no internet at all?", a1: "You need internet to sign in the first time and to download the books. After that, reading, finding things and practice all work offline. New school information (attendance, results, notices) does need internet.",
    q2: "Does the AI write answers for me?", a2: "Not now. We tested it: AI sometimes writes wrong things, and we can't always catch it. So the app shows the closest places in the book and you read the answer there yourself. It may not be in those places; if so, try asking another way.",
    q3: "My phone doesn't have much RAM. Will it work?", a3: "Yes, on Android 8 or later. Books, practice and word search don't need much RAM. Finding places by the meaning of your question needs 3 GB.",
    q4: "Is it safe to install outside the Play Store?", a4: "The app and every update are signed with our own key. The phone won't install an update whose signature doesn't match. Just make sure you're downloading from edukorno.top.",
    q5: "Are English version books available?", a5: "Bangla version books are available now. Only the class 11–12 ICT book is in English. The app itself can be used in Bangla or English.",
    ctTitle: "Got a question?",
    ctLead: "Price, setting it up at your school, stuck while installing, anything. Message us on WhatsApp for a quick reply.",
    waBtn: "Message on WhatsApp",
    footLine: "Textbooks and practice, on your phone.",
    footApps: "Apps", footDesktop: "Computer", soonShort: "coming",
    footWeb: "On the web", footContact: "Contact", footPrivacy: "Privacy", footTerms: "Terms of use",
  };

  const T = {
    bn: {
      dlVersion: (v, s) => `ভার্সন ${v} · ${s} · Wi-Fi-তে ডাউনলোড করা ভালো`,
      dlSoon: "প্রথম ভার্সন আসছে",
      dlSoonMeta: "এখনো ডাউনলোডের জন্য তৈরি হয়নি। WhatsApp-এ জানিয়ে রাখলে আসামাত্র খবর দেব।",
      dlError: "নতুন ভার্সন আনা গেল না। ইন্টারনেট দেখে <a href=\"#\" class=\"js-retry\">আবার চেষ্টা করো</a>।",
      dlUnavailable: "ডাউনলোড এখনো চালু হয়নি। একটু পরে <a href=\"#\" class=\"js-retry\">আবার দেখো</a>।",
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
    // Chrome rounds to 2 or 4: only 4 and up is surely 3 GB or more.
    const tier = mem >= 4 ? 3 : 2;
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
