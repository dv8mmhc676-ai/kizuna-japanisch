#!/usr/bin/env python3
"""Liest das Lehrwerk (Markdown) ein und baut die App: index.html.
Aufruf: python3 build.py  (liest ../japanisch-lehrwerk/, schreibt dist/index.html)"""
import json, re, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
SRC = HERE.parent / "japanisch-lehrwerk"
LESSONS = ["L00a", "L00b", "L01", "L02", "L03"]

def tables(text):
    """Alle Markdown-Tabellen als Listen von dicts."""
    out, lines, i = [], text.split("\n"), 0
    while i < len(lines):
        if lines[i].startswith("|") and i + 1 < len(lines) and re.match(r"^\|\s*:?-", lines[i + 1]):
            head = [c.strip() for c in lines[i].strip().strip("|").split("|")]
            i += 2
            while i < len(lines) and lines[i].startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                out.append(dict(zip(head, cells)))
                i += 1
        else:
            i += 1
    return out

def clean(v):
    return "" if v in (None, "–", "-") else v

def kana(file, script):
    rows = []
    for r in tables((SRC / "03_vokabeln/kana" / file).read_text()):
        rid = r.get("ID", "")
        if not re.match(r"^[HK]-", rid):
            continue
        grp = "var" if "-D" in rid else "kombi" if "-Y" in rid else str(r.get("Paket", ""))
        rows.append({"id": rid, "c": r["Zeichen"], "r": r["Romaji"], "g": grp,
                     "row": clean(r.get("Reihe")), "ex": clean(r.get("Beispielwort")),
                     "hint": clean(r.get("Merkhilfe")), "s": script})
    return rows

def vocab(lid):
    f = SRC / "03_vokabeln/lektionen" / f"{lid}.md"
    if not f.exists():
        return [], ""
    t = f.read_text()
    rows = []
    for r in tables(t):
        if not re.match(r"^V\d", r.get("ID", "")):
            continue
        rows.append({"id": r["ID"], "k": clean(r.get("Kanji")), "kana": r["Kana"],
                     "r": clean(r.get("Romaji")), "de": r["Deutsch"], "wa": clean(r.get("Wortart")),
                     "info": clean(r.get("Info")), "sf": clean(r.get("Sonderformen"))})
    tips = t.split("## Lerntipps", 1)
    return rows, ("## Lerntipps" + tips[1]) if len(tips) > 1 else ""

def main():
    data = {"lessons": [], "grammar": [], "kana": {}}
    data["kana"]["H"] = kana("hiragana.md", "H")
    data["kana"]["K"] = kana("katakana.md", "K")
    for lid in LESSONS:
        f = SRC / "02_lektionen" / lid / "lektion.md"
        md = f.read_text() if f.exists() else ""
        rows, tips = vocab(lid)
        m = re.search(r"^# (.+)$", md, re.M)
        title = m.group(1) if m else lid
        data["lessons"].append({"id": lid, "title": title, "md": md, "vocab": rows, "tips": tips})
    data["themes"] = []
    for f in sorted((SRC / "02_lektionen").glob("TK*/themenkreis.md")):
        md = f.read_text()
        m = re.search(r"^# (.+)$", md, re.M)
        r = re.search(r"\*\*Lektionen:\*\*\s*L(\d+)\s*[–-]\s*L(\d+)", md)
        ls = [f"L{i:02d}" for i in range(int(r.group(1)), int(r.group(2)) + 1)] if r else []
        data["themes"].append({"id": f.parent.name, "title": m.group(1) if m else f.parent.name, "md": md,
                               "lessons": [l for l in ls if l in LESSONS], "vocab": [], "tips": ""})
    for f in sorted((SRC / "04_grammatik/kapitel").glob("G*.md")):
        md = f.read_text()
        m = re.search(r"^# (.+)$", md, re.M)
        l = re.search(r"\*\*Lektion:\*\*\s*(L\d+\w*)", md)
        gid = f.name.split("-")[0]
        data["grammar"].append({"id": gid, "title": m.group(1) if m else gid, "md": md,
                                "lesson": l.group(1) if l else ""})
    data["grammar"] = [g for g in data["grammar"] if g["lesson"] in LESSONS]
    js = json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")
    tpl = (HERE / "app.html").read_text()
    art = "window.JPGEO=" + (HERE / "jpgeo.json").read_text() + ";\n" + (HERE / "art.js").read_text().replace("/* Platzhalter → Bilder", (HERE / "art2.js").read_text() + "\n" + (HERE / "art3.js").read_text() + "\n/* Platzhalter → Bilder") + "\nwindow.ART=ART;"
    out = tpl.replace("/*DATA*/{}", js).replace("/*ART*/", art.replace("</", "<\\/"))
    (HERE / "dist").mkdir(exist_ok=True)
    (HERE / "dist/index.html").write_text(out)
    # Offline-Web-App (GitHub Pages): gleiche Seite + Manifest, Service Worker, Icons
    import hashlib, shutil
    pw = HERE / "pwa"; pw.mkdir(exist_ok=True)
    (pw / "index.html").write_text(out.replace("<!--PWA-->", (HERE / "pwa-head.html").read_text()))
    ver = hashlib.sha1(out.encode()).hexdigest()[:10]
    (pw / "sw.js").write_text((HERE / "sw.js").read_text().replace("__VERSION__", ver))
    shutil.copy(HERE / "manifest.json", pw / "manifest.json")
    (pw / ".nojekyll").write_text("")
    for f in HERE.glob("icon-*.png"):
        shutil.copy(f, pw / f.name)
    print("ok", len(out), "Bytes;", sum(len(l["vocab"]) for l in data["lessons"]), "Vokabeln;",
          len(data["grammar"]), "Grammatik")

main()
