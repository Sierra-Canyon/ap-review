"""AP Calculus BC: deals the generated pools (bc_pool.py) out to quizzes, unit tests, practice exams and the review bank.

Run from the repo root after bc_pool.py has written /tmp/bc/pool<N>.json for N = 1..10:
  python3 tools/gen-calc/bc_build.py [pool_dir] [gen_dir]
Writes:
  decks/calcbc/u<N>g.js            generated review multiple choice (everything not dealt to a form)
  <gen_dir>/<form id>.js           the generated multiple choice of each quiz, test and exam (bc_merge.py adds the hand-written part)
  <gen_dir>/holes.json             what each form still needs written by hand: {form id: {"mc": n, "calc": n, "topics": [...]}}
Each item goes to exactly one place, so nothing repeats between review, quizzes, tests and exams.
"""
import json, os, sys, random
sys.path.insert(0, os.path.dirname(__file__))
from bc_write import place, module

POOL = sys.argv[1] if len(sys.argv) > 1 else "/tmp/bc"
GEN = sys.argv[2] if len(sys.argv) > 2 else "/tmp/bc/gen"
os.makedirs(GEN, exist_ok=True)
NEED = json.load(open(os.path.join(os.path.dirname(__file__), "bc_need.json")))
r = random.Random(20261202)

# Of each practice exam's 30 no-calculator and 15 calculator questions, how many come from each unit (BC exam weights).
EXAM_NC = {1: 2, 2: 2, 3: 2, 4: 2, 5: 3, 6: 5, 7: 2, 8: 2, 9: 4, 10: 6}
EXAM_C = {1: 1, 2: 0, 3: 1, 4: 1, 5: 2, 6: 2, 7: 1, 8: 2, 9: 2, 10: 3}

pools = {u: json.load(open(f"{POOL}/pool{u}.json")) for u in range(1, 11)}
forms, holes = {}, {}

def take_items(groups, n, calc=None):
    """Take up to n items from the front of groups (list of pool groups, mutated). A graph group is cut to what is
    needed (its set goes with it). Items whose calc flag differs from `calc` are skipped when calc is given."""
    out, got = [], 0
    for g in list(groups):
        if got >= n: break
        its = [i for i in g["items"] if calc is None or bool(i.get("calc")) == calc]
        if not its: continue
        use = its[: n - got]
        rest = [i for i in g["items"] if i not in use]
        out.append({**g, "items": use})
        got += len(use)
        if rest: g["items"] = rest
        else: groups.remove(g)
    return out, got

by_topic = {}
for u, gs in pools.items():
    for g in gs:
        by_topic.setdefault(g["topic"], []).append(g)

# 1. Topic quizzes: 6 multiple choice on the topic.
for tp in NEED:
    u, k = tp.split(".")
    fid = f"bq{u}{int(k):02d}"
    got_g, got = take_items(by_topic.setdefault(tp, []), 6)
    forms[fid] = (int(u), got_g)
    if got < 6: holes[fid] = {"mc": 6 - got, "topics": [tp]}

def spread(unit, n, calc):
    """n items from a unit, one topic at a time in turn, so a test or exam covers the unit."""
    tps = [t for t in NEED if t.split(".")[0] == str(unit)]
    r.shuffle(tps)
    out, got, stall = [], 0, 0
    while got < n and stall < len(tps):
        stall = 0
        for t in tps:
            if got >= n: break
            g, c = take_items(by_topic[t], 1, calc)
            if c: out += g; got += c
            else: stall += 1
    return out, got

# 2. Unit tests: 10 without a calculator, then 5 with one.
for u in range(1, 11):
    nc, a = spread(u, 10, False)
    c, b = spread(u, 5, True)
    forms[f"bc{u}t"] = (u, nc + c)
    if a < 10 or b < 5:
        holes[f"bc{u}t"] = {"mc": 10 - a, "calc": 5 - b, "topics": [f"Unit {u}"]}

# 3. Practice exams.
for e in (1, 2):
    gs, miss_nc, miss_c, short = [], 0, 0, []
    for u in range(1, 11):
        nc, a = spread(u, EXAM_NC[u], False)
        c, b = spread(u, EXAM_C[u], True)
        gs += [(u, g) for g in nc + c]
        if a < EXAM_NC[u] or b < EXAM_C[u]: short.append(f"Unit {u}: {EXAM_NC[u] - a} without, {EXAM_C[u] - b} with a calculator")
        miss_nc += EXAM_NC[u] - a; miss_c += EXAM_C[u] - b
    forms[f"bce{e}"] = (None, gs)
    if miss_nc or miss_c: holes[f"bce{e}"] = {"mc": miss_nc, "calc": miss_c, "topics": short}

# 4. Everything left is review.
for u in range(1, 11):
    left = [g for t in NEED if t.split(".")[0] == str(u) for g in by_topic[t]]
    entries, sets = place(left, f"bc{u}g", u)
    hdr = (f"// AP Calculus BC review, Unit {u}: generated multiple choice (tools/gen-calc: bc_pool.py, then bc_build.py).\n"
           "// Every key and every wrong choice is computed from a named mistake; do not edit by hand, change the template and rebuild.")
    os.makedirs("decks/calcbc", exist_ok=True)
    open(f"decks/calcbc/u{u}g.js", "w").write(module(hdr, entries, sets))
    print(f"decks/calcbc/u{u}g.js: {len(entries)} items")
    for t in NEED:
        if t.split(".")[0] == str(u):
            n = sum(len(g["items"]) for g in by_topic[t])
            if n < 2: holes.setdefault(f"bc{u}r", {"mc": 0, "topics": []}); holes[f"bc{u}r"]["mc"] += 2 - n; holes[f"bc{u}r"]["topics"].append(t)

for fid, (u, gs) in forms.items():
    if fid.startswith("bce"):
        entries, sets = [], {}
        for n, (uu, g) in enumerate(gs):
            e, s = place([g], f"{fid}-u{uu}x{n}", uu)
            entries += e; sets.update(s)
    else:
        entries, sets = place(gs, fid, u)
    open(f"{GEN}/{fid}.js", "w").write(module(f"// generated part of {fid}", entries, sets))
json.dump(holes, open(f"{GEN}/holes.json", "w"), indent=1)
print(len(forms), "forms;", len(holes), "with holes")
