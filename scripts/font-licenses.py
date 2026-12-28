"""Records the licence that each font file states about itself, for files that
server/data/font-provenance.json does not document. Only licences that allow
redistribution are recorded; every other file keeps "not verified" on the site.
Run after adding fonts:

    pip install fonttools
    python3 scripts/font-licenses.py
"""

import json
import pathlib
import re

from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ROOT / "client/public/fonts"
PROVENANCE = ROOT / "server/data/font-provenance.json"
OUT = ROOT / "server/data/font-file-licenses.json"

KFGQPC = next(
    entry["license"] for entry in json.loads(PROVENANCE.read_text("utf8")) if "KFGQPC" in entry["name"]
)
# First match wins. The licence text comes from name records 13 and 14.
LICENSES = [
    (KFGQPC, r"King Fahd Glorious Quran.*Permission is hereby granted, Free of Cost.*Use, Copy,? (and )?Distribute"),
    ("SIL Open Font License 1.1", r"open font licen|scripts\.sil\.org/ofl|openfontlicense"),
    ("Apache License 2.0", r"apache licen|apache\.org/licenses"),
    ("GNU Affero General Public License v3", r"affero general public"),
    ("GNU LGPL", r"\blgpl|lesser general public"),
    ("GNU General Public License v2", r"gnu/?gpl (licence )?ver(sion)? ?2|general public licen[cs]e,? v(ersion )?2"),
    ("GNU General Public License", r"general public licen|copyleft/gpl|licenses/gpl"),
    ("Public domain (Unlicense)", r"unlicense\.org|released into the public domain"),
    ("Bitstream Vera License", r"bitstream vera"),
]
# Files whose stated licence cannot be relied on: a derivative of an Adobe font
# carrying an unfilled licence template.
IGNORED = re.compile(r"Adobe.?Arabic.?SHIN")
# Files with no licence field whose project publishes them under the OFL.
KNOWN = {"BadeenDisplay-Regular.ttf": "SIL Open Font License 1.1"}


def names(path):
    values = {}
    for record in TTFont(path, lazy=True, fontNumber=0)["name"].names:
        try:
            text = re.sub(r"\s+", " ", record.toUnicode()).strip()
        except UnicodeDecodeError:
            continue
        if text and (record.nameID not in values or record.langID in (0, 0x409)):
            values[record.nameID] = text
    return values


def main():
    documented = {f"{e['category']}/{e['fileName']}" for e in json.loads(PROVENANCE.read_text("utf8"))}
    result = {}
    for path in sorted(FONTS.glob("*/*")):
        key = f"{path.parent.name}/{path.name}"
        if path.suffix.lower() not in (".ttf", ".otf", ".woff", ".woff2") or key in documented:
            continue
        name = names(path)
        if IGNORED.search(path.name):
            continue
        stated = f"{name.get(13, '')} {name.get(14, '')} {name.get(0, '')}"
        license_name = KNOWN.get(path.name) or next(
            (label for label, pattern in LICENSES if re.search(pattern, stated, re.I)), None
        )
        if not license_name:
            continue
        notice = name.get(13) or name.get(14)
        if notice and len(notice) > 1200:
            notice = notice[:1200].rsplit(" ", 1)[0] + "…"
        result[key] = {"license": license_name, "licenseNotice": notice, "copyright": (name.get(0) or "")[:400] or None}
    OUT.write_text(json.dumps(result, ensure_ascii=False, indent=1) + "\n", "utf8")
    print(len(result), "files")


if __name__ == "__main__":
    main()
