#!/usr/bin/env python3
"""Build both distributables from src/:

- dist/untwitch.user.js  userscript (Tampermonkey / Violentmonkey)
- dist/extension/        Firefox add-on (Manifest V3): manifest.json, content.js, background.js, icons

Usage:
    python scripts/build.py          # write all outputs
    python scripts/build.py --check  # fail if any committed output is out of date (CI)
"""
from __future__ import annotations

import argparse
import base64
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
ASSETS = ROOT / "assets"
DIST = ROOT / "dist"
USERSCRIPT = DIST / "untwitch.user.js"
EXT = DIST / "extension"
# Shared with tests/helpers.js. Order matters: later modules use helpers defined by earlier ones.
MODULES: list[str] = json.loads((SRC / "modules.json").read_text(encoding="utf-8"))
EXT_ICON_SIZES = (16, 32, 48, 96, 128)
MATCHES = ["https://www.twitch.tv/*"]
GECKO_ID = "untwitch@lucasvhol.github.io"


def package() -> dict:
    return json.loads((ROOT / "package.json").read_text(encoding="utf-8"))


def icon_data_uri() -> str:
    return "data:image/png;base64," + base64.b64encode((ASSETS / "icon-64.png").read_bytes()).decode("ascii")


def bundle(platform: str) -> str:
    """Concatenate modules into one IIFE. TF.PLATFORM selects the storage backend at runtime."""
    body = "\n".join((SRC / name).read_text(encoding="utf-8") for name in MODULES)
    prelude = json.dumps({"ICON_URL": icon_data_uri(), "PLATFORM": platform, "VERSION": package()["version"]})
    return f"(function () {{\n'use strict';\nconst TF = {prelude};\n\n{body}\n}})();\n"


def manifest(version: str, description: str) -> dict:
    icons = {str(s): f"icons/icon-{s}.png" for s in (48, 96, 128)}
    return {
        "manifest_version": 3,
        "name": "UnTwitch Experience",
        "version": version,
        "description": description,
        "homepage_url": "https://github.com/lucasvhol/untwitch-experience",
        "icons": icons,
        "browser_specific_settings": {
            "gecko": {
                "id": GECKO_ID,
                "strict_min_version": "140.0",
                "data_collection_permissions": {"required": ["none"]},
            },
            # data_collection_permissions needs Firefox for Android 142+.
            "gecko_android": {"strict_min_version": "142.0"},
        },
        "permissions": ["storage"],
        "host_permissions": MATCHES,
        "action": {
            "default_title": "UnTwitch settings",
            "default_icon": {str(s): f"icons/icon-{s}.png" for s in (16, 32, 48)},
        },
        "background": {"scripts": ["background.js"]},
        "content_scripts": [{"matches": MATCHES, "js": ["content.js"], "run_at": "document_start"}],
    }


def outputs() -> dict[Path, bytes]:
    """Every generated file and its exact bytes."""
    pkg = package()
    version = pkg["version"]
    header = (SRC / "header.js").read_text(encoding="utf-8").replace("{{VERSION}}", version).replace("{{ICON}}", icon_data_uri())
    files: dict[Path, bytes] = {
        USERSCRIPT: f"{header}\n{bundle('userscript')}".encode(),
        EXT / "content.js": bundle("extension").encode(),
        EXT / "background.js": (SRC / "extension" / "background.js").read_bytes(),
        EXT / "manifest.json": (json.dumps(manifest(version, pkg["description"]), indent=2) + "\n").encode(),
    }
    for size in EXT_ICON_SIZES:
        files[EXT / "icons" / f"icon-{size}.png"] = (ASSETS / f"icon-{size}.png").read_bytes()
    return files


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="verify the built files are up to date")
    args = parser.parse_args()

    files = outputs()
    if args.check:
        stale = [p for p, data in files.items() if not p.exists() or p.read_bytes() != data]
        for p in stale:
            print(f"{p.relative_to(ROOT)} is out of date: run `python scripts/build.py`", file=sys.stderr)
        if not stale:
            print(f"{len(files)} built files are up to date")
        return 1 if stale else 0
    for path, data in files.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    print(f"wrote {len(files)} files (v{package()['version']}): {USERSCRIPT.relative_to(ROOT)}, {EXT.relative_to(ROOT)}/")
    return 0


if __name__ == "__main__":
    sys.exit(main())
