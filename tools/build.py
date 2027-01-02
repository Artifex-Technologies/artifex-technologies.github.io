#!/usr/bin/env python3
"""Build the project pages of artifextech.sh from tools/projects.toml.

For every project in the data file this writes projects/<slug>/index.html, converts its screenshots and icon into
projects/<slug>/img/ (only those not there yet, unless --force), and points that project's card on the landing page at
the new page with its icon. Projects that are not in the data file are left alone, cards included, so entries can be
added one at a time. Once any project has a `category`, the landing page's project list is written from the data
instead: one heading per category, in the order of CATEGORIES, each project's card under its own.

When tools/apps.toml exists, this also writes applications/index.html (the apps that come with Labyrinth OS, and ours
in Agora) and puts a wide card to it at the top of the Applications group. An app in Agora without a page of its own has
its icon or picture in applications/img/.

Each tools/pages/<slug>.html (a title line, a description line, then the body's HTML) becomes <slug>/index.html with the
landing page's header and footer: pages written by hand, such as About and Contact. When <slug>/<slug>.css, <slug>/<slug>.js
or <slug>/share.png are there, the page gets that style, that script, or that picture for links shared elsewhere.

Last, it writes sitemap.xml for search engines: the landing page, each project page, the applications page and those pages,
each with the day it last changed (its last commit, or today when it has changes not committed yet). robots.txt points to it.

    python3 tools/build.py --src ~/src        # ~/src holds a checkout of each repository, named as in the data file
    python3 tools/build.py                    # no conversion needed: pages and cards only

Standard library only. Images go through cwebp, magick, vips or ffmpeg, whichever is found first. A shot with a crop
(one window cut out of a desktop picture, its rounded corners made transparent) needs magick, vips or ffmpeg; after
changing a crop, run with --force so the pictures are made again.
"""

import argparse
import hashlib
import html
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import tomllib
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "tools" / "projects.toml"
APPS = ROOT / "tools" / "apps.toml"
PAGES = ROOT / "tools" / "pages"
CATEGORIES = ("Operating systems", "Desktop environment", "Local AI", "Applications", "Services")
GITHUB = "https://github.com/Artifex-Technologies/"
FULL_W, THUMB_W, ICON_W = 1920, 320, 256
FULL_Q, THUMB_Q = 80, 70
CORNER = 11  # the radius of a Yggdrasil window's corners, in pixels; a shot's `radius` overrides it


def esc(s):
    return html.escape(s, quote=True)


# ---------- images ----------

def png_size(path):
    with open(path, "rb") as f:
        head = f.read(24)
    if head[:8] != b"\x89PNG\r\n\x1a\n":
        sys.exit(f"{path}: not a PNG")
    return struct.unpack(">II", head[16:24])


def webp_size(path):
    data = Path(path).read_bytes()[:30]
    if data[:4] != b"RIFF" or data[8:12] != b"WEBP":
        sys.exit(f"{path}: not a WebP file")
    kind = data[12:16]
    if kind == b"VP8 ":
        w, h = struct.unpack("<HH", data[26:30])
        return w & 0x3FFF, h & 0x3FFF
    if kind == b"VP8L":
        b = int.from_bytes(data[21:25], "little")
        return (b & 0x3FFF) + 1, ((b >> 14) & 0x3FFF) + 1
    if kind == b"VP8X":
        return int.from_bytes(data[24:27], "little") + 1, int.from_bytes(data[27:30], "little") + 1
    sys.exit(f"{path}: unknown WebP kind {kind!r}")


def tool(names=("cwebp", "magick", "vips", "ffmpeg")):
    for name in names:
        if shutil.which(name):
            return name
    sys.exit(f"no image converter: install one of {', '.join(names)}")


def run(cmd):
    cmd = [str(c) for c in cmd]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"{' '.join(map(str, cmd))} failed:\n{r.stderr}")


