"""Assemble the GitHub Pages site for the portfolio folders.

Each static site folder is copied to _site/<folder>/. Root-absolute links ("/contact/",
"/assets/x.css") are rewritten to "/<repo>/<folder>/..." so the sites work under
https://<user>.github.io/<repo>/<folder>/. Source files in the repository are not changed.
"""
import os, re, shutil, sys, pathlib

repo = sys.argv[1]                     # e.g. Harsh-IITM30
static = []  # site source now lives in private repos; every site has its own domain (see REDIRECTS)
REDIRECTS = {"3d-scroll-cafe-website": "https://3dscrollburger.harshdigitalstudio.com/",
             "3d-scroll-coffee-website": "https://3dscrollcoffee.harshdigitalstudio.com/",
             "aurelia-dental-studio": "https://dentalclinicstyle1.harshdigitalstudio.com/",
             "aurelia-dental-studio-v2": "https://dentalclinicclstyle2.harshdigitalstudio.com/",
             "aurelia-dental-studio-v3": "https://dentalclinicstyle3.harshdigitalstudio.com/",
             "velour-3d-clothing-brand": "https://3d-clothingbrand.harshdigitalstudio.com/",
             "the-grand-aurelle": "https://hotel1.harshdigitalstudio.com/",
             "banquet-hall": "https://banquet1.harshdigitalstudio.com/",
             "gym": "https://gym1.harshdigitalstudio.com/",
             "beauty-salon": "https://salon1.harshdigitalstudio.com/",
             "specialist-doctor": "https://doctor1.harshdigitalstudio.com/",
             "resorts": "https://resorts1.harshdigitalstudio.com/",
             "dental-clinic": "https://dental1.harshdigitalstudio.com/",
             "wedding-venue": "https://wedding1.harshdigitalstudio.com/",
             "real-estate-developer": "https://realestate1.harshdigitalstudio.com/",
             "restaurant": "https://restaurant1.harshdigitalstudio.com/",
             "interior-designers": "https://interiors1.harshdigitalstudio.com/",
             "peakline-roofing": "https://roofingservicemp.harshdigitalstudio.com/",
             "vaarani-silk-saree-brand-website": "https://banrasi-sarree-brand.harshdigitalstudio.com/",
             "sei-piatti-pasta-bar-website": "https://dish-cafe.harshdigitalstudio.com/"}
out = pathlib.Path("_site"); shutil.rmtree(out, ignore_errors=True); out.mkdir()

ATTR = re.compile(r'(\b(?:href|src|action|poster|data-src)\s*=\s*["\'])/(?!/)')
SRCSET = re.compile(r'(\bsrcset\s*=\s*["\'])([^"\']*)(["\'])')
CSSURL = re.compile(r'(url\(\s*["\']?)/(?!/)')
JSPATH = re.compile(r'(["\'`])/(?=(?:assets|img|images|frames|css|js|media|fonts)/)')

for name in static:
    src, dst = pathlib.Path(name), out / name
    shutil.copytree(src, dst, ignore=shutil.ignore_patterns("README.md", ".git*", "_headers", "node_modules"))
    base = f"/{repo}/{name}/"
    for p in dst.rglob("*"):
        if p.suffix.lower() not in (".html", ".css", ".js", ".xml", ".webmanifest", ".json"):
            continue
        t = p.read_text(encoding="utf-8", errors="ignore"); o = t
        if p.suffix.lower() in (".html", ".xml"):
            t = ATTR.sub(lambda m: m.group(1) + base, t)
            t = SRCSET.sub(lambda m: m.group(1) + re.sub(r'(^|,\s*)/(?!/)', lambda k: k.group(1) + base, m.group(2)) + m.group(3), t)
        if p.suffix.lower() in (".html", ".css"):
            t = CSSURL.sub(lambda m: m.group(1) + base, t)
        if p.suffix.lower() == ".js":
            t = JSPATH.sub(lambda m: m.group(1) + base, t)
        if t != o:
            p.write_text(t, encoding="utf-8")

# sites with their own domain: every old GitHub Pages address forwards there
for name, url in REDIRECTS.items():
    d = out / name
    if d.exists(): shutil.rmtree(d)
    d.mkdir()
    page = (f'<!doctype html><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="{url}">'
            f'<meta http-equiv="refresh" content="0; url={url}"><meta name="robots" content="noindex">'
            f'<script>location.replace("{url}")</script><p>This site has moved to <a href="{url}">{url}</a>.</p>')
    (d / "index.html").write_text(page, encoding="utf-8")
    (d / "404.html").write_text(page, encoding="utf-8")

(out / ".nojekyll").write_text("")
links = "".join(f'<li><a href="{u}">{d}</a></li>' for d, u in REDIRECTS.items())
(out / "index.html").write_text(f'<!doctype html><meta charset="utf-8"><title>Harsh Digital Studio — portfolio</title>'
    f'<meta name="robots" content="noindex"><h1>Harsh Digital Studio</h1><ul>{links}</ul>'
    f'<p><a href="https://github.com/{os.environ.get("GITHUB_REPOSITORY", "Harsh-IITM30/Harsh-IITM30")}">GitHub</a></p>', encoding="utf-8")
print("assembled", sorted(x.name for x in out.iterdir()))
