"""Draws the character-map image of each font (client/public/font-previews).
Every line is scaled to its real ink size, so nothing is cut off.

    pip install pillow fonttools      # Pillow must have Raqm for Arabic shaping
    npx tsx scripts/font-preview-list.ts http://localhost:5000 > previews.json
    python3 scripts/font-previews.py previews.json [slug ...]
"""

import json
import pathlib
import re
import sys
import unicodedata
from concurrent.futures import ProcessPoolExecutor

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ROOT / "client/public/fonts"
OUT = ROOT / "client/public/font-previews"
UI_FONT = FONTS / "فوتوشوب/Tajawal-Bold.ttf"
WIDTH, HEIGHT, MARGIN = 1400, 760, 70
PAPER, INK, SOFT = "#fafafc", "#0f172a", "#64748b"
# The second sentence is for files with a broken glyph in the first.
SAMPLES = ["الخط العربي جمال وإبداع", "تصميم عربي جميل"]
LETTERS = ["ا ب ت ث ج ح خ د ذ ر ز س ش ص", "ض ط ظ ع غ ف ق ك ل م ن ه و ي"]
VARIANTS = "أ إ آ ء ؤ ئ ة ى"
EASTERN, WESTERN = "٠١٢٣٤٥٦٧٨٩", "0123456789"

# Isolated presentation form of each letter, for old fonts that lack the letter itself.
ISOLATED = {}
for code in range(0xFE70, 0xFEFD):
    parts = unicodedata.decomposition(chr(code)).split()
    if len(parts) == 2 and parts[0] == "<isolated>":
        ISOLATED[chr(int(parts[1], 16))] = chr(code)


def ink(font, text, **options):
    probe = Image.new("L", (6000, 1600), 0)
    ImageDraw.Draw(probe).text((3000, 800), text, font=font, fill=255, anchor="ms", **options)
    return probe, probe.getbbox()


def draw_line(canvas, path, text, box, color, direction="rtl"):
    """Fits the ink of `text` inside box = (left, top, right, bottom), centred."""
    left, top, right, bottom = box
    size = 120
    options = {"direction": direction}
    if direction == "rtl":
        options["language"] = "ar"
    _, bounds = ink(ImageFont.truetype(str(path), size, layout_engine=ImageFont.Layout.RAQM), text, **options)
    if not bounds:
        return False
    scale = min((right - left) / (bounds[2] - bounds[0]), (bottom - top) / (bounds[3] - bounds[1]))
    size = max(8, int(size * scale * 0.98))
    mask, bounds = ink(ImageFont.truetype(str(path), size, layout_engine=ImageFont.Layout.RAQM), text, **options)
    if not bounds:
        return False
    mask = mask.crop(bounds)
    if mask.width > right - left or mask.height > bottom - top:
        mask.thumbnail((right - left, bottom - top), Image.LANCZOS)
    canvas.paste(Image.new("RGB", mask.size, color), ((left + right - mask.width) // 2, (top + bottom - mask.height) // 2), mask)
    return True


def draw_cells(canvas, path, characters, box, color):
    """Letters in equal columns, right to left, on one shared scale and baseline."""
    left, top, right, bottom = box
    options = {"direction": "rtl", "language": "ar"}

    def measure(size):
        font = ImageFont.truetype(str(path), size, layout_engine=ImageFont.Layout.RAQM)
        return [(mask, bounds) for mask, bounds in (ink(font, char, **options) for char in characters) if bounds]

    items = measure(100)
    if not items:
        return
    total = sum(b[2] - b[0] for _, b in items)
    rise = max(b[3] for _, b in items) - min(b[1] for _, b in items)
    gap = 22 * (len(items) - 1)
    scale = min((right - left - gap) / total, (bottom - top) / rise, 1.6)
    items = measure(max(8, int(100 * scale * 0.98)))
    if not items:
        return
    total = sum(b[2] - b[0] for _, b in items)
    highest, lowest = min(b[1] for _, b in items), max(b[3] for _, b in items)
    space = min(44, (right - left - total) / max(1, len(items) - 1))
    x = (left + right + total + space * (len(items) - 1)) / 2
    y = (top + bottom - (lowest - highest)) // 2
    for mask, b in items:
        x -= b[2] - b[0]
        part = mask.crop(b)
        canvas.paste(Image.new("RGB", part.size, color), (int(x), y + b[1] - highest), part)
        x -= space


def supported(cmap, characters):
    result = []
    for char in characters:
        if ord(char) in cmap:
            result.append(char)
        elif char in ISOLATED and ord(ISOLATED[char]) in cmap:
            result.append(ISOLATED[char])
    return result


def draw(entry):
    try:
        path = FONTS / entry["file"]
        cmap = TTFont(path, lazy=True, fontNumber=0).getBestCmap() or {}
        canvas = Image.new("RGB", (WIDTH, HEIGHT), PAPER)
        pen = ImageDraw.Draw(canvas)
        name, arabic = entry["name"], entry["nameArabic"]
        ui = ImageFont.truetype(str(UI_FONT), 30, layout_engine=ImageFont.Layout.RAQM)
        has_arabic_name = bool(re.search(r"[\u0600-\u06FF]", arabic)) and arabic != name
        pen.text((WIDTH - MARGIN, 58), f"خط {arabic}" if has_arabic_name else "خريطة حروف الخط", font=ui, fill=INK, anchor="rs", direction="rtl", language="ar")
        latin = ui
        while latin.getlength(name) > 640:
            latin = ImageFont.truetype(str(UI_FONT), latin.size - 2, layout_engine=ImageFont.Layout.RAQM)
        pen.text((MARGIN, 58), name, font=latin, fill=SOFT, anchor="ls")
        pen.line((MARGIN, 82, WIDTH - MARGIN, 82), fill="#e2e8f0", width=2)

        box = lambda top, height: (MARGIN, top, WIDTH - MARGIN, top + height)
        for sample in SAMPLES:
            try:
                draw_line(canvas, path, sample, (MARGIN + 60, 112, WIDTH - MARGIN - 60, 262), INK)
                break
            except OSError:
                continue
        for row, top in zip(LETTERS, (300, 418)):
            draw_cells(canvas, path, supported(cmap, row.split()), box(top, 96), INK)
        draw_cells(canvas, path, supported(cmap, VARIANTS.split()), box(536, 70), INK)
        digits = [d for d in (EASTERN, WESTERN) if all(ord(c) in cmap for c in d)]
        for index, text in enumerate(digits):
            half = (WIDTH - 2 * MARGIN) // 2
            left = MARGIN if len(digits) == 1 else MARGIN + (half + 40 if index == 0 else 0)
            right = WIDTH - MARGIN if len(digits) == 1 else left + half - 40
            draw_line(canvas, path, " ".join(text), (left, 634, right, 678), INK, "ltr")
        pen.text((WIDTH // 2, 728), "xfontat.com", font=ImageFont.truetype(str(UI_FONT), 24), fill=SOFT, anchor="ms")
        canvas.save(OUT / f"{entry['slug']}.webp", quality=82, method=6)
        return None
    except Exception as error:  # keep the old image and report the font
        return f"{entry['file']}: {error}"


def main():
    entries = json.loads(pathlib.Path(sys.argv[1]).read_text("utf8"))
    if sys.argv[2:]:
        entries = [entry for entry in entries if entry["slug"] in sys.argv[2:]]
    with ProcessPoolExecutor() as pool:
        problems = [problem for problem in pool.map(draw, entries, chunksize=8) if problem]
    print(len(entries) - len(problems), "drawn")
    print("\n".join(problems))


if __name__ == "__main__":
    main()