def to_webp(src, out, width, quality):
    """Write src as WebP, at most `width` wide, never enlarged."""
    w, _ = png_size(src)
    w = min(w, width)
    t = tool()
    if t == "cwebp":
        run(["cwebp", "-quiet", "-metadata", "none", "-q", str(quality), "-resize", str(w), "0", src, "-o", out])
    elif t == "magick":
        run(["magick", src, "-strip", "-resize", f"{w}x", "-quality", str(quality), out])
    elif t == "vips":
        # (without a height the picture would have to fit a square that wide)
        run(["vips", "thumbnail", src, f"{out}[Q={quality},strip]", str(w), "--height", "100000", "--size", "down"])
    else:
        run(["ffmpeg", "-loglevel", "error", "-y", "-i", src, "-vf", f"scale={w}:-1", "-c:v", "libwebp",
             "-quality", str(quality), "-map_metadata", "-1", out])


def cut_window(src, crop, radius, tmp):
    """The window at crop = [x, y, w, h] in src, as a PNG whose corners outside `radius` are transparent."""
    x, y, w, h = (int(v) for v in crop)
    sw, sh = png_size(src)
    if x < 0 or y < 0 or w <= 2 * radius or h <= 2 * radius or x + w > sw or y + h > sh:
        sys.exit(f"{src}: crop {crop} does not fit in {sw}x{sh}")
    out = tmp / "window.png"
    t = tool(("magick", "vips", "ffmpeg"))
    if t == "magick":
        run(["magick", src, "-crop", f"{w}x{h}+{x}+{y}", "+repage", "-alpha", "set", "(", "-size", f"{w}x{h}",
             "xc:none", "-fill", "white", "-draw", f"roundrectangle 0,0 {w - 1},{h - 1} {radius},{radius}", ")",
             "-compose", "DstIn", "-composite", out])
    elif t == "vips":
        mask = tmp / "mask.svg"
        mask.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}">'
                        f'<rect width="{w}" height="{h}" rx="{radius}" ry="{radius}" fill="#fff"/></svg>')
        run(["vips", "crop", src, tmp / "cut.v", x, y, w, h])
        run(["vips", "extract_band", tmp / "cut.v", tmp / "rgb.v", "0", "--n", "3"])
        run(["vips", "svgload", mask, tmp / "mask.v"])
        run(["vips", "extract_band", tmp / "mask.v", tmp / "alpha.v", "3"])
        run(["vips", "bandjoin", f"{tmp / 'rgb.v'} {tmp / 'alpha.v'}", out])
    else:
        r = radius
        dx = f"max(max({r}-X-0.5,X+0.5-(W-{r})),0)"
        dy = f"max(max({r}-Y-0.5,Y+0.5-(H-{r})),0)"
        alpha = f"255*clip({r}+0.5-hypot({dx},{dy}),0,1)"
        run(["ffmpeg", "-loglevel", "error", "-y", "-i", src, "-vf",
             f"crop={w}:{h}:{x}:{y},format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='{alpha}'",
             "-frames:v", "1", out])
    return out


def png_icon(src, out):
    """Copy a PNG icon, scaled down to ICON_W if it is larger."""
    w, _ = png_size(src)
    if w <= ICON_W:
        shutil.copyfile(src, out)
        return
    t = tool()
    if t == "magick":
        run(["magick", src, "-strip", "-resize", f"{ICON_W}x{ICON_W}", out])
    elif t == "vips":
        run(["vips", "thumbnail", src, f"{out}[strip]", str(ICON_W), "--size", "down"])
    elif t == "ffmpeg":
        run(["ffmpeg", "-loglevel", "error", "-y", "-i", src, "-vf", f"scale={ICON_W}:-1", out])
    else:
        sys.exit("cwebp cannot write PNG: install magick, vips or ffmpeg to scale a PNG icon")


def source(src_dir, rel):
    if src_dir is None:
        sys.exit(f"{rel}: image not built yet; run with --src DIR (a checkout of each repository)")
    p = Path(src_dir) / rel
    if not p.is_file():
        sys.exit(f"{p}: not found")
    return p


# ---------- pages ----------

def shell(index_html):
    """The landing page's header, with its in-page links made absolute."""
    head = re.search(r"<header>.*?</header>", index_html, re.S).group(0)
    head = head.replace('href="#', 'href="/#')
    return head


# The columns of links in the footer: a title and the landing page's groups that go under it.
FOOT_COLUMNS = (("Systems", ("Operating systems", "Desktop environment")), ("Applications", ("Applications",)),
                ("AI and services", ("Local AI", "Services")))
