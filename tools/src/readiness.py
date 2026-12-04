# Held-back AIGP readiness bank: merges the per-domain parts in tools/src/_ready_*.py.
# Used only by practice sets and the readiness view, never by module quizzes.
import os, glob
ITEMS = []
for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "_ready_*.py"))):
    ns = {"R": R}
    exec(open(f, encoding="utf-8").read(), ns)
    ITEMS.extend(ns["ITEMS"])

# Items whose answers depend on EU AI Act provisions: recheck when the law or the Body of Knowledge changes.
DATE_SENSITIVE = {"r3-17", "r3-36", "r3-37"}
for it in ITEMS:
    if it["id"] in DATE_SENSITIVE and "ds" not in it:
        it["ds"] = {"review": "2026-12-04", "src": "EU AI Act (Regulation (EU) 2024/1689) as amended by Regulation (EU) 2026/1744"}
