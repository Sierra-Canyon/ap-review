"""Writes generated AP Calculus BC multiple choice as a deck module (export const sets, export default [items]).

Used by bc_build.py, and to preview one unit's pool: python3 tools/gen-calc/bc_write.py <pool.json> <unit> <out.js>
then node tools/check-calc.mjs review <out.js> (with BC=1 in the environment).
"""
import json, re, sys

def js(s):
    if "`" in s or "${" in s:
        raise ValueError("backtick or ${ in text: " + s[:60])
    return "String.raw`" + s + "`"

def table_set(table):
    intro, head, rows = table
    arr = lambda cells: "[" + ", ".join(js(c) for c in cells) + "]"
    name = "Values of f and g" if "g(x)" in str(rows) else "Values of f"
    return ('{ name: "' + name + '", label: "Table", intro: ' + js(intro) + ', sources: [{ title: "", blocks: [{ table: { head: '
            + arr(head) + ", rows: [" + ", ".join(arr(rw) for rw in rows) + "] } }] }] }")

def item_lines(it, it_id, unit, set_id=None):
    parts = [f'id: "{it_id}"', 'type: "mcq"', f'skill: "u{unit}"', f'topic: "{it["topic"]}"', f'calc: {"true" if it.get("calc") else "false"}']
    if it.get("difficulty"):
        parts.append(f'difficulty: "{it["difficulty"]}"')
    if set_id:
        parts.append(f'set: "{set_id}"')
    out = ["  { " + ", ".join(parts) + ",", "    question: " + js(it["question"]) + ",",
           "    choices: [" + ", ".join(js(c) for c in it["choices"]) + "],", "    why: ["]
    out += ["      " + js(w) + "," for w in it["why"]]
    out.append("    ], answer: 0 },")
    return out

def module(header, entries, sets_extra=None):
    """entries: list of (item, id, unit, set_id); sets_extra: {set_id: js code}."""
    lines = [header, 'import { graph } from "../../plot.js";', "", "export const sets = {"]
    for sid, code in (sets_extra or {}).items():
        lines.append(f"  {json.dumps(sid)}: {code},")
    lines += ["};", "", "export default ["]
    for e in entries:
        lines += item_lines(*e)
    lines += ["];", ""]
    return "\n".join(lines)

def place(groups, prefix, unit, n0=0):
    """Ids and sets for a list of pool groups. Returns (entries, sets)."""
    entries, sets, n, g = [], {}, n0, 0
    for grp in groups:
        gsid = None
        if grp.get("code"):
            g += 1
            gsid = f"{prefix}-g{g}"
            sets[gsid] = grp["code"]
        for it in grp["items"]:
            n += 1
            sid = gsid
            if it.get("table"):
                sid = f"{prefix}-t{n}"
                sets[sid] = table_set(it["table"])
            elif it.get("setcode"):
                sid = f"{prefix}-s{n}"
                sets[sid] = it["setcode"]
            entries.append((it, f"{prefix}-{n:03d}", unit, sid))
    return entries, sets

if __name__ == "__main__":
    pool, unit, out = json.load(open(sys.argv[1])), int(sys.argv[2]), sys.argv[3]
    entries, sets = place(pool, f"bp{unit}", unit)
    open(out, "w").write(module("// preview of a generated pool", entries, sets))
    print(out, len(entries), "items")
