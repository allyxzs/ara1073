#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real risk-matrix UI: near-black plum background, red
accent #ff5a5a, segment x factor heat cells and the priority queue.
Deterministic: fixed fictional demo values (same as src/demo.ts),
no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (18, 10, 14)
PANEL = (43, 22, 31)
LINE = (74, 39, 53)
RED = (255, 90, 90)
TEXT = (255, 228, 230)
MUTED = (201, 163, 173)
ORANGE = (251, 146, 60)
YELLOW = (250, 204, 21)
GREEN = (74, 222, 128)

FACTORS = ["Curves", "Potholes", "Visibility", "Shoulder", "Signage", "Traffic"]
# (id, name, risk, level color, [factor risks]) — same values as the demo.
SEGMENTS = [
    ("R1", "Straight Plains", 7.2, GREEN, [5, 5, 0, 0, 6, 31]),
    ("R2", "Serra Hairpins", 59.9, ORANGE, [90, 26.3, 86, 80, 52, 19]),
    ("R3", "Crater Avenue", 45.6, ORANGE, [13.3, 95, 16, 40, 38, 72.5]),
    ("R4", "Fog Hollow", 47.0, ORANGE, [36.7, 16.3, 98, 63.3, 45, 25.5]),
    ("R5", "Harbor Approach", 31.6, YELLOW, [16.7, 42.5, 0, 20, 22, 99]),
    ("R6", "Old Quarry Road", 61.9, ORANGE, [51.7, 73.8, 68, 93.3, 69, 13]),
    ("R7", "New Bypass", 10.3, GREEN, [8.3, 2.5, 0, 0, 2, 56]),
    ("R8", "Cliff Edge Bend", 73.4, RED, [76.7, 60, 92, 100, 74, 36.5]),
]
QUEUE = [("#1", "R8 · Cliff Edge Bend", "65.2", RED),
         ("#2", "R2 · Serra Hairpins", "58.1", ORANGE),
         ("#3", "R6 · Old Quarry Road", "53.5", ORANGE),
         ("#4", "R4 · Fog Hollow", "50.9", ORANGE)]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def cell_color(v):
    if v >= 75:
        return (224, 74, 84), (43, 6, 11)
    if v >= 55:
        return (214, 124, 52), (43, 20, 6)
    if v >= 35:
        return (204, 166, 34), (43, 33, 6)
    if v >= 18:
        return (38, 110, 66), (234, 255, 241)
    return (24, 62, 40), (183, 244, 201)


def draw_matrix(d, x0, y0, seg_w, cell_w, row_h, highlight=None):
    for j, f in enumerate(FACTORS):
        cx = x0 + seg_w + j * (cell_w + 5)
        d.text((cx + cell_w / 2, y0), f, font=font(13, True), fill=MUTED, anchor="ma")
    d.text((x0 + seg_w + 6 * (cell_w + 5) + 34, y0), "Risk", font=font(13, True),
           fill=MUTED, anchor="ma")
    for i, (sid, name, risk, color, cells) in enumerate(SEGMENTS):
        y = y0 + 26 + i * (row_h + 5)
        if highlight == i:
            d.rounded_rectangle([x0 - 8, y - 4, x0 + seg_w + 6 * (cell_w + 5) + 74, y + row_h + 4],
                                radius=14, outline=RED, width=3)
        d.text((x0, y + 2), sid, font=font(12, True), fill=RED)
        d.text((x0, y + 18), name, font=font(15, True), fill=TEXT)
        for j, v in enumerate(cells):
            cx = x0 + seg_w + j * (cell_w + 5)
            bg, fg = cell_color(v)
            d.rounded_rectangle([cx, y, cx + cell_w, y + row_h], radius=11, fill=bg)
            label = str(int(v)) if v == int(v) else str(v)
            d.text((cx + cell_w / 2, y + row_h / 2), label, font=font(15, True),
                   fill=fg, anchor="mm")
        tx = x0 + seg_w + 6 * (cell_w + 5)
        d.rounded_rectangle([tx, y, tx + 68, y + row_h], radius=11, fill=(28, 14, 20), outline=LINE)
        d.text((tx + 34, y + row_h / 2), str(risk), font=font(19, True), fill=color, anchor="mm")


def make_print():
    img = Image.new("RGB", (1280, 820), BG)
    d = ImageDraw.Draw(img)
    d.ellipse([980, -260, 1560, 260], fill=(61, 20, 32))
    d.rounded_rectangle([44, 40, 102, 124], radius=12, fill=PANEL, outline=LINE)
    for k in range(4):
        d.rounded_rectangle([70, 50 + k * 20, 76, 62 + k * 20], radius=3, fill=RED)
    d.text((124, 44), "ARA 1073 · Road Guardian", font=font(38, True), fill=TEXT)
    d.text((124, 94), "Risk matrix for road segments — curves, potholes, visibility, priority queue.",
           font=font(16), fill=MUTED)
    stats = [("34.2/100", "Length-weighted risk"), ("74 km", "Total length"),
             ("8", "Segments watched"), ("1", "Critical segments")]
    for i, (v, k) in enumerate(stats):
        x = 44 + i * 302
        d.rounded_rectangle([x, 150, x + 286, 238], radius=20, fill=PANEL, outline=LINE)
        d.text((x + 20, 166), v, font=font(36, True), fill=RED)
        d.text((x + 20, 212), k, font=font(14), fill=MUTED)
    d.text((44, 262), "Risk matrix — segment × factor", font=font(21, True), fill=TEXT)
    draw_matrix(d, 60, 300, 210, 118, 42)
    d.text((44, 776), "ARA 1073 · runs only on 127.0.0.1 · fictional demo segments · prevention support, not official inspection",
           font=font(13), fill=MUTED)
    img.save(ASSETS / "print.png")


def make_gif():
    frames = []
    for step in range(10):
        img = Image.new("RGB", (960, 600), BG)
        d = ImageDraw.Draw(img)
        d.ellipse([700, -200, 1160, 220], fill=(61, 20, 32))
        d.text((36, 28), "ARA 1073 · Road Guardian", font=font(30, True), fill=TEXT)
        d.text((36, 70), "Scanning segments, building the intervention queue…",
               font=font(15), fill=MUTED)
        highlight = step if step < 8 else None
        draw_matrix(d, 44, 112, 168, 84, 34, highlight=highlight)
        shown = max(0, step - 5)
        for i, (rank, who, prio, color) in enumerate(QUEUE[:shown]):
            y = 472 + i * 30
            d.rounded_rectangle([36, y, 924, y + 26], radius=10, fill=PANEL, outline=LINE)
            d.rectangle([36, y, 42, y + 26], fill=color)
            d.text((56, y + 13), f"{rank}  {who}", font=font(15, True), fill=TEXT, anchor="lm")
            d.text((904, y + 13), f"priority {prio}", font=font(15, True), fill=color, anchor="rm")
        frames.append(img)
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=420, loop=0)


if __name__ == "__main__":
    ASSETS.mkdir(exist_ok=True)
    make_print()
    make_gif()
    print("wrote assets/print.png and assets/demo.gif")
