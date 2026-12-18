"""Builds the 1200x630 warm-cream Yummm Donut social preview (og.jpg)."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, sys

W, H = 1200, 630
FONT = "/usr/share/fonts/opentype/urw-base35/NimbusSansNarrow-Bold.otf"
try:
    ImageFont.truetype(FONT, 20)
except OSError:
    FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

CREAM = (255, 249, 240)
INK = (42, 23, 16)
INK2 = (94, 64, 48)
BERRY = (166, 29, 68)
BERRY2 = (124, 18, 48)
GOLD = (228, 176, 79)
GOLD_DEEP = (138, 90, 16)
GOLD_RING = (224, 166, 63)
GOLD_LIGHT = (255, 239, 194)


def soft_blob(img, box, color, alpha, blur):
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.ellipse(box, fill=color + (alpha,))
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    img.alpha_composite(layer)


def draw_logo(size, ss=4):
    S = size * ss
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    scale = S / 64.0

    def P(x, y):
        return (x * scale, y * scale)

    def circle(cx, cy, r, fill=None, outline=None, w=0):
        x, y = P(cx, cy)
        rr = r * scale
        d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=fill, outline=outline,
                  width=max(1, int(round(w * scale))))

    circle(32, 32, 27.6, fill=(255, 255, 255, 255), outline=(241, 223, 200, 255), w=1)
    x, y = P(32, 32)
    r22, sw = 22 * scale, 5.6 * scale
    ro, ri = r22 + sw / 2, r22 - sw / 2
    d.ellipse([x - ro, y - ro, x + ro, y + ro], fill=GOLD_RING + (255,))
    d.ellipse([x - ri, y - ri, x + ri, y + ri], fill=(217, 58, 112, 255))
    for i in range(60):
        ang = math.radians(190 + i * 1.4)
        hx, hy = P(32 + 17.2 * math.cos(ang), 32 + 17.2 * math.sin(ang))
        rr = 0.45 * scale
        d.ellipse([hx - rr, hy - rr, hx + rr, hy + rr], fill=(255, 255, 255, 45))
    for i in range(8):
        ang = math.radians(i * 45)
        sx, sy = P(32 + 13.4 * math.sin(ang), 32 - 13.4 * math.cos(ang))
        col = (255, 248, 238, 255) if i % 2 == 0 else (252, 227, 176, 255)
        rr = 1.15 * scale
        d.ellipse([sx - rr, sy - rr, sx + rr, sy + rr], fill=col)
    circle(32, 32, 9.6, fill=(36, 18, 12, 255))
    circle(32, 32, 9.6, outline=(246, 206, 134, 110), w=1.2)

    def line(p1, p2, col, w):
        a, b = P(*p1), P(*p2)
        ww = max(1, int(round(w * scale)))
        d.line([a, b], fill=col, width=ww)
        rr = ww / 2
        for p in (a, b):
            d.ellipse([p[0] - rr, p[1] - rr, p[0] + rr, p[1] + rr], fill=col)

    for a, b in [((27.6, 28.0), (32.4, 33.9)), ((37.4, 28.0), (32.4, 33.9)), ((32.4, 33.9), (32.4, 39.0))]:
        line(a, b, GOLD_DEEP + (255,), 4)
    for a, b in [((27.2, 27.2), (32, 33.2)), ((36.8, 27.2), (32, 33.2)), ((32, 33.2), (32, 38.2))]:
        line(a, b, (255, 248, 238, 255), 4)
    return img.resize((size, size), Image.LANCZOS)


img = Image.new("RGBA", (W, H), CREAM + (255,))
soft_blob(img, (720, -260, 1460, 360), (255, 224, 236), 150, 90)
soft_blob(img, (-260, 380, 420, 900), (255, 232, 190), 140, 95)

logo = draw_logo(216)
img.alpha_composite(logo, (70, 108))

d = ImageDraw.Draw(img)
f_big = ImageFont.truetype(FONT, 118)
f_tag = ImageFont.truetype(FONT, 48)
f_small = ImageFont.truetype(FONT, 34)

x0, y0 = 312, 128
y_w = f_big.getlength("Y")
d.text((x0, y0), "Y", font=f_big, fill=GOLD_DEEP)
d.text((x0 + y_w - 6, y0), "ummm", font=f_big, fill=INK)
rest = d.textlength("ummm", font=f_big)
dx2 = x0 + y_w - 6 + rest + 16
d.text((dx2, y0), "Donut", font=f_big, fill=BERRY)
rule_y = 300
rule_x0 = 316
d.rounded_rectangle([rule_x0, rule_y, 1136, rule_y + 4], radius=2, fill=GOLD)
d.rounded_rectangle([rule_x0, rule_y + 16, 1136, rule_y + 19], radius=2, fill=(201, 146, 47))
d.text((rule_x0, 352), "Donuts & coffee in Gastonia, NC", font=f_tag, fill=INK)
d.text((rule_x0, 458), "4.9 from 468 Google reviews", font=f_small, fill=INK2)

out = sys.argv[1] if len(sys.argv) > 1 else "og.jpg"
img.convert("RGB").save(out, quality=84, optimize=True, progressive=True)
print("wrote", out)
