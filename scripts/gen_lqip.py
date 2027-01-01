#!/usr/bin/env python3
"""Regenerate src/lib/image-lqip.ts from the raster images in static/img/.

Each image gets a 32px-wide WebP preview (24px for small square icons) embedded
as a data URI, so large artwork paints instantly while the full image loads.
Run from the repo root:  python3 scripts/gen_lqip.py
"""
from __future__ import annotations

import base64
import io
import os
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "static" / "img"
OUT = ROOT / "src" / "lib" / "image-lqip.ts"
RASTER_EXT = {".png", ".jpg", ".jpeg", ".webp"}


def make_placeholder(path: Path) -> str:
    im = Image.open(path)
    if im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGB")
    target_w = 24 if im.width == im.height else 32
    target_h = max(1, round(im.height * target_w / im.width))
    tiny = im.resize((target_w, target_h), Image.LANCZOS)
    buf = io.BytesIO()
    tiny.save(buf, format="WEBP", quality=35, method=6)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()


def main() -> None:
    images = sorted(
        p.name for p in IMG_DIR.iterdir() if p.is_file() and p.suffix.lower() in RASTER_EXT
    )
    lines = [
        "// Tiny blurred previews for the large raster artwork in static/img/.",
        "// Generated with Pillow (32px wide, WebP q35) and inlined as data URIs so the",
        "// placeholder paints with the HTML/CSS before the full-size image arrives.",
        "// Regenerate when you replace an image:",
        "//   python3 scripts/gen_lqip.py",
        "const placeholders: Record<string, string> = {",
    ]
    for name in images:
        uri = make_placeholder(IMG_DIR / name)
        lines.append(f'\t"/img/{name}": "{uri}",')
    lines.extend(
        [
            "};",
            "",
            "/** Data-URI preview for an asset path, if one exists. */",
            "export function lqipFor(src: string): string | undefined {",
            "\treturn placeholders[src];",
            "}",
            "",
            "/**",
            " * Inline style that paints the tiny preview behind an <img>. The full image",
            " * covers it as soon as it decodes; no extra request and no JS required.",
            " */",
            "export function lqipStyle(src: string, position = 'center'): string {",
            "\tconst uri = lqipFor(src);",
            "\tif (!uri) return '';",
            '\treturn `background-image:url("${uri}");background-size:cover;background-position:${position};`;',
            "}",
            "",
        ]
    )
    OUT.write_text("\n".join(lines))
    print(f"Wrote {OUT.relative_to(ROOT)} ({len(images)} images)")


if __name__ == "__main__":
    main()
