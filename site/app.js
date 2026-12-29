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
    navFeatures: "Features", navPhones: "Phones", navPrice: "Price", navSchool: "Schools",
    navDownload: "Download",
    themeDark: "Dark colours",
    heroTitle1: "From textbook to practice,", heroTitle2: "all in one app.",
    heroLead: "EduKorno is your study buddy for class 9 to 12. Read your textbooks, type a question to find the place in the book, then see how much you remember with MCQs and cards.",
    dlLabel: "Download for Android",
    dlChecking: "Checking the latest version…",
    launchLabel: "The Android app is coming", launchDate: "10 January 2027",
    notifyBtn: "Tell us on WhatsApp", notifyNote: "Send us a message and we'll let you know the day it's out.",
    footAndroidSoon: "10 January",
    q0: "When is the app coming?", a0: "10 January 2027. Send us a message on WhatsApp and we'll tell you that day.",
    heroTrial: "34 textbooks · everything in it now is free · no ads",
    desktopSoon: "Computer app on the way",
    qrAlt: "QR code for edukorno.top",
    qrCaption: "Scan with your phone camera",
    phoneAria: "Sample: it shows the places in a chemistry textbook closest to the question, with page numbers",
    phoneTime: "10:40",
    phoneTitle: "Chemistry", phoneSub: "Class 9–10 · Chapter 5",
    pageHead: "How metals conduct electricity", pageNo: "Page 105",
    pageText: "All metals conduct electricity well. <mark>The electrons that move freely in a metal's crystal carry the current.</mark>",
    phoneQ: "Why does electricity flow through metal?",
    chip1: "Key points", chip2: "MCQs", chip3: "Cards",
    askBar: "Type a question",
    phoneCaption: "Sample screen",
   
   
   
   
   
   
   
   
    featTitle: "Read, search and practise",
    featLead: "30 books for class 9–10, and Sahityapath, Sahapath, English for Today and ICT for class 11–12. The pages look exactly like the printed book.",
    fgBasic: "Books and finding things", planFree: "Free", fgBasicSub: "On Android 8 or later",
    f1t: "Read the books", f1d: "The printed pages, on your phone. Open any chapter in one tap.",
    f2t: "Find a word", f2d: "Type a word and see which book and page it's on.",
    f3t: "MCQ practice", f3d: "Questions from the lesson you just read, made from the book's own lines. At the end, see what you got wrong.",
    f4t: "Flashcards", f4d: "Key points on cards, brought back just before you'd forget them.",
    f5t: "Fill in the blanks", f5d: "Turns your reading into blanks so you can test yourself.",
    f6t: "Math practice", f6d: "Problems built by rule. New numbers every time.",
    f8t: "Text from a photo", f8d: "Take a photo of a book or printed notes and get the text. Fix any mistakes and keep it. Needs a download of about 25 MB the first time.",
    fgPro: "Practice and getting ready", fgProSub: "See for yourself how much stuck",
    p4t: "Recite check", p4d: "Say a poem or definition without looking. It shows which words you missed or got wrong.",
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
    scTitle: "For guardians, teachers and institutions",
    scLead: "When your institution uses EduKorno, attendance, exam results, routines, fees and notices are kept in one place. Each person sees the information meant for them.",
    r1t: "Guardians", r1d: "You can see your child's attendance, exam results, fees due and paid, and the institution's notices. Sign in with your phone number and a code sent by SMS.",
    r2t: "Students", r2d: "Students can see their own attendance, results, class routine and notices. All the study tools are in the same app.",
    r3t: "Teachers", r3d: "You can take class attendance and enter exam marks. It works without internet too; once you are back online, opening the app sends the information.",
    btTitle: "For batch and coaching teachers", soonTag: "Coming",
    btLead: "Do you teach batches? We are building a way to keep your student and fee records on your phone:",
    bt1: "Student list, batches", bt2: "Daily attendance", bt3: "Who paid which month's fee", bt4: "Tests and marks", bt5: "Results straight to guardians' phones",
    scBtn: "Contact us to start at your institution",
    inTitle: "How to install",
    inLead: "The app isn't on the Play Store yet, so you download it straight from this site. The first time, your phone will ask a question or two. Nothing to worry about.",
    s1t: "Download", s1d: "Tap the download button on this site. An APK file named “edukorno” lands in your phone's Downloads.",
    s2t: "Allow it", s2d: "Open the file. Your phone may say installs from here aren't allowed. If it takes you to Settings, turn on “Allow from this source” and come back.",
    s3t: "Tap Install", s3d: "Your phone may show a warning. Read the part below first.",
    s4t: "Sign in, pick your class", s4d: "Enter your phone number and you'll get a code by SMS. Then pick your class and download the books. It works even if your school doesn't use EduKorno.",
    ppTitle: "If Play Protect warns you",
    ppWhy: "<b>First check that the file came from edukorno.top.</b> If it came from anywhere else, or you're not sure, don't install it and write to us. Google may show this message because it doesn't know new apps from outside the Play Store yet.",
    pp1: "<b>If it says “Unsafe app blocked”:</b> if the file is from edukorno.top, tap “More details”, then “Install anyway”.",
    pp2: "<b>If it asks “Send app for scan?”:</b> tap “Scan app”, so Google can check it.",
    pp3: "<b>If it says the app is harmful:</b> don't install it. Send us a picture of the message on WhatsApp.",
    ppSafe: "The app and every update are signed with our own key. If an update's signature doesn't match, the phone won't install it. So download only from edukorno.top, nowhere else.",
    inNote: "When a new version comes out, the app tells you itself. No need to come back here.",
    faqTitle: "Questions people ask",
    q1: "Does it work without internet?", a1: "You need internet to sign in the first time and to download the books. After that, reading, finding things and practice all work offline. New school information (attendance, results, notices) does need internet.",
    q2: "Does the AI write answers for me?", a2: "Not now. We tested it: AI sometimes writes wrong things, and we can't always catch it. So the app shows the closest places in the book and you read the answer there yourself. It may not be in those places; if so, try asking another way.",
    q3: "My phone doesn't have much RAM. Will it work?", a3: "Yes, on Android 8 or later. Books, practice and word search don't need much RAM. Finding places by the meaning of your question needs 3 GB.",
    q4: "Is it safe to install outside the Play Store?", a4: "A file from edukorno.top is the app we signed ourselves. The phone won't install an update whose signature doesn't match. Don't install a file you got anywhere else.",
    q5: "Are English version books available?", a5: "Bangla version books are available now. Only the class 11–12 ICT book is in English. The app itself can be used in Bangla or English.",
    q6: "Which classes have books?", a6: "30 books for class 9–10. For class 11–12 there are 4 now: Sahityapath, Sahapath, English for Today and ICT.",
    q7: "What does the app keep about me?", a7: "Your sign-in phone number, the phones you signed in from, and the school's records if you join one. What you study and the questions you type don't reach us. It's all on the <a href='privacy.html'>privacy page</a>.",
    q8: "How do we start using it at our institution?", a8: "Please send your institution's name and a phone number on WhatsApp or by email. We will tell you the steps.",
    shTitle: "What the app looks like", shLead: "These are samples drawn to look like the app. It has light and dark colours.",
       heroMore: "See what it does",
    howTitle: "Studying with EduKorno",
    howLead: "No more hunting for books, notes and questions in different places. From reading to revision, it's all here.",
    hw1t: "Pick your books",
    hw1d: "Download the books you need for your class.",
    hw2t: "Type a question",
    hw2d: "Stuck? Ask the way you'd ask a friend. It shows which pages of the book to look at.",
    hw3t: "Practise",
    hw3d: "After reading, try MCQs, cards, blanks or sums and see how much you remember.",
    hw4t: "Go over your mistakes",
    hw4d: "Getting one wrong is fine. The app keeps it, so you can come back and get it right.",
                whyTitle: "Why EduKorno",
    wy1t: "From your own textbook",
    wy1d: "Ask a question and it shows the text of your own textbook, with the page, so you can check it yourself.",
    wy2t: "All in one place",
    wy2d: "Books, notes, practice and your study plan live together.",
    wy3t: "Works offline too",
    wy3d: "Once the books are downloaded, reading, searching and practice don't need internet.",
    wy4t: "Your studying stays yours",
    wy4d: "What you study and the questions you type don't reach us. There are no ads either.",
    r4t: "Institution office",
    r4d: "You can manage admissions, student records, fee accounts, exam results, routines and notices from a computer browser.",
    q9: "What is EduKorno?",
    a9: "A study app for class 9 to 12, with textbooks, book search, MCQs, cards and a study plan together. If your school uses it, you also see attendance, results and fees.",
    q10: "Is it free?",
    a10: "Yes, everything in the app now is free. Pro and Max will come later.",
    finTitle: "Learn more easily, your own way.",
    finLead: "Start with one book and one lesson. The rest comes bit by bit.",
    finBtn: "Tell me when it is out",
    navFaq: "FAQ",
    footPage: "On this page",
    mhT: "Practice",
    mhA: "Ask about a lesson",
    mhD: "Today",
    mh1: "12 cards",
    mh2: "3 questions to redo",
    mhB: "Start",
    mt1: "Key points",
    mt2: "Cards",
    mt3: "Test",
    mpT: "Higher maths",
    mpS: "Venn diagram",
    mp1: "Universal set U with set A inside it",
    mp2: "The part outside A is the complement A′",
    mqQ: "“All metals are ____ of electricity.” Which word fits?",
    mq1: "poor conductors",
    mq2: "good conductors",
    mq3: "semiconductors",
    mq4: "insulators",
    mqR: "That's right",
    mdS: "S",
    mdR: "S",
    mdM: "M",
    mdT: "T",
    mdB: "W",
    mlT: "Study plan",
    mlD: "Today",
    ml1: "Read chemistry",
    ml2: "Economics cards",
    ml3: "Maths test",
    mlB: "Add a task",
    sh1: "See what to study today",
    ma1: "Sample: the practice home with today's work",
    sh2: "Zoom in on small print with two fingers",
    ma2: "Sample: a Venn diagram on a book page, zoomed in",
    sh3: "MCQs from the lines of your book",
    ma3: "Sample: an MCQ with the right answer in green",
    sh4: "Write down what to study and when",
    ma4: "Sample: a day's plan with three tasks",
    heroAdults: "Guardian, teacher or institution? This part is for you",
    faqAdults: "Questions from guardians and institutions",
    qg1: "What does my child get in this app?",
    ag1: "Textbooks, practice and a study plan. There are no ads, and no way to exchange messages with strangers.",
    qg2: "Do I have to pay for it?",
    ag2: "No. All the study tools in the app now are free. If a paid option is added later, it will be announced here.",
    qg3: "What information do you keep about my child?",
    ag3: "The sign-in phone number, the phones used to sign in and, if they belong to an institution, its records. What they study and the questions they type do not reach us. Details are on the <a href='privacy.html'>privacy page</a>.",
    ctTitle: "Contact us",
    ctLead: "For starting at your institution, help with installing, or anything else, write to us on WhatsApp or by email.",
    waBtn: "Message on WhatsApp",
    footLine: "Learn more easily.",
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
    document.title = lang === "en" ? "EduKorno · Textbooks, MCQs and a study plan in one app" : bnTitle;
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