SOCIAL = ("Facebook", "GitHub", "LinkedIn", "Mastodon", "X")


def social_icons():
    """The links to Artifex's own accounts as icons alone, taken from the tiles on the Contact page (the ones above its
    first heading), so an address stands in one place."""
    tiles = (PAGES / "contact.html").read_text().split("<h2>")[0]
    out = []
    for name in SOCIAL:
        m = re.search(rf'<a class="card"( rel="me")? href="([^"]+)"><h3>(<svg.*?</svg>){name}</h3>', tiles)
        if m is None:
            sys.exit(f"contact.html: no tile for {name}, which the footer links to")
        out.append(f'<a{m.group(1) or ""} href="{m.group(2)}" aria-label="{name}" title="{name}">{m.group(3)}</a>')
    return '<div class="social">' + "".join(out) + '</div>'


def footer(projects, apps):
    """The footer of every page: links to the whole site, where Artifex is, its accounts, and the licenses."""
    def column(title, links):
        items = "".join(f'<li><a href="{href}">{esc(text)}</a></li>' for text, href in links)
        return f'<div><h2>{esc(title)}</h2><ul>{items}</ul></div>'

    columns = []
    for title, groups in FOOT_COLUMNS:
        links = [(p["name"], f'/projects/{p["slug"]}/') for p in projects if p.get("category") in groups and not p.get("soon")]
        if title == "Applications" and apps:
            links.append(("All applications", "/applications/"))
        links.sort(key=lambda link: link[0].casefold())
        if links:
            columns.append(column(title, links))
    columns.append(column("Artifex", [("About", "/about/"), ("Contact", "/contact/"),
                                      ("Sponsor", "https://github.com/sponsors/ChymaeraLabs"), ("Upcoming", "/upcoming/")]))
    return "\n".join([
        '<footer><div class="wrap">', '<nav class="sitelinks" aria-label="Footer">', *columns, '</nav>',
        '<div class="imprint">', '<div><address>Artifex Technologies, Bozeman, MT</address>',
        '<p>© 2026 Artifex Technologies</p></div>', social_icons(), '</div>',
        '<p class="legal">Licensed MPL-2.0 unless a repo says otherwise. This page sets no cookies and loads nothing from '
        'other sites. Font: Atkinson Hyperlegible by the Braille Institute '
        '(<a href="/fonts/OFL.txt">SIL Open Font License</a>).</p>', '</div></footer>'])


def stem(rel):
    return Path(rel).stem


def icon_name(p):
    return "icon" + Path(p["icon"]).suffix.lower() if p.get("icon") else None


def build_images(p, src_dir, force):
    out = ROOT / "projects" / p["slug"] / "img"
    out.mkdir(parents=True, exist_ok=True)
    keep = set()
    for sec in p.get("section", []):
        for s in sec["shots"]:
            dests = [(out / f"{stem(s['src'])}{suffix}.webp", width, q)
                     for suffix, width, q in (("", FULL_W, FULL_Q), ("-thumb", THUMB_W, THUMB_Q))]
            keep.update(d.name for d, _, _ in dests)
            todo = [d for d in dests if force or not d[0].exists()]
            if not todo:
                continue
            with tempfile.TemporaryDirectory() as tmp:
                pic = source(src_dir, s["src"])
                if s.get("crop"):
                    pic = cut_window(pic, s["crop"], s.get("radius", CORNER), Path(tmp))
                for dest, width, q in todo:
                    to_webp(pic, dest, width, q)
    if p.get("icon"):
        dest = out / icon_name(p)
        keep.add(dest.name)
        if force or not dest.exists():
            src = source(src_dir, p["icon"])
            if dest.suffix == ".svg":
                shutil.copyfile(src, dest)
            else:
                png_icon(src, dest)
    for f in out.iterdir():
        if f.name not in keep:
            f.unlink()
    if not keep:
        out.rmdir()


