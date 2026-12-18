"""Builds the PNG favicons and the apple-touch-icon from the donut-Y mark in logo.svg."""
from PIL import Image, ImageDraw
import math


def draw_logo(size, bg=None, pad_ratio=0.0, ss=8):
    S = int(size * ss)
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if bg:
        d.rectangle([0, 0, S, S], fill=bg)
    scale = (S * (1 - 2 * pad_ratio)) / 64.0
    ox = oy = S * pad_ratio

    def P(x, y):
        return (ox + x * scale, oy + y * scale)

    def circle(cx, cy, r, fill=None, outline=None, w=0):
        x, y = P(cx, cy)
        rr = r * scale
        d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=fill, outline=outline,
                  width=max(1, int(round(w * scale))))

    circle(32, 32, 27.6, fill=(255, 255, 255, 255), outline=(241, 223, 200, 255), w=1)
    x, y = P(32, 32)
    r22, sw = 22 * scale, 5.6 * scale
    ro, ri = r22 + sw / 2, r22 - sw / 2
    d.ellipse([x - ro, y - ro, x + ro, y + ro], fill=(224, 166, 63, 255))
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
        line(a, b, (138, 90, 16, 255), 4)
    for a, b in [((27.2, 27.2), (32, 33.2)), ((36.8, 27.2), (32, 33.2)), ((32, 33.2), (32, 38.2))]:
        line(a, b, (255, 248, 238, 255), 4)
    return img.resize((size, size), Image.LANCZOS)


for size, name in [(16, "assets/favicon-16.png"), (32, "assets/favicon-32.png"), (48, "assets/favicon-48.png")]:
    draw_logo(size, ss=16).save(name, optimize=True)
icon = draw_logo(180, bg=(255, 249, 240, 255), pad_ratio=0.055, ss=8).convert("RGB")
icon.save("assets/apple-touch-icon.png", optimize=True)
print("wrote favicons and apple-touch-icon")
