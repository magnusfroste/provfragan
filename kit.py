#!/usr/bin/env python3
"""Ritar appikon, favicon, og-bild, manifest, sitemap och robots för Provfrågan.
Inga tredjepartsbilder – bara former i kod."""
import pathlib

from PIL import Image, ImageDraw, ImageFont

P = pathlib.Path(__file__).parent / "public"
P.mkdir(exist_ok=True)
ACCENT = (47, 93, 158, 255)
ACCENT_MORK = (31, 67, 115, 255)
PAPPER = (250, 247, 242, 255)
BLACK = (20, 24, 31, 255)
VIT = (255, 255, 255, 255)


def pratbubbla(d, N, fg, bakgrund=None):
    """Rundad ruta med en svans och ett frågetecken. Få former, klar vid 48 px."""
    x0, y0, x1, y1 = N * 0.16, N * 0.15, N * 0.84, N * 0.66
    r = N * 0.13
    d.rounded_rectangle([x0, y0, x1, y1], radius=r, fill=bakgrund or fg)
    d.polygon([(N * 0.34, y1 - 2), (N * 0.52, y1 - 2), (N * 0.33, N * 0.84)], fill=bakgrund or fg)
    # frågetecken: båge + kort stam + punkt
    w = max(3, round(N * 0.075))
    cx, cy = N * 0.50, N * 0.38
    rr = N * 0.115
    d.arc([cx - rr, cy - rr, cx + rr, cy + rr], start=160, end=20, fill=fg, width=w)
    d.line([(cx + rr * 0.97, cy - rr * 0.1), (cx, cy + rr * 0.55)], fill=fg, width=w)
    d.ellipse([cx - w * 0.62, cy + rr * 0.95 - w * 0.62, cx + w * 0.62, cy + rr * 0.95 + w * 0.62], fill=fg)


def ikon(N):
    ss = 4
    im = Image.new("RGBA", (N * ss, N * ss), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, N * ss - 1, N * ss - 1], radius=N * ss * 0.23, fill=ACCENT)
    pratbubbla(d, N * ss, VIT)
    return im.resize((N, N), Image.LANCZOS)


def favicon():
    N = 512
    im = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, N - 1, N - 1], radius=N * 0.23, fill=ACCENT)
    pratbubbla(d, N, VIT)
    im.save(P / "favicon.png")
    (P / "favicon.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
        '<rect width="100" height="100" rx="23" fill="#2f5d9e"/>'
        '<rect x="16" y="15" width="68" height="51" rx="13" fill="#fff"/>'
        '<path d="M34 64h18L33 84z" fill="#fff"/>'
        '<path d="M39 33a11 11 0 0 1 22 0c0 7-11 8-11 14" fill="none" stroke="#2f5d9e" '
        'stroke-width="7.5" stroke-linecap="round"/>'
        '<circle cx="50" cy="60" r="4.5" fill="#2f5d9e"/></svg>', encoding="utf-8")


def og():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), PAPPER)
    d = ImageDraw.Draw(im)
    try:
        fet = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 92)
        tunn = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 40)
    except OSError:
        fet = tunn = ImageFont.load_default()
    d.rounded_rectangle([70, 88, 290, 308], radius=52, fill=ACCENT)
    pratbubbla(d, 220, VIT)
    d.text((330, 108), "Provfrågan", font=fet, fill=BLACK)
    d.text((332, 220), "Tio frågor i SO – geografi, historia,", font=tunn, fill=(74, 82, 96))
    d.text((332, 272), "samhällskunskap. Åk 7–9.", font=tunn, fill=(74, 82, 96))
    im.save(P / "og.png")


def main():
    for n in (192, 512):
        ikon(n).save(P / f"icon-{n}.png")
    ikon(180).save(P / "apple-touch-icon.png")
    ikon(512).resize((512, 512), Image.LANCZOS).save(P / "icon-maskable-512.png")
    favicon()
    og()
    (P / "site.webmanifest").write_text(
        '{\n  "name": "Provfrågan – SO åk 7–9",\n  "short_name": "Provfrågan",\n'
        '  "description": "Tio frågor i geografi, historia eller samhällskunskap för åk 7–9.",\n'
        '  "lang": "sv",\n  "start_url": "/",\n  "display": "standalone",\n'
        '  "background_color": "#faf7f2",\n  "theme_color": "#2f5d9e",\n'
        '  "icons": [\n    {"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},\n'
        '    {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},\n'
        '    {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}\n'
        '  ]\n}\n', encoding="utf-8")
    (P / "robots.txt").write_text("User-agent: *\nAllow: /\n", encoding="utf-8")
    (P / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        '  <url><loc>https://provfragan.shipholm.dev/</loc></url>\n</urlset>\n', encoding="utf-8")
    print("ikoner, favicon, og, manifest, robots och sitemap skrivna")


if __name__ == "__main__":
    main()