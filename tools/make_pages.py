#!/usr/bin/env python3
"""Create a page at work/<slug>/index.html for every project in assets/js/data.js.

Run it after adding a project to data.js:
    python3 tools/make_pages.py
Existing pages are rewritten; nothing else is touched.
"""
import html
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = (ROOT / "assets/js/data.js").read_text(encoding="utf-8")
SITE_URL = "https://ishakay03.github.io/"


def field(block, name):
    m = re.search(name + r":\s*'((?:[^'\\]|\\.)*)'", block)
    return m.group(1).replace("\\'", "'") if m else ""


TEMPLATE = """<!DOCTYPE html>
<html lang="en" data-root="../../">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title} — Isha Kaydalwar</title>
  <meta name="description" content="{sub}. A project by Isha Kaydalwar.">
  <meta property="og:title" content="{title} — Isha Kaydalwar">
  <meta property="og:description" content="{sub}.">
  <meta property="og:type" content="article">
  <meta property="og:image" content="{image}">
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="../../assets/img/favicon.svg" type="image/svg+xml">
  <script>document.documentElement.classList.add('js', 'entering');</script>
  <link rel="preload" href="../../assets/fonts/archivo-latin-standard-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../../assets/vendor/lenis.css">
  <link rel="stylesheet" href="../../assets/css/site.css">
  <link rel="stylesheet" href="../../assets/css/project.css">
</head>
<body data-project="{slug}">

<header class="nav" id="top">
  <a class="mark" href="../../" aria-label="Isha Kaydalwar, home">
    <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" fill="none" stroke="#2ba6ff" stroke-width="2"/><path d="M11 9v14M16.5 9v14M16.5 16.5 23 9M18.6 14.4 23 23" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>
    <span>Isha Kaydalwar</span>
  </a>
  <nav class="links" aria-label="Sections">
    <a href="../../#work" aria-current="page">Work</a>
    <a href="../../#process">Process</a>
    <a href="../../#index">Index</a>
    <a href="../../#about">About me</a>
  </nav>
  <a class="btn sec sm" href="../../#contact">Contact</a>
</header>

<main id="cs">
  <noscript><p class="wrap" style="padding-top:120px">{title}: {sub}. Turn on JavaScript to see the project.</p></noscript>
</main>

<footer>
  <div class="wrap">
    <div class="fgrid">
      <div>
        <p class="fbig">Isha Kaydalwar</p>
        <p>Product and industrial design<br>National Institute of Design, Madhya Pradesh<br>Bhopal, India</p>
      </div>
      <div><h4>Work</h4><ul id="foot-work"></ul></div>
      <div><h4>Elsewhere</h4><ul id="foot-else"></ul></div>
    </div>
    <div class="legal">
      <span>© <span id="year">2026</span> Isha Kaydalwar. All work shown is the designer’s own or credited to its team.</span>
      <a href="#top">Back to top</a>
    </div>
  </div>
</footer>

<script src="../../assets/js/data.js"></script>
<script src="../../assets/vendor/lenis.min.js"></script>
<script src="../../assets/js/site.js"></script>
<script src="../../assets/js/project.js"></script>
</body>
</html>
"""

blocks = re.split(r"\n  \{\n", DATA.split("window.PROJECTS", 1)[1])[1:]
for b in blocks:
    slug = field(b, "slug")
    if not slug:
        continue
    hero = field(b, "hero")
    kind, rest = hero[0], hero[2:].split("|")[0]
    page = TEMPLATE.format(
        slug=html.escape(slug),
        title=html.escape(field(b, "title")),
        sub=html.escape(field(b, "sub")),
        image=html.escape(SITE_URL + "assets/img/" + kind + "-" + rest.rsplit(".", 1)[0] + ".webp"),
    )
    out = ROOT / "work" / slug / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")
    print("wrote", out.relative_to(ROOT))
