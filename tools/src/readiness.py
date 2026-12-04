# Held-back AIGP readiness bank: merges the per-domain parts in tools/src/_ready_*.py.
# Used only by practice sets and the readiness view, never by module quizzes.
import os, glob
ITEMS = []
for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "_ready_*.py"))):
    ns = {"R": R}
    exec(open(f, encoding="utf-8").read(), ns)
    ITEMS.extend(ns["ITEMS"])
