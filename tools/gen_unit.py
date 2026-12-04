"""Turns a unit source file (tools/src/<id>.py) into content/<id>.js.
A source file defines UNIT = {...} using the helpers below. Write each question with the
correct option FIRST; the generator rotates options so answer positions spread evenly.
Usage: python3 tools/gen_unit.py m01 [m02 ...]   (or: all)"""
import json, sys, os, importlib.util, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def Q(id, lv, bok, q, opts, term, defn, sec, why, c=None, twin=None, ds=None):
    """One quiz item. opts[0] must be the correct answer. twin = id of the original this item
    restates in plain language (never drawn with it). ds = {"review": "YYYY-MM-DD", "src": "..."} for date-sensitive items."""
    d = {"id": id, "lv": lv, "bok": bok, "q": q, "opts": list(opts), "a": 0, "term": term, "def": defn, "sec": sec, "why": why}
    if c: d["c"] = c
    if twin: d["twin"] = twin
    if ds: d["ds"] = ds
    return d

def R(id, domain, bok, q, opts, why, ds=None):
    """One held-back readiness item (opts[0] correct). ds as in Q for date-sensitive items."""
    d = {"id": id, "domain": domain, "bok": bok, "q": q, "opts": list(opts), "a": 0, "why": why}
    if ds: d["ds"] = ds
    return d

def K(lv, who, when, q):
    """A situation-first question to ask. who: vendor | owner | leadership."""
    return {"lv": lv, "who": who, "when": when, "q": q}

def rotate(items):
    by = {}
    for it in items:
        by.setdefault(it.get("lv", it.get("domain")), []).append(it)
    for grp in by.values():
        for k, it in enumerate(grp):
            h = int(hashlib.md5(it["id"].encode()).hexdigest(), 16)
            pos = (k + h) % 4
            correct = it["opts"][0]
            rest = it["opts"][1:]
            it["opts"] = rest[:pos] + [correct] + rest[pos:]
            it["a"] = pos
    return items

def load(uid):
    spec = importlib.util.spec_from_file_location(uid, os.path.join(ROOT, "tools", "src", uid + ".py"))
    m = importlib.util.module_from_spec(spec)
    m.Q, m.R, m.K = Q, R, K  # helpers are available in every source file without an import
    spec.loader.exec_module(m)
    return m

def gen(uid):
    m = load(uid)
    if uid == "readiness":
        items = rotate(m.ITEMS)
        out = "/* Held-back AIGP readiness bank: used only by practice sets and the readiness view, never by module quizzes.\n   Generated from tools/src/readiness.py by tools/gen_unit.py; edit the source, not this file. */\n"
        out += "window.READINESS.push(...%s);\n" % json.dumps(items, ensure_ascii=False, indent=1)
        path = os.path.join(ROOT, "content", "readiness.js")
    else:
        u = m.UNIT
        u["quiz"] = rotate(u["quiz"])
        out = "/* %s content. Generated from tools/src/%s.py by tools/gen_unit.py; edit the source, not this file. */\n" % (uid.upper(), uid)
        out += "window.UNIT_CONTENT[%s] = %s;\n" % (json.dumps(uid), json.dumps(u, ensure_ascii=False, indent=1))
        path = os.path.join(ROOT, "content", uid + ".js")
    open(path, "w", encoding="utf-8").write(out)
    print("wrote", os.path.relpath(path, ROOT))

if __name__ == "__main__":
    ids = sys.argv[1:]
    if ids == ["all"]:
        ids = sorted(f[:-3] for f in os.listdir(os.path.join(ROOT, "tools", "src")) if f.endswith(".py") and not f.startswith("_"))
    for i in ids:
        gen(i)
