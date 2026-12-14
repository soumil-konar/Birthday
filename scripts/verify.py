#!/usr/bin/env python3
"""
Verification & Staging Script for Birthday (Chapter 22 + Chapter 23)
Validates HTML, CSS, ES module imports/exports, DOM IDs, media paths,
and optionally stages a clean static site folder for GitHub Pages.
"""

import argparse
import os
import re
import shutil
import sys


def verify_repo(root: str) -> None:
    b23 = os.path.join(root, "23")

    required_root_files = [
        "index.html",
        "landing.html",
        "level2.html",
        "level3.html",
        "level4.html",
        "level5.html",
        "easter-egg-23.js",
        "images/puzzle.jpg",
        "music/background.mp3",
        "music/music.js",
    ]
    for rel in required_root_files:
        p = os.path.join(root, rel)
        assert os.path.exists(p) and os.path.getsize(p) > 0, f"Missing or empty root asset: {rel}"

    # Verify Chapter 22 -> 23 bridge wiring
    for page in ("index.html", "landing.html", "level5.html"):
        with open(os.path.join(root, page), encoding="utf-8") as f:
            src = f.read()
        assert "easter-egg-23.js" in src, f"easter-egg-23.js not included in {page}"
        assert "</html>" in src and "</body>" in src, f"Incomplete HTML in {page}"

    with open(os.path.join(root, "index.html"), encoding="utf-8") as f:
        root_idx = f.read()
    assert "runTreeTo23Transition" in root_idx, "Missing tree-to-23 transition in index.html"

    with open(os.path.join(root, "easter-egg-23.js"), encoding="utf-8") as f:
        ee = f.read()
    assert "/23/index.html" in ee, "easter-egg-23.js must target /23/index.html"

    # Verify Chapter 23 files & config
    with open(os.path.join(b23, "config.js"), encoding="utf-8") as f:
        cfg = f.read()

    music_match = re.search(r'musicSrc:\s*"([^"]+)"', cfg)
    assert music_match, "Missing musicSrc in 23/config.js"
    music_path = os.path.normpath(os.path.join(b23, music_match.group(1)))
    assert os.path.exists(music_path) and os.path.getsize(music_path) > 0, f"Missing music: {music_path}"

    img_paths = re.findall(r'"(assets/images/[^"]+)"', cfg)
    unique_imgs = sorted(set(img_paths))
    assert len(unique_imgs) >= 37, f"Expected at least 37 unique image references in 23/config.js, found {len(unique_imgs)}"
    for rel in unique_imgs:
        full = os.path.join(b23, rel)
        assert os.path.exists(full) and os.path.getsize(full) > 0, f"Missing image: 23/{rel}"

    star_ids = [int(x) for x in re.findall(r"^\s*id:\s*(\d+),", cfg, re.M)]
    assert star_ids == list(range(1, 24)), f"Expected star IDs 1..23, got {star_ids}"

    # Verify DOM IDs & ES module imports in 23/
    with open(os.path.join(b23, "index.html"), encoding="utf-8") as f:
        html23 = f.read()
    assert "</html>" in html23 and "</body>" in html23, "Incomplete HTML in 23/index.html"

    with open(os.path.join(b23, "js/app.js"), encoding="utf-8") as f:
        app23 = f.read()

    dom_ids = re.findall(r'getElementById\(["\']([^"\']+)["\']\)', app23)
    missing_ids = [i for i in dom_ids if f'id="{i}"' not in html23]
    assert not missing_ids, f"Missing DOM IDs in 23/index.html: {missing_ids}"

    imports = re.findall(r'import\s+\{([^}]+)\}\s+from\s+"\./([^"]+)";', app23)
    for names_str, mod_file in imports:
        mod_path = os.path.join(b23, "js", mod_file)
        assert os.path.exists(mod_path), f"Missing JS module: 23/js/{mod_file}"
        with open(mod_path, encoding="utf-8") as mf:
            mod_src = mf.read()
        for name in [n.strip() for n in names_str.split(",")]:
            assert re.search(rf"export\s+(?:const|class|function)\s+{re.escape(name)}\b", mod_src), (
                f"Missing export '{name}' in 23/js/{mod_file}"
            )

    with open(os.path.join(b23, "css/styles.css"), encoding="utf-8") as f:
        css = f.read()
    assert css.count("{") == css.count("}"), "Unbalanced braces in 23/css/styles.css"

    print(
        f"OK: Verified root pages, {len(img_paths)} images, {len(star_ids)} stars, "
        f"{len(dom_ids)} DOM IDs, {len(imports)} module imports, and balanced CSS."
    )


def stage_site(root: str, out_dir: str) -> None:
    if os.path.exists(out_dir):
        shutil.rmtree(out_dir)
    os.makedirs(out_dir, exist_ok=True)

    include_files = [
        ".nojekyll",
        "index.html",
        "landing.html",
        "level2.html",
        "level3.html",
        "level4.html",
        "level5.html",
        "easter-egg-23.js",
        "README.md",
    ]
    include_dirs = ["images", "music", "23"]

    for fn in include_files:
        src = os.path.join(root, fn)
        if os.path.exists(src):
            shutil.copy2(src, os.path.join(out_dir, fn))

    for dn in include_dirs:
        src = os.path.join(root, dn)
        if os.path.exists(src):
            shutil.copytree(src, os.path.join(out_dir, dn))

    print(f"OK: Staged clean static site into {out_dir}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify and stage Birthday static site.")
    parser.add_argument("--root", default=os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    parser.add_argument("--stage", help="Optional output folder to stage clean deploy artifact")
    args = parser.parse_args()

    verify_repo(args.root)
    if args.stage:
        stage_site(args.root, os.path.abspath(args.stage))
    return 0


if __name__ == "__main__":
    sys.exit(main())