def tile_icon(src, out, credit):
    """One of Liki's glyphs (24 units wide, one color) on the dark tile the projects' own icons have."""
    m = re.search(r"<svg[^>]*>(.*)</svg>", src.read_text(), re.S)
    if not m:
        sys.exit(f"{src}: not an SVG")
    glyph = re.sub(r' fill="currentColor"', "", m.group(1)).strip()
    note = f"<!-- {credit} -->" if credit else ""
    out.write_text('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 1024 1024">' + note +
                   '<rect x="40" y="40" width="944" height="944" rx="190" fill="#1b1b22"/>'
                   f'<g fill="#7c54d6" transform="translate(215.04,215.04) scale(24.7467)">{glyph}</g></svg>\n')


def app_image(a):
    """The file name in applications/img/ of an app without a page."""
    return anchor(a["name"]) + (".webp" if a.get("shot") else ".svg")


def build_app_images(apps, src_dir, force):
    """applications/img/: the icon or the picture of each app in Agora that has no page of its own."""
    out = ROOT / "applications" / "img"
    out.mkdir(parents=True, exist_ok=True)
    keep = set()
    for a in apps.get("agora", []):
        if a.get("slug"):
            continue
        if bool(a.get("icon")) == bool(a.get("shot")):
            sys.exit(f'apps.toml: {a["name"]} needs an icon or a shot, and not both')
        dest = out / app_image(a)
        keep.add(dest.name)
        if dest.exists() and not force:
            continue
        if a.get("icon"):
            own = ROOT / a["icon"] if a["icon"].startswith("tools/") else None
            tile_icon(own or source(src_dir, a["icon"]), dest, a.get("credit"))
            continue
        with tempfile.TemporaryDirectory() as tmp:
            pic = source(src_dir, a["shot"])
            if a.get("crop"):
                pic = cut_window(pic, a["crop"], a.get("radius", CORNER), Path(tmp))
            to_webp(pic, dest, FULL_W, FULL_Q)
    for f in out.iterdir():
        if f.name not in keep:
            f.unlink()
    if not keep:
        out.rmdir()


# A right-pointing chevron; the previous arrow mirrors it in CSS.
CHEVRON = ('<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">'
           '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" '
           'stroke-linejoin="round"/></svg>')


def viewer(p, sec):
    sid = sec["id"]
    imgdir = ROOT / "projects" / p["slug"] / "img"
    n = len(sec["shots"])
    slides, thumbs = [], []
    for i, s in enumerate(sec["shots"], 1):
        name = stem(s["src"])
        fw, fh = webp_size(imgdir / f"{name}.webp")
        tw, th = webp_size(imgdir / f"{name}-thumb.webp")
        cap = esc(s["caption"])
        alt = esc(s.get("alt", s["caption"]))
        arrows = ""
        if i > 1:
            arrows += f'<a class="arrow prev" href="#{sid}-{i - 1}" aria-label="Previous screenshot"><span class="knob">{CHEVRON}</span></a>'
        if i < n:
            arrows += f'<a class="arrow next" href="#{sid}-{i + 1}" aria-label="Next screenshot"><span class="knob">{CHEVRON}</span></a>'
        slides.append(
            f'<figure class="slide{" win" if s.get("crop") else ""}" id="{sid}-{i}">'
            f'<div class="frame"><img src="img/{name}.webp" width="{fw}" height="{fh}" loading="lazy" decoding="async" alt="{alt}">'
            f'{arrows}</div>'
            f'<figcaption><span>{cap}</span><span class="nav"><span class="count">{i} of {n}</span>'
            f'<a href="img/{name}.webp">Full size</a></span></figcaption></figure>')
        thumbs.append(
            f'<li><a href="#{sid}-{i}"><img src="img/{name}-thumb.webp" width="{tw}" height="{th}" loading="lazy" '
            f'decoding="async" alt="{i}: {cap}"></a></li>')
    title = esc(sec["title"])
    see = sec.get("see")
    see = f'<p class="about"><a href="{esc(see["href"])}">{esc(see["text"])}</a></p>\n' if see else ""
    return (f'<section class="shots" id="{sid}" aria-labelledby="{sid}-h">\n'
            f'<h2 id="{sid}-h">{title}</h2>\n{see}'
            f'<div class="strip" tabindex="0" role="region" aria-label="{title}: {n} screenshots, scroll sideways">\n'
            + "\n".join(slides) + "\n</div>\n"
            f'<ol class="thumbs" aria-label="{title}: jump to a screenshot">\n' + "\n".join(thumbs) + "\n</ol>\n"
            "</section>")


