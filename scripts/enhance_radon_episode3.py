"""One-time non-generative enhancement of the 16 existing Radon Episode 3 JPEGs.
Does not invent detail, replace faces, or alter story text.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter

root = Path("apps/web/public")
paths = [root / "radon-ep3-cover.jpg"] + [
    root / f"radon-ep3-scene-{i:02d}.jpg" for i in range(1, 16)
]
for path in paths:
    if not path.is_file():
        raise SystemExit(f"Required panel missing: {path}")
    im = Image.open(path).convert("RGB")
    factor = 2 if "cover" in path.name else 4
    # Preserve scene composition exactly; no generative changes.
    im = im.resize((im.width * factor, im.height * factor), Image.Resampling.LANCZOS)
    im = ImageEnhance.Contrast(im).enhance(1.05 if factor == 2 else 1.08)
    if factor == 4:
        im = ImageEnhance.Color(im).enhance(1.025)
    im = im.filter(ImageFilter.UnsharpMask(
        radius=1.25 if factor == 2 else 1.35,
        percent=95 if factor == 2 else 115,
        threshold=3
    ))
    im.save(path, quality=95, subsampling=0, optimize=True)
    print(f"{path.name}: {im.width} x {im.height}")
