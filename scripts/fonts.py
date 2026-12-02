"""Subset the site's typefaces into public/fonts.

Geist (text) keeps a narrow variable weight range; Geist Mono is used for
small metadata. Run with a Python that has fonttools + brotli:

    python3 scripts/fonts.py
"""

from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.subset import Options, Subsetter
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "fonts"
NM = ROOT / "node_modules"

UNICODES = [
    *range(0x20, 0x7F),
    *range(0xA0, 0xC0),
    0xD7, 0xE9, 0xF7,
    *range(0x2010, 0x2028),
    0x2032, 0x2033, 0x2039, 0x203A, 0x20AC, 0x2122,
    *range(0x2190, 0x2196), 0x2197, 0x2198, 0x2212, 0x2248, 0x2264, 0x2265,
]
FEATURES = ["kern", "liga", "calt", "tnum", "lnum", "case", "ss01"]


def save(font: TTFont, name: str) -> None:
    opts = Options()
    opts.flavor = "woff2"
    opts.layout_features = FEATURES
    opts.hinting = False
    sub = Subsetter(opts)
    sub.populate(unicodes=UNICODES)
    sub.subset(font)
    font.flavor = "woff2"
    dest = OUT / name
    font.save(dest)
    print(f"{name:24} {dest.stat().st_size / 1024:6.1f} KiB")


OUT.mkdir(parents=True, exist_ok=True)
save(instantiateVariableFont(TTFont(NM / "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2"), {"wght": (400, 600)}), "geist.woff2")
# Geist Mono's gvar table trips the instancer; the subset alone is small enough.
save(TTFont(NM / "@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2"), "geist-mono.woff2")

# satori (the OG image renderer) reads woff, not woff2.
OG = ROOT / "src" / "og"
OG.mkdir(parents=True, exist_ok=True)
for pkg, name in [("@fontsource/geist", "geist-latin-400-normal.woff"), ("@fontsource/geist", "geist-latin-500-normal.woff")]:
    (OG / name).write_bytes((NM / pkg / "files" / name).read_bytes())
