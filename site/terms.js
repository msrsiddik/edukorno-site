(() => {
  "use strict";
  // Words a visitor may not know. <button class="term" data-term="key"> gets a dotted underline (styles.css)
  // and a click or touch opens a small box under it with these lines.
  const WORDS = {
    pages: { bn: ["পুরো বই পড়া", "ছাপা বইয়ের সব পাতা ফোনেই, আঙুল দিয়ে বড় করে পড়া যায়।"], en: ["Read the whole book", "Every printed page on your phone. Pinch to make it bigger."] },
    search: { bn: ["বইয়ে সার্চ", "একটা শব্দ বা প্রশ্ন লেখো, বইয়ের কোথায় আছে দেখিয়ে দেবে।"], en: ["Search the book", "Type a word or a question and see where it is in the book."] },
    points: { bn: ["মূল কথা", "লম্বা পড়া থেকে শুধু দরকারি লাইনগুলো।"], en: ["Key points", "Just the lines that matter from a long lesson."] },
    cards: { bn: ["ফ্ল্যাশকার্ড", "সামনে প্রশ্ন, উল্টালে উত্তর। মনে রাখতে কাজে লাগে।"], en: ["Flashcards", "A question in front, the answer on the back. Good for remembering."] },
    test: { bn: ["MCQ পরীক্ষা", "বইয়ের লাইন থেকে প্রশ্ন। শেষে দেখায় কোনটা ভুল হলো।"], en: ["MCQ test", "Questions from the book. At the end you see what you got wrong."] },
    sums: { bn: ["অঙ্ক অনুশীলন", "নতুন নতুন সংখ্যা দিয়ে অঙ্ক। এখন ৯ম–১০ম-এর গণিত বইয়ে আছে।"], en: ["Math practice", "Sums with new numbers every time. For now in the class 9–10 Mathematics book."] },
    blanks: { bn: ["শূন্যস্থান", "পড়ার লাইন থেকে কিছু শব্দ বাদ থাকে, তুমি সেগুলো বসাও।"], en: ["Blanks", "Some words are left out of a lesson, and you fill them in."] },
    recite: { bn: ["মুখস্থ বলা", "কবিতা বা সংজ্ঞা না দেখে বলো। কোন শব্দ বাদ পড়ল, দেখিয়ে দেবে।"], en: ["Recite check", "Say a poem or a definition from memory and see which words you missed."] },
    routine: { bn: ["পড়ার রুটিন", "কোন দিন কী পড়বে লিখে রাখো, হয়ে গেলে টিক দাও।"], en: ["Study planner", "Write down what to study on which day, and tick it when done."] },
    photo: { bn: ["ছবি থেকে লেখা", "বই বা ছাপা নোটের ছবি তোলো, ছবির লেখাগুলো অ্যাপে চলে আসবে।"], en: ["Text from photos", "Take a photo of a printed page and its text comes into the app."] },
    ram: { bn: ["RAM", "ফোন একসাথে কতটা কাজ সামলাতে পারে, তার মাপ। ছবি বা গান রাখার জায়গা এটা না।"], en: ["RAM", "How much your phone can work on at once. It is not the space for photos and music."] },
    apk: { bn: ["APK ফাইল", "Android অ্যাপের ফাইল। এটা খুললেই অ্যাপ ইনস্টল শুরু হয়।"], en: ["APK file", "The file of an Android app. Open it and installing starts."] },
    protect: { bn: ["Play Protect", "ফোনে থাকা Google-এর একটা সুবিধা। নতুন অ্যাপ নিরাপদ কি না, দেখে নেয়।"], en: ["Play Protect", "Google's check on your phone. It looks at whether a new app is safe."] },
    signed: { bn: ["সাইন করা", "অ্যাপে আমাদের একটা গোপন ছাপ থাকে। এই ছাপ দেখে ফোন বোঝে, আপডেটটা আমাদেরই বানানো।"], en: ["Signed", "The app carries a secret mark of ours. By it the phone knows an update really comes from us."] },
  };
  const pop = document.createElement("div");
  pop.className = "pop";
  pop.hidden = true;
  pop.setAttribute("role", "status");
  document.body.append(pop);
  let from = null;

  function close() {
    if (from) from.setAttribute("aria-expanded", "false");
    from = null;
    pop.hidden = true;
  }
  function open(b) {
    const again = from === b;
    close();
    const word = WORDS[b.dataset.term];
    if (again || !word) return;
    const [name, line] = word[document.documentElement.lang === "en" ? "en" : "bn"];
    from = b;
    b.setAttribute("aria-expanded", "true");
    pop.replaceChildren(Object.assign(document.createElement("b"), { textContent: name }), Object.assign(document.createElement("p"), { textContent: line }));
    pop.hidden = false;
    const r = b.getClientRects()[0], w = pop.offsetWidth, page = document.documentElement.clientWidth, mid = r.left + r.width / 2;
    const x = Math.min(Math.max(mid - w / 2, 16), page - 16 - w);
    pop.style.left = x + scrollX + "px";
    pop.style.top = r.bottom + scrollY + 10 + "px";
    pop.style.setProperty("--tip", mid - x + "px");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".term");
    if (b) { e.preventDefault(); open(b); } else if (!pop.contains(e.target)) close();
  });
  document.addEventListener("input", close);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && from) { const b = from; close(); b.focus(); } });
  addEventListener("resize", close);
})();
