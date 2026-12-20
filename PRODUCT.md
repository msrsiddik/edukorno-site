# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

A static single page at https://edukorno.top, served by GitHub Pages. It sells and distributes the EduKorno apps; the apps themselves are Kotlin Compose Multiplatform (Android now, desktop later).

## Users

- Bangladeshi students of class 9–12 (and their guardians, who often hold the phone and decide what gets installed), most on budget Android phones, many with patchy or costly mobile data.
- School staff deciding whether to use EduKorno for their institution.
- Batch/coaching teachers who teach students privately (feature not built yet).

Bangla is read first; English must be equal.

## Product Purpose

EduKorno is two things in one app:

1. An offline AI study companion: the NCTB textbooks of class 9–10 and 11–12 live on the phone, and an AI model that runs on the phone explains a page, gives examples, makes questions, MCQ tests and flashcards, answers questions from the book and shows the page it found the answer on, reads aloud and checks recitation, turns a photo of a page into text, and generates math rule practice. After a one-time download it needs no internet and has no per-question limit. It is used on a low-priced monthly subscription (price not decided yet, 2026-12-20).
2. The school's portal: guardians and students see attendance, results, fees and notices; teachers take attendance and enter marks, offline first, sending when the net returns.

The page succeeds when a visitor understands "AI study that works without internet, unlimited, at a small monthly fee" in one viewport, knows whether their phone is good enough and what they will get on it, and downloads the Android app or contacts on WhatsApp.

## Positioning

Every other AI study app needs a connection and a subscription and stops at a limit. EduKorno's AI is on the phone: no internet, no limit, a small subscription instead of costly data and server-bound apps, and the student's reading never leaves the phone. Answers come from the student's own textbook, with the page shown.

## Operating Context

- Android APK distributed directly (not Play yet) from https://dl.edukorno.top; the current stable build is described by the signed envelope at https://dl.edukorno.top/channels/stable.json (`{"manifest": base64(json), "signature": ...}`; manifest has versionName, versionCode, url, size, sha256, notes{bn,en}). Before the first release the file does not exist (404); the page must handle that.
- Desktop app: coming later.
- Web apps (school portal on the web, etc.) will live on subdomains of edukorno.top on a VPS; URLs not final.

## Capabilities and Constraints

- Real today: offline AI study (class 9–12 books), school portal (guardian, student, teacher), in-app updates for the direct APK.
- Not yet: desktop build, Play Store listing, batch/coaching teacher tools ("শীঘ্রই আসছে"), iOS.
- Plans (owner, 2026-12-20): Basic free on any phone (reading, book search, rule-made MCQ, flashcards, blanks, math practice, read aloud, photo to text). Pro = AI features, unlimited and offline, on 6 GB+ RAM phones, low monthly subscription (price not decided). Pro free for the first 10 days; without subscribing only AI stops.
- Contact: WhatsApp +880 1577-686887, email edukorno@gmail.com.
- Known gap: the app currently requires a school login (no standalone student sign-up yet), while the page markets to individual students.
- Phone tiers (approximate, by RAM; Android 8.0+ / minSdk 26; AI needs 64-bit): 3 GB books, reading, rule questions and cards, portal; 4 GB adds voice and meaning search; 6 GB+ full AI writing (explain, examples, AI tests, ask the book) with ~1.5 GB model; 8 GB+ and computers the larger model.
- Honest requirements: a one-time AI model download from a few hundred MB up to 1–2 GB; a 64-bit Android phone for AI; speed depends on the phone.

## Brand Commitments

Name: EduKorno. Logo: hand-drawn plum-outlined shapes (teal rectangle, turmeric bar carrying the name, blue triangle, coral and pink circles), files in site/assets. The app's visual world is the nakshi kantha record (DESIGN.md): indigo shell, cool cloth-white ground, dyed threads for state, Hind Siliguri.

## Evidence on Hand

No testimonials, user counts, school names or benchmarks exist; do not invent them. Real features and the real requirements above are the proof.

## Visual preference

Owner asked (2026-12-20) for a clean, good-looking page with all information clear, after rejecting concept-heavy structures (OMR sheet, khata, kantha stitch spine). Convention executed with care beats a costume.

## Product Principles

1. Offline first: the strongest claim is the true one, it works with no internet.
2. Honest: say the model download size and phone needs plainly.
3. Works on the cheapest phone: light page, fast on slow 3G, readable at large font sizes.
4. Two languages, equal footing.

## Accessibility & Inclusion

Low digital literacy guardians and students: large targets, plain words, high contrast, never colour alone; reduced motion honoured.
