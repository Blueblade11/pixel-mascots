"""The colours of a film's GIF: python3 palette.py film.mp4 palette.png [colours]
ffmpeg's own choice goes by how much there is of a colour, so Bruno's small yellow bird turned brown, and the many almost equal
greys flickered and made the file twice as large. Here a rare colour counts too."""
import subprocess
import sys

import numpy as np
from PIL import Image

film, out, many = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 144
raw = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", film, "-vf", "fps=3,scale=iw/2:ih/2:flags=neighbor", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
    capture_output=True, check=True,
).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, 3).astype(int)
seen, count = np.unique(a[:, 0] << 16 | a[:, 1] << 8 | a[:, 2], return_counts=True)
seen, count = seen[count >= 40], count[count >= 40]
points = np.stack([seen >> 16, seen >> 8 & 255, seen & 255], 1).astype(float)
weight = count**0.45
many = min(many, len(points))
# start with colours far from each other, then move each to the middle of what is closest to it
chosen = [points[count.argmax()]]
far = ((points - chosen[0]) ** 2).sum(1)
for _ in range(many - 1):
    chosen.append(points[(far * weight).argmax()])
    far = np.minimum(far, ((points - chosen[-1]) ** 2).sum(1))
chosen = np.array(chosen)
for _ in range(25):
    nearest = ((points[:, None] - chosen[None]) ** 2).sum(2).argmin(1)
    for j in range(many):
        m = nearest == j
        if m.any():
            chosen[j] = (points[m] * weight[m, None]).sum(0) / weight[m].sum()
picture = np.zeros((256, 3), np.uint8)
picture[:] = np.round(chosen[0])
picture[:many] = np.round(chosen)
Image.fromarray(picture.reshape(16, 16, 3)).save(out)
