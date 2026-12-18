#!/usr/bin/env python3
"""Generate the 1200x630 social link preview card (public/og-image.jpg).

Requires Pillow and fonttools with brotli:
    pip install pillow fonttools brotli

Run from anywhere:
    python3 scripts/generate-og-image.py
"""

from pathlib import Path
import tempfile

from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
INTER_VAR = (
    ROOT
    / "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"
)
HEADSHOT = ROOT / "public/assets/optimized/headshot.webp"
OUTPUT = ROOT / "public/og-image.jpg"

W, H = 1200, 630
BG = (21, 19, 18)  # --color-background-body
ACCENT = (244, 108, 56)  # --color-accent
TEXT = (245, 243, 242)  # --color-text-primary
MUTED = (166, 162, 160)  # --color-text-secondary

FONT_DIR = Path(tempfile.mkdtemp(prefix="og-fonts-"))


def font(weight: int, size: int) -> ImageFont.FreeTypeFont:
    path = FONT_DIR / f"Inter-{weight}.ttf"
    if not path.exists():
        instance = instantiateVariableFont(TTFont(INTER_VAR), {"wght": weight})
        instance.flavor = None
        instance.save(path)
    return ImageFont.truetype(str(path), size)


img = Image.new("RGB", (W, H), BG)

# Subtle warm glow behind the portrait
glow = Image.new("RGB", (W, H), BG)
gd = ImageDraw.Draw(glow)
cx, cy, r = 980, 330, 620
for i in range(r, 0, -4):
    t = (1 - i / r) ** 2
    col = tuple(int(BG[j] + (ACCENT[j] - BG[j]) * t * 0.20) for j in range(3))
    gd.ellipse([cx - i, cy - i, cx + i, cy + i], fill=col)
img = glow.filter(ImageFilter.GaussianBlur(40))

# Portrait panel: square headshot cropped to a right-hand panel
photo = Image.open(HEADSHOT).convert("RGB")
pw = int(photo.width * H / photo.height)
photo = photo.resize((pw, H), Image.LANCZOS)
face_x = int(445 / 900 * pw)  # face centre in the source photo
panel_w = 560
left = max(0, min(pw - panel_w, face_x - panel_w // 2))
panel = photo.crop((left, 0, left + panel_w, H))

# Fade the panel's left edge into the dark background
mask = Image.new("L", (panel_w, H), 255)
md = ImageDraw.Draw(mask)
fade = 170
for x in range(fade):
    t = x / fade
    smooth = t * t * (3 - 2 * t)
    md.line([(x, 0), (x, H)], fill=int(255 * smooth))
img.paste(panel, (W - panel_w, 0), mask)

draw = ImageDraw.Draw(img)


def draw_tracked(text: str, fnt, x: int, y: int, fill, tracking: int) -> None:
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + tracking


# Eyebrow
ex, ey = 78, 92
draw.rounded_rectangle([ex, ey + 3, ex + 14, ey + 17], radius=3, fill=ACCENT)
draw_tracked("PORTFOLIO", font(700, 20), ex + 28, ey, ACCENT, 5)

# Name
name_font = font(900, 118)


def draw_name(text: str, y: int) -> None:
    x = 74
    for ch in text:
        draw.text((x, y), ch, font=name_font, fill=TEXT)
        x += draw.textlength(ch, font=name_font) - 3


draw_name("ARIN", 150)
draw_name("KUMAR", 258)

# Role
draw.text((78, 408), "Robotics Software Engineer", font=font(700, 34), fill=ACCENT)

# Divider
draw.rectangle([78, 474, 132, 478], fill=ACCENT)

# Supporting line
draw.text(
    (78, 502),
    "B.Tech IT @ RGIPT  ·  Lucknow, India",
    font=font(500, 23),
    fill=MUTED,
)

img.save(OUTPUT, quality=90, optimize=True, progressive=True)
print(f"Wrote {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size // 1024} KB)")
