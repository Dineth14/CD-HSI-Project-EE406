"""Build the hero imagery and the site motif from one EE405 annotated scene (Semester 6, week 7, scene 5).

Inputs (read-only, from the Semester 6 site): before/after Sentinel-style RGB tiles and the team's manual binary change mask.
Outputs (website/public/media/hero/ and src/content/project/heroScene.json):
  before.webp, after.webp   the two acquisitions, upscaled 2x (Lanczos) for display only; no content is added
  region.png                the annotation as a translucent mint layer
  boundary.png              the annotation's edge pixels (2 display pixels = 1 native pixel), amber
  heroScene.json            exact statistics of the annotation used in the hero caption
  motif path                the outline of the largest annotated change region, simplified, as an SVG path in heroScene.json
Nothing here is a model prediction. Run: python tools/make_hero_assets.py
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

SRC = Path(r'E:/University Files/SEM - 6/FYP/CD-HSI-Project/assets/week7')
SCENE = '00005'
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'media' / 'hero'
OUT.mkdir(parents=True, exist_ok=True)
MINT, AMBER = (93, 228, 199), (232, 176, 75)

before = Image.open(SRC / 'before' / f'{SCENE}.png').convert('RGB')
after = Image.open(SRC / 'after' / f'{SCENE}.png').convert('RGB')
mask = np.array(Image.open(SRC / 'masks' / f'{SCENE}.png').convert('L')) > 127
h, w = mask.shape
S = 2
for name, im in (('before', before), ('after', after)):
    im.resize((w * S, h * S), Image.LANCZOS).save(OUT / f'{name}.webp', quality=86, method=6)

big = np.kron(mask, np.ones((S, S), bool))
region = np.zeros((h * S, w * S, 4), np.uint8)
region[big] = (*MINT, 120)
Image.fromarray(region).save(OUT / 'region.png', optimize=True)
edge_big = big & ~ndi.binary_erosion(big, iterations=S)
bnd = np.zeros_like(region)
bnd[edge_big] = (*AMBER, 255)
Image.fromarray(bnd).save(OUT / 'boundary.png', optimize=True)

# statistics at native resolution (exact counts on the annotation)
edge1 = mask & ~ndi.binary_erosion(mask)                      # changed pixels with a non-changed 4-neighbour
edge2 = mask & ~ndi.binary_erosion(mask, iterations=2)        # within 2 px of a region edge
lab, ncomp = ndi.label(mask)
stats = dict(
    scene='EE405 week 7, scene 5 (team annotation)', width=int(w), height=int(h),
    changed_fraction=round(float(mask.mean()), 4),
    edge_share_1px=round(float(edge1.sum() / mask.sum()), 4),
    edge_share_2px=round(float(edge2.sum() / mask.sum()), 4),
    regions=int(ncomp),
)

# motif: outline of the largest annotated region, traced on the pixel grid and simplified (Douglas-Peucker)
sizes = ndi.sum(mask, lab, range(1, ncomp + 1))
blob = ndi.binary_fill_holes(lab == (int(np.argmax(sizes)) + 1))
import contourpy  # ships with matplotlib
cg = contourpy.contour_generator(z=blob.astype(float))
line = max(cg.lines(0.5), key=len)


def dp(pts, eps):
    if len(pts) < 3:
        return pts
    a, b = pts[0], pts[-1]
    ab = b - a
    n = np.hypot(*ab) or 1.0
    d = np.abs(ab[0] * (pts[:, 1] - a[1]) - ab[1] * (pts[:, 0] - a[0])) / n
    i = int(np.argmax(d))
    if d[i] > eps:
        return np.vstack([dp(pts[:i + 1], eps)[:-1], dp(pts[i:], eps)])
    return np.vstack([a, b])


simp = dp(line, 3.0)
x0, y0 = simp.min(0)
span = (simp.max(0) - simp.min(0)).max()
norm = (simp - [x0, y0]) / span * 100
stats['motif_path'] = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in norm) + ' Z'
stats['motif_points'] = int(len(simp))
stats['motif_viewbox'] = f'0 0 {norm[:, 0].max():.1f} {norm[:, 1].max():.1f}'
(ROOT / 'src' / 'content' / 'project').mkdir(parents=True, exist_ok=True)
(ROOT / 'src' / 'content' / 'project' / 'heroScene.json').write_text(json.dumps(stats, indent=2), encoding='utf-8')
print({k: v for k, v in stats.items() if k != 'motif_path'})
