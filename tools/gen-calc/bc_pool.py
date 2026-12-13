"""AP Calculus BC: a pool of generated multiple choice for one unit, written as JSON for bc_build.py.

Run from the repo root: python3 tools/gen-calc/bc_pool.py <unit> <out.json>
The templates are the AB generator's (u1.py to u8.py) for Units 1 to 8 and bc6.py, bc7.py, bc8.py (the BC topics of
Units 6 to 8), u9.py and u10.py. The seed differs from the AB build, and any item whose question and key match one in
the AB deck (decks/calc/) is dropped, so nothing in the BC course repeats an AB question.
"""
import json, os, random, re, sys, importlib, glob, time
sys.path.insert(0, os.path.dirname(__file__))
from core import Skip

SEED = 20261201
# How many items to aim for in each topic's pool: the review bank's share, a topic quiz (6), and spares for tests and exams.
NEED = json.load(open(os.path.join(os.path.dirname(__file__), "bc_need.json")))

def norm(s):
    return re.sub(r"\s+", "", s)

def ab_seen(unit):
    """Question and key of every AB multiple-choice item, dumped by tools/gen-calc/bc_abseen.mjs."""
    return set(json.load(open(os.environ.get("ABSEEN", "/tmp/bc/abseen.json"))))

def mods(unit):
    names = {6: ["u6", "bc6"], 7: ["u7", "bc7"], 8: ["u8", "bc8"]}.get(unit, [f"u{unit}"])
    if os.environ.get("BC_ONLY") and unit in (6, 7, 8):
        names = [f"bc{unit}"]
    out = []
    for n in names:
        if os.path.exists(os.path.join(os.path.dirname(__file__), n + ".py")):
            out.append(importlib.import_module(n))
    return out

def set_code(sid):
    """The JS code of a stimulus a template registered under sid (u5.py's STIM, u6.py's EXTRA_SETS)."""
    for m in list(sys.modules.values()):
        for name in ("STIM", "EXTRA_SETS"):
            d = getattr(m, name, None)
            if isinstance(d, dict) and sid in d:
                return d[sid] if isinstance(d[sid], str) else json.dumps(d[sid])
    raise KeyError(f"no stimulus registered for set {sid}")

def clean(it):
    keep = {k: it[k] for k in ("topic", "calc", "question", "choices", "why", "difficulty") if k in it}
    if it.get("_table"):
        keep["table"] = it["_table"]
    # 12/13: items that point to a template-drawn stimulus keep it; before this, those stimuli were dropped.
    if it.get("set"):
        keep["setcode"] = set_code(it["set"])
    return keep

def pool(unit):
    r = random.Random(SEED + unit)
    seen_ab = ab_seen(unit)
    groups = []
    ms = mods(unit)
    topics = sorted([k for k in NEED if k.split(".")[0] == str(unit)], key=lambda k: int(k.split(".")[1]))
    if os.environ.get("BC_ONLY"):
        topics = [k for k in topics if k in ("6.11", "6.12", "6.13", "7.5", "7.9", "8.13")]
    for tp in topics:
        want = NEED[tp] + 9
        got, seen, tries, n_items = [], set(), 0, 0
        t_end = time.time() + float(os.environ.get("BC_TOPIC_SECONDS", "120"))
        graph = next((m.GRAPH_TEMPLATES[tp] for m in ms if tp in getattr(m, "GRAPH_TEMPLATES", {})), None)
        temps = [fn for m in ms for fn in m.TEMPLATES.get(tp, [])]
        if graph:
            while n_items < want and tries < 300:
                tries += 1
                try:
                    its, sid, code = graph(r)
                except Skip:
                    continue
                # A graph set's stems repeat from graph to graph; the graph itself is new, so AB matches are not dropped here.
                key = tuple(norm(i["question"]) + norm(i["choices"][0]) for i in its)
                if key in seen: continue
                seen.add(key)
                got.append({"topic": tp, "code": code, "sid": sid, "items": [clean(i) for i in its]})
                n_items += len(its)
        if temps:
            per, k = {}, 0
            while n_items < want and tries < 4000 and time.time() < t_end:
                tries += 1
                fn = temps[k % len(temps)]; k += 1
                if per.get(fn.__name__, 0) >= 4 * getattr(fn, "max", 99): continue
                try:
                    it = fn(r)
                except Skip:
                    continue
                q = norm(it["question"]) + "|" + norm(it["choices"][0])
                if q in seen_ab or q in seen: continue
                seen.add(q)
                per[fn.__name__] = per.get(fn.__name__, 0) + 1
                got.append({"topic": tp, "t": fn.__name__, "items": [clean(it)]})
                n_items += 1
        if not graph and not temps:
            print(f"  topic {tp}: no templates", file=sys.stderr)
        elif n_items < want:
            print(f"  topic {tp}: {n_items} of {want}", file=sys.stderr)
        groups.extend(got)
    return groups

if __name__ == "__main__":
    unit, out = int(sys.argv[1]), sys.argv[2]
    g = pool(unit)
    json.dump(g, open(out, "w"))
    print(f"unit {unit}: {sum(len(x['items']) for x in g)} items in {len(g)} groups, "
          f"{sum(1 for x in g for i in x['items'] if i.get('calc'))} calculator")
