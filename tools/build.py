#!/usr/bin/env python3
"""Build the project pages of artifextech.sh from tools/projects.toml.

For every project in the data file this writes projects/<slug>/index.html, converts its screenshots and icon into
projects/<slug>/img/ (only those not there yet, unless --force), and points that project's card on the landing page at
the new page with its icon. Projects that are not in the data file are left alone, cards included, so entries can be
added one at a time.

    python3 tools/build.py --src ~/src        # ~/src holds a checkout of each repository, named as in the data file
    python3 tools/build.py                    # no conversion needed: pages and cards only

Standard library only. Images go through cwebp, magick, vips or ffmpeg, whichever is found first. A shot with a crop
(one window cut out of a desktop picture, its rounded corners made transparent) needs magick, vips or ffmpeg; after
changing a crop, run with --force so the pictures are made again.
"""

import argparse
import html
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "tools" / "projects.toml"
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
        run(["vips", "thumbnail", src, f"{out}[Q={quality},strip]", str(w), "--size", "down"])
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
    """The landing page's header and footer, with its in-page links made absolute."""
    head = re.search(r"<header>.*?</header>", index_html, re.S).group(0)
    foot = re.search(r"<footer>.*?</footer>", index_html, re.S).group(0)
    head = head.replace('href="#', 'href="/#')
    return head, foot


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
        slides.append(
            f'<figure class="slide{" win" if s.get("crop") else ""}" id="{sid}-{i}">'
            f'<div class="frame"><img src="img/{name}.webp" width="{fw}" height="{fh}" loading="lazy" decoding="async" alt="{alt}"></div>'
            f'<figcaption><span>{cap}</span><span class="nav"><span class="count">{i} of {n}</span>'
            f'<a href="img/{name}.webp">Full size</a></span></figcaption></figure>')
        thumbs.append(
            f'<li><a href="#{sid}-{i}"><img src="img/{name}-thumb.webp" width="{tw}" height="{th}" loading="lazy" '
            f'decoding="async" alt="{i}: {cap}"></a></li>')
    title = esc(sec["title"])
    return (f'<section class="shots" id="{sid}" aria-labelledby="{sid}-h">\n'
            f'<h2 id="{sid}-h">{title}</h2>\n'
            f'<div class="strip" tabindex="0" role="region" aria-label="{title}: {n} screenshots, scroll sideways">\n'
            + "\n".join(slides) + "\n</div>\n"
            f'<ol class="thumbs" aria-label="{title}: jump to a screenshot">\n' + "\n".join(thumbs) + "\n</ol>\n"
            "</section>")


def page(p, head, foot):
    name = esc(p["name"])
    sections = p.get("section", [])
    out = ['<!DOCTYPE html>', '<html lang="en">', '<head>', '<meta charset="utf-8">',
           '<meta name="viewport" content="width=device-width,initial-scale=1">',
           f'<title>{name} · Artifex Technologies</title>',
           f'<meta name="description" content="{esc(p["line"])}">',
           '<meta name="theme-color" content="#000000">',
           '<link rel="preload" href="/fonts/AtkinsonHyperlegible-Regular.woff2" as="font" type="font/woff2" crossorigin>',
           '<link rel="stylesheet" href="/style.css">',
           '<link rel="icon" type="image/png" href="/img/favicon.png">',
           '<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">',
           '</head>', '<body>', head, '<main class="wrap project">', '<section class="phead">']
    if p.get("icon"):
        out.append(f'<img class="pico" src="img/{icon_name(p)}" width="96" height="96" alt="{name} icon">')
    out.append(f'<div><h1>{name}</h1><p class="lead">{esc(p["line"])}</p></div>')
    out.append('</section>')
    out.append(f'<p class="about">{esc(p["text"])}</p>')
    btns = [f'<a class="btn main" href="{GITHUB}{esc(p["repo"])}">View on GitHub</a>']
    if p.get("get"):
        btns.append(f'<a class="btn" href="{esc(p["get"]["href"])}">{esc(p["get"]["label"])}</a>')
    out.append('<div class="btns">' + "".join(btns) + '</div>')
    if len(sections) > 1:
        links = "".join(f'<li><a href="#{s["id"]}">{esc(s["title"])}</a></li>' for s in sections)
        out.append(f'<nav class="toc" aria-label="Screenshot sections"><h2>Screenshots</h2><ul>{links}</ul></nav>')
    for s in sections:
        out.append(viewer(p, s))
    out.append('<p class="back"><a href="/#projects">Back to all projects</a></p>')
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


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--src", help="folder with a checkout of each repository (needed for images not built yet)")
    ap.add_argument("--force", action="store_true", help="convert every image again")
    a = ap.parse_args()
    projects = tomllib.loads(DATA.read_text()).get("project", [])
    slugs = [p["slug"] for p in projects]
    if len(set(slugs)) != len(slugs):
        sys.exit("a slug is used twice")
    index = (ROOT / "index.html").read_text()
    head, foot = shell(index)
    for p in projects:
        if not re.fullmatch(r"[a-z0-9-]+", p["slug"]):
            sys.exit(f"{p['slug']}: slugs are lowercase letters, digits and dashes")
        build_images(p, a.src, a.force)
        (ROOT / "projects" / p["slug"] / "index.html").write_text(page(p, head, foot))
    (ROOT / "index.html").write_text(cards(index, projects))
    print(f"built {len(projects)} project page(s): {', '.join(slugs)}")


if __name__ == "__main__":
    main()