def asset(name):
    """/name?v=<first 10 hex of its SHA-256>: a changed file gets a new address, so a browser never pairs a page with an
    older cached copy of the stylesheet or script."""
    return f"/{name}?v={hashlib.sha256((ROOT / name).read_bytes()).hexdigest()[:10]}"


ASSET_LINK = re.compile(r'(href|src)="/?(style\.css|viewer\.js)(\?v=[0-9a-f]+)?"')


def versioned(html):
    """Point a hand-written page's stylesheet and script links at their current versions."""
    return ASSET_LINK.sub(lambda m: f'{m.group(1)}="{asset(m.group(2))}"', html)


def social(path, title, line):
    """The page's address, and what a link to it looks like when it is shared: with the share.png in the page's own folder,
    or else the landing page's."""
    host = "https://" + (ROOT / "CNAME").read_text().strip()
    picture = f"{path}/share.png" if (ROOT / path / "share.png").exists() else "img/share.png"
    w, h = png_size(ROOT / picture)
    return [f'<link rel="canonical" href="{host}/{path}/">'] + [
        f'<meta property="og:{k}" content="{esc(str(v))}">' for k, v in (
            ("type", "website"), ("site_name", "Artifex Technologies"), ("title", title), ("description", line),
            ("url", f"{host}/{path}/"), ("image", host + asset(picture)), ("image:width", w), ("image:height", h))] + [
        '<meta name="twitter:card" content="summary_large_image">']


def top(path, title, line, head, extra_head=()):
    """The opening of the page in the folder `path`, up to and including <main>; extra_head goes at the end of <head>."""
    return ['<!DOCTYPE html>', '<html lang="en">', '<head>', '<meta charset="utf-8">',
            '<meta name="viewport" content="width=device-width,initial-scale=1">',
            f'<title>{esc(title)} · Artifex Technologies</title>',
            f'<meta name="description" content="{esc(line)}">',
            '<meta name="theme-color" content="#000000">',
            '<link rel="preload" href="/fonts/AtkinsonHyperlegible-Regular.woff2" as="font" type="font/woff2" crossorigin>',
            f'<link rel="stylesheet" href="{asset("style.css")}">',
            '<link rel="icon" type="image/png" href="/img/favicon.png">',
            '<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">',
            *social(path, title, line), *extra_head, '</head>', '<body>', head, '<main class="wrap project">']


def page(p, head, foot):
    name = esc(p["name"])
    sections = p.get("section", [])
    script = [f'<script src="{asset("viewer.js")}" defer></script>'] if sections else []
    out = top(f'projects/{p["slug"]}', p["name"], p["line"], head, script) + ['<section class="phead">']
    if p.get("icon"):
        out.append(f'<img class="pico" src="img/{icon_name(p)}" width="96" height="96" alt="{name} icon">')
    # no line under the title: it said what the description below it says (`line` is the page's description for search
    # engines, and the card's text)
    out.append(f'<div><h1>{name}</h1></div>')
    out.append('</section>')
    out.append(f'<p class="about">{esc(p["text"])}</p>')
    btns = [f'<a class="btn main" href="{GITHUB}{esc(p["repo"])}">View on GitHub</a>']
    if p.get("get"):
        btns.append(f'<a class="btn" href="{esc(p["get"]["href"])}">{esc(p["get"]["label"])}</a>')
    if p.get("next"):
        btns.append(f'<a class="btn" href="{esc(p["next"]["href"])}">{esc(p["next"]["label"])}</a>')
    out.append('<div class="btns">' + "".join(btns) + '</div>')
    if len(sections) > 1:
        links = "".join(f'<li><a href="#{s["id"]}">{esc(s["title"])}</a></li>' for s in sections)
        out.append(f'<nav class="toc" aria-label="Screenshot sections"><h2>Screenshots</h2><ul>{links}</ul></nav>')
    for s in sections:
        out.append(viewer(p, s))
    out.append('<p class="back"><a href="/#projects">Back to all projects</a></p>')
    out += ['</main>', foot, '</body>', '</html>', '']
    return "\n".join(out)


