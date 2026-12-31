(() => {
  "use strict";
  // The list itself is books-data.js, written by tools/make_books.py from the book catalog. Don't edit it by hand.
  const { classes, groups, sums } = window.EK_BOOKS;
  const T = {
    bn: { skip: "মূল লেখায় যাও", menu: "মেনু", classes: "শ্রেণি ও সাল", navFeatures: "যা পারবে", navPhones: "কেমন ফোন", navBooks: "বই", navPrice: "দাম", navSchool: "স্কুল", navFaq: "প্রশ্ন",
      docTitle: "কোন বইয়ে কী আছে · EduKorno", title: "কোন বইয়ে কী আছে", lead: "সব বইয়ে সব সুবিধা নেই। তোমার বইয়ে কোনগুলো আছে, এখানে দেখে নাও।", find: "বইয়ের নাম লেখো",
      cBook: "বই", pages: "পুরো বই পড়া", search: "বইয়ে সার্চ", points: "মূল কথা", cards: "ফ্ল্যাশকার্ড", test: "MCQ পরীক্ষা", sums: "অঙ্ক অনুশীলন", none: "মূল কথা, কার্ড আর পরীক্ষা নেই",
      size: (p, l) => `${p} পৃষ্ঠা, ${l}টি পাঠ`, contents: "সূচি", rest: (n) => `বাকি ${n}টি দেখো`, count: (n) => `${n}টি বই`, empty: (q) => `এই তালিকায় “${q}” নামে কোনো বই নেই। অন্য শ্রেণিটাও দেখো।`,
      home: "মূল পাতা", privacy: "গোপনীয়তা", terms: "ব্যবহারের শর্ত", dark: "ডার্ক মোড", light: "লাইট মোড" },
    en: { skip: "Skip to content", menu: "Menu", classes: "Class and year", navFeatures: "Features", navPhones: "Phones", navBooks: "Books", navPrice: "Price", navSchool: "Schools", navFaq: "FAQ",
      docTitle: "What each book has · EduKorno", title: "What each book has", lead: "Not every book has everything. See what yours has.", find: "Type a book's name",
      cBook: "Book", pages: "Read the whole book", search: "Search the book", points: "Key points", cards: "Flashcards", test: "MCQ test", sums: "Math practice", none: "No key points, cards or test",
      size: (p, l) => `${p} pages, ${l} lessons`, contents: "Contents", rest: (n) => `Show ${n} more`, count: (n) => `${n} books`, empty: (q) => `No book called “${q}” in this list. Try the other classes too.`,
      home: "Home", privacy: "Privacy", terms: "Terms", dark: "Dark colours", light: "Light colours" },
  };
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} } };
  let lang = (params.get("lang") || store.get("lang")) === "en" ? "en" : "bn";
  let at = Math.max(0, classes.findIndex((c) => c.id === params.get("class")));
  const num = (n) => lang === "en" ? String(n) : String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  const esc = (s) => s.replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const ic = (n, c = "") => `<svg class="ic ic-sm ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const yes = (t) => `<span class="f">${ic("check")}<b>${t}</b></span>`;
  const plain = (s) => s.normalize("NFC").toLowerCase();

  function row(b) {
    const t = T[lang], many = b.ch.length > 12;
    const tools = !b.math ? yes(t.points) + yes(t.cards) + yes(t.test)
      : b.sums ? `<span class="f sum">${ic("math")}<button type="button" class="term" data-term="sums" aria-expanded="false">${t.sums}</button></span>` : `<span class="f none">${t.none}</span>`;
    const chs = b.ch.map(([n, name], i) => `<li${many && i > 9 ? " hidden" : ""}><i>${num(i + 1)}.</i><span><span lang="${/[\u0980-\u09FF]/.test(name) ? "bn" : "en"}">${esc(name)}</span>${b.sums && sums.includes(n) ? ` <mark>${t.sums}</mark>` : ""}</span></li>`).join("");
    return `<details class="bk" data-id="${b.id}"><summary><div class="row"><span class="name">${esc(b[lang])}</span>${yes(t.pages)}${yes(t.search)}${tools}${ic("chev", "chev")}</div></summary>
<div class="more"><p class="size">${t.size(num(b.pages), num(b.lessons))}</p><div><h3>${t.contents}</h3><ol class="chs">${chs}</ol>${many ? `<button class="allch" type="button">${t.rest(num(b.ch.length - 10))}</button>` : ""}</div></div></details>`;
  }

  function list() {
    const t = T[lang], c = classes[at], q = $("#q").value.trim();
    const open = new Set([...document.querySelectorAll(".bk[open]")].map((d) => d.dataset.id));
    document.querySelectorAll(".seg button").forEach((b, i) => b.setAttribute("aria-pressed", i === at));
    const seg = $(".seg"), on = seg.children[at];
    seg.scrollLeft = on.offsetLeft - seg.offsetLeft - 20;
    const note = $(".bk-note");
    note.textContent = c.note ? c.note[lang] : "";
    note.hidden = !c.note;
    let n = 0, out = "";
    for (const g of groups) {
      const found = g.ids.map((id) => c.books.find((b) => b.id === id)).filter((b) => b && (!q || plain(b.bn + " " + b.en).includes(plain(q))));
      if (!found.length) continue;
      n += found.length;
      out += `<h2 class="grp">${g[lang]}</h2><div class="list">${found.map(row).join("")}</div>`;
    }
    $("#books").innerHTML = out || `<p class="empty">${t.empty(esc(q))}</p>`;
    document.querySelectorAll(".bk").forEach((d) => { d.open = open.has(d.dataset.id); });
    $("#n").textContent = t.count(num(n));
    $(".cols").hidden = !n;
  }

  const root = document.documentElement;
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  function theme() {
    $("#theme-toggle").setAttribute("aria-label", isDark() ? T[lang].light : T[lang].dark);
    $('meta[name="theme-color"]').content = isDark() ? "#1A1117" : "#FFFDFC";
  }

  function words() {
    const t = T[lang];
    root.lang = lang;
    document.title = t.docTitle;
    document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = t[e.dataset.t]; });
    document.querySelectorAll("[data-t-aria]").forEach((e) => { e.setAttribute("aria-label", t[e.dataset.tAria]); });
    $("#q").placeholder = t.find;
    $("#year").textContent = num(new Date().getFullYear());
    const l = $("#lang-toggle");
    l.textContent = lang === "en" ? "বাংলা" : "English";
    l.lang = lang === "en" ? "bn" : "en";
    l.setAttribute("aria-label", lang === "en" ? "বাংলায় দেখাও" : "Show in English");
    document.querySelectorAll(".seg button").forEach((b, i) => { b.textContent = classes[i].short[lang]; });
    theme();
    list();
  }

  classes.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.addEventListener("click", () => { at = i; list(); });
    $(".seg").append(b);
  });
  $("#q").addEventListener("input", list);
  $("#books").addEventListener("click", (e) => {
    const b = e.target.closest(".allch");
    if (!b) return;
    b.previousElementSibling.querySelectorAll("[hidden]").forEach((x) => { x.hidden = false; });
    b.remove();
  });
  $("#lang-toggle").addEventListener("click", () => { lang = lang === "en" ? "bn" : "en"; store.set("lang", lang); words(); });
  $("#theme-toggle").addEventListener("click", () => { root.dataset.theme = isDark() ? "light" : "dark"; store.set("theme", root.dataset.theme); theme(); });
  const top = document.querySelector(".top");
  const onScroll = () => top.classList.toggle("is-scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  words();
})();
