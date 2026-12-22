"""Builds public/og-image.png (1200x630) and public/apple-touch-icon.png from the hero assets.
Run from the website folder: python tools/make_social_images.py"""
import json, re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUB = ROOT / 'public'
BG, LINE, TEXT, MUTED, MINT, AMBER = '#080b10', '#252d38', '#f2f5f8', '#9ba8b8', (93, 228, 199), (232, 176, 75)
FONTS = Path('C:/Windows/Fonts')

def font(name, size):
    try: return ImageFont.truetype(str(FONTS / name), size)
    except OSError: return ImageFont.load_default(size)

def motif_points(scale, ox, oy):
    d = json.loads((ROOT / 'src/content/project/heroScene.json').read_text())['motif_path']
    nums = [float(v) for v in re.findall(r'-?\d+\.?\d*', d)]
    return [(ox + nums[i] * scale, oy + nums[i + 1] * scale) for i in range(0, len(nums), 2)]

# --- Open Graph image ---
W, H = 1200, 630
im = Image.new('RGB', (W, H), BG)
dr = ImageDraw.Draw(im)
for x in range(0, W, 56): dr.line([(x, 0), (x, H)], fill='#0f141b')
for y in range(0, H, 56): dr.line([(0, y), (W, y)], fill='#0f141b')
# scene on the right: t1 | t2 + annotation, split at the middle
S = 470
before = Image.open(PUB / 'media/hero/before.webp').convert('RGB').resize((S, S), Image.LANCZOS)
after = Image.open(PUB / 'media/hero/after.webp').convert('RGB').resize((S, S), Image.LANCZOS)
for name in ('region.png', 'boundary.png'):
    layer = Image.open(PUB / 'media/hero' / name).convert('RGBA').resize((S, S), Image.LANCZOS)
    after.paste(layer, (0, 0), layer)
x0, y0 = W - S - 70, (H - S) // 2
im.paste(after, (x0, y0))
im.paste(before.crop((0, 0, S // 2, S)), (x0, y0))
dr.line([(x0 + S // 2, y0), (x0 + S // 2, y0 + S)], fill=TEXT, width=3)
dr.rectangle([x0 - 1, y0 - 1, x0 + S, y0 + S], outline='#34404f')
# text on the left
dr.text((70, 78), 'EE406  University of Peradeniya', font=font('segoeui.ttf', 24), fill=MUTED)
y = 150
for line in ['Teaching change', 'detectors where', 'change stops.']:
    dr.text((68, y), line, font=font('seguisb.ttf', 62), fill=TEXT); y += 74
dr.line([(70, 405), (70, 500)], fill=AMBER, width=3)
yy = 410
for line in ['Representation-Level Structural', 'Supervision for Remote Sensing', 'Change Detection']:
    dr.text((88, yy), line, font=font('segoeui.ttf', 26), fill=TEXT); yy += 32
im.save(PUB / 'og-image.png', optimize=True)

# --- apple-touch-icon (180x180) ---
I = Image.new('RGB', (180, 180), BG)
di = ImageDraw.Draw(I)
di.rounded_rectangle([8, 8, 171, 171], 14, outline='#34404f', width=4)
pts = motif_points(1.4, 20, 66)
di.polygon(pts, fill=MINT, outline=AMBER)
di.line(pts + [pts[0]], fill=AMBER, width=4, joint='curve')
I.save(PUB / 'apple-touch-icon.png', optimize=True)
print('wrote og-image.png and apple-touch-icon.png')