def anchor(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def card(p):
    label = "coming soon" if p.get("soon") else p.get("tag")
    tag = f'<span class="tag">{esc(label)}</span>' if label else ""
    body = f'<h3>{esc(p["name"])}{tag}</h3><p>{esc(p["line"])}</p>'
    ico = ""
    if p.get("icon"):
        ico = f'<img class="ico" src="/projects/{p["slug"]}/img/{icon_name(p)}" width="44" height="44" alt="">'
    cls = "card has-ico" if ico else "card"
    if p.get("soon"):
        # no page to open: a plain box, not a link
        return f'<div class="{cls} soon">{ico}{body}</div>'
    return f'<a class="{cls}" href="/projects/{p["slug"]}/">{ico}{body}</a>'


APPS_CARD = ('<a class="card wide" href="/applications/"><h3>All applications</h3><p>What comes with Labyrinth OS, '
             'and our apps in Agora, its app store.</p></a>')


def in_order(cards, name):
    """Cards in alphabetical order, the ones with a tag (early, coming soon, preview) after the others."""
    return sorted(cards, key=lambda c: (bool(c.get("soon") or c.get("tag")), name(c).casefold()))


def grouped(index_html, projects, apps):
    """The landing page with its project list written from the data, one heading per category, each group's cards
    `in_order` (the All applications card first)."""
    m = re.search(r'(<section id="projects">\n)(.*?)(</section>)', index_html, re.S)
    names = {p["name"] for p in projects}
    left = [n for n in re.findall(r"<h3>([^<]*)", m.group(2)) if n not in names and n != "All applications"]
    if left:
        sys.exit(f"cards on the landing page with no project in the data: {', '.join(left)}")
    out = []
    for c in CATEGORIES:
        members = in_order((p for p in projects if p["category"] == c), lambda p: p["name"])
        group = [card(p) for p in members]
        if c == "Applications" and apps:
            group.insert(0, APPS_CARD)
        if group:
            out += [f'<h2 id="{anchor(c)}">{esc(c)}</h2>', '<div class="grid">', *group, '</div>']
    return index_html[:m.start(2)] + "\n".join(out) + "\n" + index_html[m.end(2):]


def included_card(a):
    slug = a.get("page", "yggdrasil")
    d, shot = ROOT / "projects" / slug / "img", esc(a["shot"])
    w, h = webp_size(d / f'{a["shot"]}-thumb.webp')
    fw, _ = webp_size(d / f'{a["shot"]}.webp')
    src = f'/projects/{slug}/img/{shot}'
    return (f'<a class="card app" href="/projects/{slug}/#{esc(a["at"])}"><span class="frame">'
            f'<img src="{src}-thumb.webp" srcset="{src}-thumb.webp {w}w, {src}.webp {fw}w" '
            f'sizes="(max-width:40rem) 90vw, 19rem" width="{w}" height="{h}" loading="lazy" '
            f'decoding="async" alt="{esc(a.get("alt", a["name"]))}"></span>'
            f'<h3>{esc(a["name"])}</h3><p>{esc(a["line"])}</p></a>')


def plain_card(a):
    """An app in Agora without a page of its own: a box, not a link, with its icon or its picture."""
    src = f"/applications/img/{app_image(a)}"
    tag = f'<span class="tag">{esc(a["tag"])}</span>' if a.get("tag") else ""
    body = f'<h3>{esc(a["name"])}{tag}</h3><p>{esc(a["line"])}</p>'
    if a.get("icon"):
        return f'<div class="card has-ico plain"><img class="ico" src="{src}" width="44" height="44" alt="">{body}</div>'
    w, h = webp_size(ROOT / src[1:])
    return (f'<div class="card app plain"><span class="frame"><img src="{src}" width="{w}" height="{h}" loading="lazy" '
            f'decoding="async" alt="{esc(a["alt"])}"></span>{body}</div>')


def agora_card(a, by_slug):
    if not a.get("slug"):
        return plain_card(a)
    p = by_slug.get(a["slug"])
    if p is None or p.get("soon"):
        sys.exit(f'apps.toml: {a["slug"]} has no project page in projects.toml')
    return card({**p, "line": a["line"], "tag": a.get("tag")})


def applications(apps, projects, head, foot):
    """applications/index.html: the Included list and the Agora list, as tabs when both have entries."""
    by_slug = {p["slug"]: p for p in projects}
    # each list in the order of the landing page's groups
    included = in_order(apps.get("included", []), lambda a: a["name"])
    agora = in_order(apps.get("agora", []), lambda a: a.get("name") or by_slug.get(a["slug"], {}).get("name", a["slug"]))
    lists = [("included", "Included", apps.get("included_text", ""), [included_card(a) for a in included]),
             ("agora", "Agora (App Store)", apps.get("agora_text", ""), [agora_card(a, by_slug) for a in agora])]
    lists = [l for l in lists if l[3]]
    tabs = len(lists) > 1
    out = top("applications", "Applications", apps["line"], head, extras("applications"))
    out.append('<section class="phead"><div><h1>Applications</h1></div></section>')
    out.append('<div class="apps">')
    if tabs:
        # The tabs are radio buttons with labels, so they work without a script. None is checked at first: the first
        # list shows until another tab is picked, and /applications/#<id> opens that list (the empty <i> it targets
        # comes before the radios so plain sibling selectors can read it, and the page scrolls to the tab bar).
        for lid, *_ in lists[1:]:
            out.append(f'<i class="target" id="{lid}"></i>')
        for lid, title, *_ in lists:
            out.append(f'<input class="tabr" type="radio" name="apps-tab" id="tab-{lid}">')
        out.append('<div class="tabbar">' + "".join(
            f'<label for="tab-{lid}">{esc(title)}</label>' for lid, title, *_ in lists) + '</div>')
    for lid, title, text, items in lists:
        sid = f"{lid}-list" if tabs else lid
        out.append(f'<section class="panel panel-{lid}" id="{sid}" aria-labelledby="{lid}-h">')
        vh = ' class="vh"' if tabs else ""
        out.append(f'<h2 id="{lid}-h"{vh}>{esc(title)}</h2>')
        if text:
            out.append(f'<p class="intro">{esc(text)}</p>')
        out += [f'<div class="grid{" apps-grid" if lid == "included" else ""}">', *items, '</div>', '</section>']
    out.append('</div>')
    out.append('<p class="back"><a href="/#applications">Back to all projects</a></p>')
    out += ['</main>', foot, '</body>', '</html>', '']
    return "\n".join(out)


CARD = re.compile(r'<a class="card[^"]*" href="[^"]*">(?:<img class="ico"[^>]*>)?(<h3>([^<]*)(?:<span[^<]*</span>)?</h3>.*?)</a>')


def cards(index_html, projects):
    by_name = {p["name"]: p for p in projects}
    seen = set()

    def swap(m):
        p = by_name.get(m.group(2))
        if p is None:
            return m.group(0)
        seen.add(p["name"])
        href = f'/projects/{p["slug"]}/'
        if p.get("icon"):
            ico = f'<img class="ico" src="/projects/{p["slug"]}/img/{icon_name(p)}" width="44" height="44" alt="">'
            return f'<a class="card has-ico" href="{href}">{ico}{m.group(1)}</a>'
        return f'<a class="card" href="{href}">{m.group(1)}</a>'

    new = CARD.sub(swap, index_html)
    missing = set(by_name) - seen
    if missing:
        sys.exit(f"no card on the landing page for: {', '.join(sorted(missing))}")
    return new


def extras(slug):
    """What a page brings along in its own folder, for its <head>."""
    out = []
    if (ROOT / slug / f"{slug}.css").exists():
        out.append(f'<link rel="stylesheet" href="{asset(f"{slug}/{slug}.css")}">')
    # (the page's own script comes last: it may use the others)
    for js in sorted((ROOT / slug).glob("*.js"), key=lambda p: (p.stem == slug, p.name)):
        out.append(f'<script src="{asset(f"{slug}/{js.name}")}" defer></script>')
    return out


def plain_pages(head, foot):
    """Writes <slug>/index.html for each tools/pages/<slug>.html (its first line the title, its second the description
    for search engines, not shown on the page, the rest the body's HTML, under the page's heading) and returns the slugs."""
    slugs = []
    for f in sorted(PAGES.glob("*.html")):
        slug = f.stem
        if not re.fullmatch(r"[a-z0-9-]+", slug):
            sys.exit(f"{f.name}: page names are lowercase letters, digits and dashes")
        title, line, body = f.read_text().split("\n", 2)
        out = top(slug, title, line, head, extras(slug))
        out.append(f'<section class="phead"><div><h1>{esc(title)}</h1></div></section>')
        out += [body.strip(), '</main>', foot, '</body>', '</html>', '']
        (ROOT / slug).mkdir(exist_ok=True)
        (ROOT / slug / "index.html").write_text("\n".join(out))
        slugs.append(slug)
    return slugs


def lastmod(path):
    """The day a page last changed: its last commit, or today when it has changes not committed yet (or none at all)."""
    git = ["git", "-C", str(ROOT)]
    rel = str(path.relative_to(ROOT))
    pending = subprocess.run(git + ["status", "--porcelain", "--", rel], capture_output=True, text=True).stdout.strip()
    day = "" if pending else subprocess.run(git + ["log", "-1", "--format=%cs", "--", rel], capture_output=True,
                                           text=True).stdout.strip()
    return day or date.today().isoformat()


def sitemap(dirs):
    """sitemap.xml: the page in each of `dirs` (paths from the site's root, "" for the landing page) by its address."""
    host = "https://" + (ROOT / "CNAME").read_text().strip()
    out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for d in dirs:
        loc = f"{host}/{d}/" if d else f"{host}/"
        out.append(f"  <url><loc>{esc(loc)}</loc><lastmod>{lastmod(ROOT / d / 'index.html')}</lastmod></url>")
    out.append("</urlset>")
    return "\n".join(out) + "\n"


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--src", help="folder with a checkout of each repository (needed for images not built yet)")
    ap.add_argument("--force", action="store_true", help="convert every image again")
    a = ap.parse_args()
    projects = tomllib.loads(DATA.read_text()).get("project", [])
    apps = tomllib.loads(APPS.read_text()) if APPS.exists() else None
    slugs = [p["slug"] for p in projects]
    if len(set(slugs)) != len(slugs):
        sys.exit("a slug is used twice")
    index = (ROOT / "index.html").read_text()
    head, foot = shell(index), footer(projects, apps)
    index = re.sub(r"<footer>.*?</footer>", lambda _: foot, index, count=1, flags=re.S)
    for p in projects:
        if not re.fullmatch(r"[a-z0-9-]+", p["slug"]):
            sys.exit(f"{p['slug']}: slugs are lowercase letters, digits and dashes")
        if p.get("soon"):
            # a card only: no page, no screenshots, at most its icon
            if p.get("section") or p.get("get") or p.get("tag"):
                sys.exit(f"{p['slug']}: a soon project has only a card (no section, get or tag)")
            if not p.get("category"):
                sys.exit(f"{p['slug']}: a soon project needs a category")
            if p.get("icon"):
                build_images(p, a.src, a.force)
            continue
        build_images(p, a.src, a.force)
        (ROOT / "projects" / p["slug"] / "index.html").write_text(page(p, head, foot))
    if any(p.get("category") for p in projects):
        for p in projects:
            if p.get("category") not in CATEGORIES:
                sys.exit(f"{p['slug']}: category must be one of {', '.join(CATEGORIES)}")
        index = grouped(index, projects, apps)
    else:
        index = cards(index, projects)
    (ROOT / "index.html").write_text(versioned(index))
    (ROOT / "404.html").write_text(versioned((ROOT / "404.html").read_text()))
    if apps:
        build_app_images(apps, a.src, a.force)
        (ROOT / "applications" / "index.html").write_text(applications(apps, projects, head, foot))
    pages = [p["slug"] for p in projects if not p.get("soon")]
    soon = [p["slug"] for p in projects if p.get("soon")]
    plain = plain_pages(head, foot)
    (ROOT / "sitemap.xml").write_text(sitemap([""] + [f"projects/{s}" for s in pages] + (["applications"] if apps else [])
                                              + plain))
    print(f"built {len(pages)} project page(s): {', '.join(pages)}" + (f"; cards only: {', '.join(soon)}" if soon else ""))


if __name__ == "__main__":
    main()
