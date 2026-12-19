#!/usr/bin/env python3
"""Copy any image listed in data.js that isn't in assets/img/ yet from Behance.
The site ships with all current images already copied; run this after adding
a new project so its images are stored on github.io too.

    python3 tools/download_images.py

Needs Python 3.8+ and an internet connection; nothing to install.
Run it again any time you add images to data.js; existing files are skipped.
"""
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "assets/js/data.js"
OUT = ROOT / "assets/img"
CDN = "https://mir-s3-cdn-cf.behance.net/"
DIRS = {"m": "project_modules/1400", "c": "projects/max_808", "o": "projects/original"}

# Image references can live in data.js and in the HTML/JS of the home page.
sources = [DATA_FILE, ROOT / "index.html", ROOT / "assets/js/home.js"]
refs = set()
for f in sources:
    refs.update(re.findall(r"['\"]([mco])/([^'\"|]+\.(?:png|jpe?g|gif))(?:\|\d+)?['\"]", f.read_text(encoding="utf-8")))

OUT.mkdir(parents=True, exist_ok=True)
headers = {"User-Agent": "Mozilla/5.0 (portfolio image copy)"}
failed = []
for kind, name in sorted(refs):
    target = OUT / f"{kind}-{name.rsplit('.', 1)[0]}.webp"
    if target.exists() and target.stat().st_size > 0:
        continue
    for url in (CDN + DIRS[kind] + "_webp/" + name, CDN + DIRS[kind] + "/" + name):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=60) as r:
                target.write_bytes(r.read())
            print("saved", target.name)
            break
        except Exception as e:  # try the next variant
            last = e
    else:
        failed.append((name, last))

if failed:
    print("\nCould not download:")
    for name, err in failed:
        print(" ", name, "-", err)
    print("The site still works: these images keep loading from Behance.")
    sys.exit(1)

text = DATA_FILE.read_text(encoding="utf-8")
text = re.sub(r"localImages:\s*false", "localImages: true", text)
DATA_FILE.write_text(text, encoding="utf-8")
print(f"\nDone: {len(refs)} images in assets/img/. data.js now loads them locally.")
