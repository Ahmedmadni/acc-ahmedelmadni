"""Compare historical digital transcript tokens with the owner-supplied PDF.

Requires PyMuPDF and the supplied June 2013–June 2022 file.
This does not verify visual reading order, OCR or the source boundaries.
"""
import argparse
import collections
import json
from pathlib import Path

import fitz

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source_pdf", type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1] / "public/dipifr-transcripts/acca-2013-22"
counts = collections.Counter()
mismatches = []
with fitz.open(args.source_pdf) as doc:
    for file in sorted(root.glob("*.json")):
        for entry_id, record in json.loads(file.read_text()).items():
            for segment in record["pages"]:
                if segment["method"] != "pdf-text":
                    counts["ocr_skipped"] += 1
                    continue
                counts["native_checked"] += 1
                page = doc[segment["page"] - 1]
                clip = fitz.Rect(0, segment["start"], page.rect.width, segment["end"])
                source_words = collections.Counter(w[4] for w in page.get_text("words", clip=clip))
                transcript_words = collections.Counter(segment["text"].split())
                if source_words != transcript_words:
                    mismatches.append((file.stem, entry_id, segment["page"]))
                else:
                    counts["native_matching"] += 1
print(json.dumps({**counts, "mismatches": mismatches}, indent=2))
raise SystemExit(bool(mismatches) or not counts["native_checked"])
