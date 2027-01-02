#!/usr/bin/env python3
"""Writes site/books-data.js from a book set: python3 tools/make_books.py <folder with catalog.json>"""
import io, json, os, sys, zipfile

GROUPS = [
    ("বাংলা ও ইংরেজি", "Bangla and English", "bangla-sahitya bangla-sahapath bangla-grammar sahityapath sahapath english-for-today english-grammar-and-composition"),
    ("গণিত, বিজ্ঞান ও আইসিটি", "Math, science and ICT", "mathematics higher-mathematics science physics chemistry biology ict"),
    ("সমাজ, ইতিহাস ও অর্থনীতি", "Society, history and economics", "bangladesh-global-studies history-world-civilization geography-and-environment civics-and-citizenship economics"),
    ("ব্যবসায় শিক্ষা", "Business studies", "accounting finance-and-banking business-entrepreneurship"),
    ("ধর্ম শিক্ষা", "Religion", "islamic-studies hindu-religion-studies buddhist-religion-studies christian-religion-studies"),
    ("অন্যান্য", "Others", "agriculture-studies home-science physical-education career-education arts-and-crafts music"),
]
# Chapters of the class 9-10 maths book the app makes sums for (MathTemplates in the app).
SUMS = [1, 2, 3, 4, 5, 9, 10, 11, 12, 13, 16, 17]
SHORT = {"class-11-12": ("১১শ–১২শ", "Class 11–12")}
ENGLISH = {
    "music": "Music", "bangla-sahitya": "Bangla Literature", "bangla-sahapath": "Bangla Supplementary Reader",
    "bangla-grammar": "Bangla Grammar and Composition", "sahityapath": "Bangla Literature (Sahityapath)",
    "sahapath": "Bangla Supplementary Reader (Sahapath)", "ict": "Information and Communication Technology",
    "bangladesh-global-studies": "Bangladesh and Global Studies",
}
# Books held back until a reader has checked them: not in the list, and a line under the class says so. Empty it when they are out.
HELD = set("islamic-studies hindu-religion-studies buddhist-religion-studies christian-religion-studies".split())
HELD_NOTE = ("ধর্ম শিক্ষার বইগুলো এখনো নেই।", "The religion books are not here yet.")
# Books of an older year that the newer shelf does not have yet: the note is written from the two lists.
NEWER, OLDER = "class-09-10-2027", "class-09-10"

root = sys.argv[1]
catalog = json.load(io.open(os.path.join(root, "catalog.json"), encoding="utf-8"))
grouped = {i for g in GROUPS for i in g[2].split()}
classes = []
for c in catalog["classes"]:
    books = []
    for b in c["books"]:
        if b["subject"] not in grouped:
            sys.exit("no group for the book " + b["subject"])
        if b["subject"] in HELD:
            continue
        v = b["versions"][0]
        with zipfile.ZipFile(os.path.join(root, v["text"]["url"])) as z:
            pack = json.loads(z.read("text.json").decode("utf-8"))
        books.append({
            "id": b["subject"], "bn": b["title_bn"], "en": ENGLISH.get(b["subject"], b["title_en"]), "pages": v["pages"],
            "lessons": sum(len(h.get("lessons") or []) for h in pack["chapters"]),
            "math": pack.get("subject_kind") == "math", "sums": b["subject"] == "mathematics" and c["id"].startswith("class-09-10"),
            "ch": [[h.get("no"), h["title"]] for h in pack["chapters"]],
        })
    bn, en = SHORT.get(c["id"], (c["short_bn"], c["short_en"]))
    classes.append({"id": c["id"], "short": {"bn": bn, "en": en}, "note": None, "books": books})
by = {c["id"]: c for c in classes}
if NEWER in by and OLDER in by:
    have = {b["id"] for b in by[NEWER]["books"]}
    gone = [b for b in by[OLDER]["books"] if b["id"] not in have]
    if gone:
        by[NEWER]["note"] = {
            "bn": "২০২৭ সালের এই বইগুলো এখনো নেই: " + ", ".join("“" + b["bn"] + "”" for b in gone) + "। ২০২৬ সালের বইয়ের তালিকায় পাবে।",
            "en": "Not here yet for 2027: " + ", ".join("“" + b["en"] + "”" for b in gone) + ". You'll find them in the 2026 list.",
        }
for c in classes:
    if HELD and c["id"] in (NEWER, OLDER):
        note = c["note"] or {"bn": "", "en": ""}
        c["note"] = {"bn": (note["bn"] + " " + HELD_NOTE[0]).strip(), "en": (note["en"] + " " + HELD_NOTE[1]).strip()}
data = {"classes": classes, "groups": [{"bn": g[0], "en": g[1], "ids": g[2].split()} for g in GROUPS], "sums": SUMS}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site", "books-data.js")
text = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
io.open(out, "w", encoding="utf-8").write("// Written by tools/make_books.py from the book catalog. Don't edit by hand.\nwindow.EK_BOOKS=" + text + ";\n")
print({c["id"]: len(c["books"]) for c in classes}, len(text.encode("utf-8")), "bytes")
