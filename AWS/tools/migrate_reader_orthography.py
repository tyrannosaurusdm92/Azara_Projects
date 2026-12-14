#!/usr/bin/env python3
"""Finish the inspected HTML presentation migration; default is dry-run.
Run from any directory inside a checkout of Azara_Projects.
Only the two explicitly inspected HTML pages are changed. This is not a
blind repository-wide substitution. --audit lists remaining legacy mentions
in tracked text files for manual review (some are intentionally retained).
"""
import argparse
import re
import subprocess
from pathlib import Path

PORTAL = "Azara.html"
ATLAS = "Rise_Of_Ruqorakai/assets/atlas/atlas.html"
MAP = {"Duvaen": "Dûvaen", "Arvalla": "Aȑvalla",
       "W’iosamn": "W’iosam̃n", "W'iosamn": "W’iosam̃n",
       "Aza’ra": "Ăzã’ȑã", "Aza'ra": "Ăzã’ȑã"}
PORTAL_RE = re.compile(r"Aza[’']ra(?![a-zA-Z])|Duvaen|Arvalla|W[’']iosamn")
ATLAS_OLD = "Aza’ra · Rise of Ruqorakai"
ATLAS_NEW = "Ăzã’ȑã · Rise of Ruqorakai"

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true")
    parser.add_argument("--audit", action="store_true")
    args = parser.parse_args()
    root = Path(subprocess.check_output(
        ["git", "rev-parse", "--show-toplevel"], text=True).strip())
    planned = []
    for path in (PORTAL, ATLAS):
        p = root / path
        old = p.read_bytes().decode("utf-8")
        if path == PORTAL:
            new, count = PORTAL_RE.subn(lambda m: MAP[m[0]], old)
            expected = 63
        else:
            count = old.count(ATLAS_OLD)
            new = old.replace(ATLAS_OLD, ATLAS_NEW)
            expected = 1
        if count == 0:
            if path == PORTAL and "Ăzã’ȑã" not in old or path == ATLAS and ATLAS_NEW not in old:
                raise SystemExit(f"{path}: unexpected source; inspect manually")
            print(f"{path}: already migrated")
            continue
        if count != expected:
            raise SystemExit(f"{path}: expected {expected} inspected mentions, found {count}; inspect manually")
        print(f"{path}: {count} inspected display mentions")
        planned.append((p, new))
    if args.apply:
        for path, content in planned:
            path.write_bytes(content.encode("utf-8"))
        print(f"Updated {len(planned)} files. Review git diff and test browser views before committing.")
    else:
        print("Dry run; no files modified. Use --apply to write.")
    if args.audit:
        pattern = "Aza['’]ra|Belavados|Duvaen|Arvalla|W['’]iosamn|N['’]zra|Vahkohr|Lohkahna|Clarahmizah"
        result = subprocess.run(["git", "-C", str(root), "grep", "-I", "-l", "-E", pattern],
                                check=False)
        if result.returncode not in (0, 1):
            raise SystemExit(result.returncode)

if __name__ == "__main__":
    main()
