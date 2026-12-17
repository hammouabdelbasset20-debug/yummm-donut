"""Builds the 1200x630 black-theme Yummm Donut social preview (og.jpg)."""
from PIL import Image, ImageDraw, ImageFont
import math, sys

W, H = 1200, 630
FONT = "/usr/share/fonts/opentype/urw-base35/NimbusSansNarrow-Bold.otf"
try:
    ImageFont.truetype(FONT, 20)
except OSError:
    FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

img = Image.new("RGB", (W, H), (5, 5, 5))
d = ImageDraw.Draw(img)

# Flat donut logo with cream Y
S = 840
ic = Image.new("RGB", (S, S), (5, 5, 5))
di = ImageDraw.Draw(ic)
c = S / 2
di.ellipse([c - S * .47, c - S * .47, c + S * .47, c + S * .47], fill=(232, 180, 92))
di.ellipse([c - S * .36, c - S * .36, c + S * .36, c + S * .36], fill=(224, 68, 122))
for ang in range(0, 360, 45):
    x = c + S * .30 * math.cos(math.radians(ang))
    y = c + S * .30 * math.sin(math.radians(ang))
    r = S * .022
    di.ellipse([x - r, y - r, x + r, y + r], fill=(248, 240, 226))
di.ellipse([c - S * .21, c - S * .21, c + S * .21, c + S * .21], fill=(5, 5, 5))
lw = int(S * .085)
def ln(p1, p2):
    di.line([p1, p2], fill=(248, 240, 226), width=lw)
    r = lw / 2
    for p in (p1, p2):
        di.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=(248, 240, 226))
top, mid, bot, dx = c - S * .13, c + S * .02, c + S * .17, S * .125
ln((c - dx, top), (c, mid)); ln((c + dx, top), (c, mid)); ln((c, mid), (c, bot))
logo = ic.resize((210, 210), Image.LANCZOS)
img.paste(logo, (70, 120))

f_big = ImageFont.truetype(FONT, 112)
f_tag = ImageFont.truetype(FONT, 46)
f_small = ImageFont.truetype(FONT, 34)
x0, y0 = 305, 160
y_w = f_big.getlength("Y")
d.text((x0, y0), "Y", font=f_big, fill=(246, 206, 134))
d.text((x0 + y_w - 6, y0), "ummm", font=f_big, fill=(248, 240, 226))
rest = d.textlength("ummm", font=f_big)
dx2 = x0 + y_w - 6 + rest + 14
d.text((dx2, y0), "Donut", font=f_big, fill=(244, 169, 192))
d.rectangle([305, 330, 1135, 334], fill=(246, 206, 134))
d.rectangle([305, 346, 1135, 348], fill=(232, 180, 92))
d.text((305, 388), "Donuts & coffee in Gastonia, NC", font=f_tag, fill=(248, 240, 226))
d.text((305, 488), "4.9 from 468 Google reviews", font=f_small, fill=(207, 189, 169))

out = sys.argv[1] if len(sys.argv) > 1 else "og.jpg"
img.save(out, quality=68, optimize=True, progressive=True)
print("wrote", out)
