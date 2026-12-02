"""Unit 7 BC topics: 7.5 Euler's method, 7.9 logistic models. Every key and wrong choice is computed; every item carries a difficulty."""
import math
from fractions import Fraction as Fr
import core
from core import *
from sympy import Rational as Q, lambdify
y = Symbol("y", real=True)

def it(diff, *a, **k):
    d = item(*a, **k)
    d["difficulty"] = diff
    d["question"] = D(d["question"]); d["why"] = [D(w) for w in d["why"]]
    return d

def pick3(r, key, cands):
    seen = {re.sub(r"\s+", "", key)}
    out = []
    for c in cands:
        k = re.sub(r"\s+", "", c[0])
        if k not in seen:
            seen.add(k); out.append(c)
    if len(out) < 3:
        raise Skip("few wrongs")
    return r.sample(out, 3)

def fm(v, strict=True):
    """A number as a short decimal when it terminates, else a fraction. Strict raises Skip for an unwieldy number."""
    v = Q(Fr(v).numerator, Fr(v).denominator)
    if v.q == 1:
        return str(v.p)
    d = v.q; e2 = e5 = 0
    while d % 2 == 0: d //= 2; e2 += 1
    while d % 5 == 0: d //= 5; e5 += 1
    if d == 1 and max(e2, e5) <= 5:
        return f"{float(v):.{max(e2, e5)}f}"
    if v.q > 400 or abs(v.p) > 10 ** 6:
        if strict:
            raise Skip("ugly fraction")
        return f"{float(v):.3f}"
    return L(v)

def fw(v):
    return fm(v, False)

def dec(v):
    return f"{float(v):.3f}"

# ---------------------------------------------------------------- 7.5 Euler's method
FS = [  # (latex of f(x, y), function)
    ("x + y", lambda a, b: a + b), ("x - y", lambda a, b: a - b), ("xy", lambda a, b: a * b),
    ("2x - y", lambda a, b: 2 * a - b), ("x + 2y", lambda a, b: a + 2 * b), ("y - x^{2}", lambda a, b: b - a * a),
    ("x^{2} - y", lambda a, b: a * a - b), ("\\dfrac{y}{x}", lambda a, b: b / a), ("x - y^{2}", lambda a, b: a - b * b),
    ("\\dfrac{x}{y}", lambda a, b: a / b), ("3x - 2y", lambda a, b: 3 * a - 2 * b), ("x + y + 1", lambda a, b: a + b + 1),
    ("2y - x", lambda a, b: 2 * b - a), ("x^{2} + y", lambda a, b: a * a + b), ("y(2 - x)", lambda a, b: b * (2 - a)),
    ("-xy", lambda a, b: -a * b), ("\\dfrac{x + y}{2}", lambda a, b: (a + b) / 2),
]
HS = [Fr(1, 2), Fr(1, 2), Fr(1), Fr(1), Fr(1, 4), Fr(1, 5), Fr(1, 10), Fr(3, 2), Fr(2)]

def euler(f, x0, y0, h, n, mode="std"):
    xx, yy = x0, y0
    for _ in range(n):
        if mode == "std": yy = yy + h * f(xx, yy)
        elif mode == "noh": yy = yy + f(xx, yy)
        elif mode == "right": yy = yy + h * f(xx + h, yy)
        elif mode == "xfix": yy = yy + h * f(x0, yy)
        xx = xx + h
    return yy

def draw_ivp(r, nmin=2, nmax=3):
    tex, f = r.choice(FS)
    x0 = Fr(r.choice([0, 1, 1, 2, -1, 0, 3])); y0 = Fr(r.choice([1, 2, 3, -1, 4, 1, -2])); h = r.choice(HS); n = r.randint(nmin, nmax)
    try:
        v = euler(f, x0, y0, h, n)
    except ZeroDivisionError:
        raise Skip("undefined")
    if abs(v) > 300: raise Skip("big")
    return tex, f, x0, y0, h, n

def ivp_text(tex, x0, y0):
    return rf"$\dfrac{{dy}}{{dx}} = {tex}$ with $y({fm(x0)}) = {fm(y0)}$"

def t75_steps(r):
    tex, f, x0, y0, h, n = draw_ivp(r)
    try:
        vals = {m: euler(f, x0, y0, h, n, m) for m in ("std", "noh", "right", "xfix")}
        fewer = euler(f, x0, y0, h, n - 1); more = euler(f, x0, y0, h, n + 1)
    except ZeroDivisionError:
        raise Skip("undefined")
    xe = x0 + n * h
    key = fm(vals["std"])
    cands = [(fw(fewer), f"This takes {n - 1} step{'s' if n - 1 != 1 else ''} instead of {n}, stopping at $x = {fm(x0 + (n - 1) * h)}$."),
             (fw(more), f"This takes {n + 1} steps and overshoots, ending at $x = {fm(x0 + (n + 1) * h)}$."),
             (fw(vals["noh"]), f"This adds the slope at each step without multiplying by the step size $h = {fm(h)}$."),
             (fw(vals["right"]), rf"This uses the slope at the right end of each step, $f(x + h, y)$. Euler's method uses the slope at the left end, $f(x, y)$."),
             (fw(vals["xfix"]), rf"This never updates $x$ in the slope, so every step uses the slope at $x = {fm(x0)}$.")]
    w = pick3(r, key, cands)
    steps = [(x0 + i * h, euler(f, x0, y0, h, i)) for i in range(n + 1)]
    work = "; ".join(rf"$y_{{{i + 1}}} = {fm(steps[i][1])} + {fm(h)}\cdot({fm(f(*steps[i]))}) = {fm(steps[i + 1][1])}$" for i in range(n))
    stem = rf"Let $y = g(x)$ be the solution of the differential equation $\dfrac{{dy}}{{dx}} = {tex}$ with $g({fm(x0)}) = {fm(y0)}$. What is the approximation of $g({fm(xe)})$ obtained by using Euler's method with {n} steps of size $h = {fm(h)}$, starting at $x = {fm(x0)}$?"
    return it("moderate" if n == 2 else "difficult", "7.5", stem, (key, "Each step uses $y_{\\text{new}} = y_{\\text{old}} + h\\cdot f(x_{\\text{old}}, y_{\\text{old}})$. " + work + "."), w)
t75_steps.max = 6

def t75_one(r):
    tex, f, x0, y0, h, n = draw_ivp(r, 1, 1)
    h = r.choice([Fr(1, 2), Fr(1), Fr(1, 4), Fr(3, 2), Fr(1, 5), Fr(2), Fr(3)])
    s = f(x0, y0); v = y0 + h * s
    cands = [(fw(y0 + s), f"This leaves out the step size. The change in $y$ is the slope times $h = {fm(h)}$."),
             (fw(y0 + h * f(x0 + h, y0)), r"This uses the slope at $x = " + fm(x0 + h) + r"$ instead of at the starting point."),
             (fw(h * s), r"This is the change in $y$ only. The approximation adds it to the starting value $" + fm(y0) + r"$."),
             (fw(y0 - h * s), "This subtracts the change instead of adding it."),
             (fw(s), "This is the slope at the starting point, not an approximation of $y$.")]
    key = fm(v)
    w = pick3(r, key, cands)
    stem = rf"A function $y = g(x)$ satisfies the differential equation $\dfrac{{dy}}{{dx}} = {tex}$ and $g({fm(x0)}) = {fm(y0)}$. What is the approximation of $g({fm(x0 + h)})$ using one step of Euler's method?"
    return it("easy", "7.5", stem, (key, rf"The slope at $({fm(x0)}, {fm(y0)})$ is ${fm(s)}$. Then $g({fm(x0 + h)}) \approx {fm(y0)} + {fm(h)}\cdot({fm(s)}) = {key}$."), w)
t75_one.max = 5

def t75_nsteps(r):
    tex, f = r.choice(FS)
    n = r.choice([2, 3, 4]); x0 = Fr(r.choice([0, 1, 2, -1])); L_ = Fr(r.choice([1, 2, 3])); y0 = Fr(r.choice([1, 2, 3, -1, 4]))
    h = L_ / n
    if h.denominator not in (1, 2, 4, 5, 3): raise Skip("h")
    try:
        key_v = euler(f, x0, y0, h, n)
        c1 = euler(f, x0, y0, L_, 1); c2 = euler(f, x0, y0, L_, n); c3 = euler(f, x0, y0, h, n - 1); c4 = euler(f, x0, y0, Fr(1, n), n)
    except ZeroDivisionError:
        raise Skip("undefined")
    if abs(key_v) > 300: raise Skip("big")
    key = fm(key_v)
    cands = [(fw(c1), rf"This takes a single step of size ${fm(L_)}$ across the whole interval. The problem asks for {n} steps of equal size."),
             (fw(c2), rf"This uses a step size of ${fm(L_)}$ for each of {n} steps. The step size is the interval length divided by {n}, ${fm(h)}$."),
             (fw(c3), f"This takes {n - 1} steps of size ${fm(h)}$ and stops short of $x = {fm(x0 + L_)}$."),
             (fw(c4), rf"This uses a step size of $\dfrac{{1}}{{{n}}}$ and so ends at $x = {fm(x0 + n * Fr(1, n))}$.")]
    w = pick3(r, key, cands)
    stem = rf"Let $y = g(x)$ be the solution of $\dfrac{{dy}}{{dx}} = {tex}$ with $g({fm(x0)}) = {fm(y0)}$. Euler's method with {n} steps of equal size is used to approximate $g({fm(x0 + L_)})$. What is the approximation?"
    return it("difficult", "7.5", stem, (key, rf"The step size is $h = \dfrac{{{fm(x0 + L_)} - ({fm(x0)})}}{{{n}}} = {fm(h)}$. Applying $y_{{\text{{new}}}} = y_{{\text{{old}}}} + h\,f(x, y)$ {n} times gives ${key}$."), w)
t75_nsteps.max = 5

def t75_slope2(r):
    tex, f, x0, y0, h, n = draw_ivp(r, 2, 2)
    try:
        y1 = y0 + h * f(x0, y0); x1 = x0 + h
        s1 = f(x1, y1); s0 = f(x0, y0)
        cand = [(fw(s0), r"This is the slope used in the first step, at $(" + fm(x0) + ", " + fm(y0) + ")$."),
                (fw(f(x1, y0)), r"This uses the new $x$ but the old $y$. Both coordinates move after the first step."),
                (fw(f(x0, y1)), r"This uses the new $y$ but the old $x$. Both coordinates move after the first step."),
                (fw(y1), r"This is the approximate $y$ value after the first step, not the slope."),
                (fw(f(x1 + h, euler(f, x0, y0, h, 2))), r"This is the slope at the end of the second step, which is not used until a third step.")]
    except ZeroDivisionError:
        raise Skip("undefined")
    key = fm(s1)
    w = pick3(r, key, cand)
    stem = rf"Euler's method with step size $h = {fm(h)}$ is applied to $\dfrac{{dy}}{{dx}} = {tex}$ with initial condition $y({fm(x0)}) = {fm(y0)}$. What slope is used in the second step?"
    return it("moderate", "7.5", stem, (key, rf"After the first step, $y_1 = {fm(y0)} + {fm(h)}\cdot({fm(s0)}) = {fm(y1)}$ at $x_1 = {fm(x1)}$. The second step uses $f({fm(x1)}, {fm(y1)}) = {key}$."), w)
t75_slope2.max = 5

def t75_findk(r):
    tex, f = r.choice([("x + y", lambda a, b: a + b), ("xy", lambda a, b: a * b), ("y - x", lambda a, b: b - a), ("x^{2} + y", lambda a, b: a * a + b), ("2x + y", lambda a, b: 2 * a + b)])
    x0 = Fr(r.choice([1, 2, 3, 0])); y0 = Fr(r.choice([1, 2, 3, 4, 5])); h = r.choice([Fr(1, 2), Fr(1), Fr(1, 4), Fr(1, 5)]); k = r.choice([2, 3, -1, -2, 4, 5])
    g = f(x0, y0)
    if g == 0: raise Skip("zero")
    v = y0 + h * k * g
    cands = [(fw((v - y0) / g), rf"This leaves out the step size. The change in $y$ is $h\cdot k\cdot g = {fm(h)}\cdot k\cdot({fm(g)})$."),
             (fw(v / (h * g)), r"This does not subtract the starting value $y_0 = " + fm(y0) + r"$ before dividing."),
             (fw((v - y0) * h / g), r"This multiplies by $h$ where the equation divides by $h$."),
             (fw(-(v - y0) / (h * g)), "This has the wrong sign."),
             (fw((v - y0) / h), rf"This is the slope used, ${fm(k * g)}$, and it still needs to be divided by ${fm(g)}$, the value of ${tex}$ at the starting point.")]
    key = str(k)
    w = pick3(r, key, cands)
    stem = rf"A function $y = g(x)$ satisfies $\dfrac{{dy}}{{dx}} = k\left({tex}\right)$, where $k$ is a constant, and $g({fm(x0)}) = {fm(y0)}$. One step of Euler's method with step size $h = {fm(h)}$ gives the approximation $g({fm(x0 + h)}) \approx {fm(v)}$. What is the value of $k$?"
    return it("difficult", "7.5", stem, (key, rf"One step gives ${fm(y0)} + {fm(h)}\cdot k\cdot({fm(g)}) = {fm(v)}$. Then $k = \dfrac{{{fm(v)} - {fm(y0)}}}{{{fm(h * g)}}} = {key}$."), w)
t75_findk.max = 4

CONC = [  # (latex of f, sympy f, kind)
    ("ky", None), ("a - y", None), ("x/y", None), ("-x/y", None)]
def t75_concavity(r):
    fam = r.choice(["exp", "relax", "hyper", "circle"])
    n = r.choice([2, 3, 4]); hh = r.choice([Fr(1, 2), Fr(1), Fr(1, 4)])
    y_ = Symbol("y_", real=True)
    if fam == "exp":
        k = r.choice([-3, -2, 2, 3, 1, -1]); fx = k * y; tex = rf"{'' if abs(k) == 1 else abs(k)}y".join(["-" if k < 0 else "", ""]); x0 = Fr(0); y0 = Fr(r.choice([1, 2, 3, 4]))
        tex = ("-" if k < 0 else "") + ("" if abs(k) == 1 else str(abs(k))) + "y"
    elif fam == "relax":
        a = r.choice([1, 2, 3, 4]); y0 = Fr(a + r.choice([-2, -1, 1, 2, 3])); x0 = Fr(0)
        if y0 == a or y0 <= 0: raise Skip("equilibrium")
        fx = a - y; tex = rf"{a} - y"
    elif fam == "hyper":
        x0 = Fr(r.choice([0, 1, 2, 3])); y0 = Fr(r.choice([1, 2, 3, 4, 5]))
        if y0 * y0 == x0 * x0: raise Skip("degenerate")
        fx = x / y; tex = r"\dfrac{x}{y}"
    else:
        x0 = Fr(r.choice([0, 1, 2])); y0 = Fr(r.choice([2, 3, 4, 5])); fx = -x / y; tex = r"-\dfrac{x}{y}"
    ff = lambdify((x, y), fx)
    xx_, yy_ = float(x0), float(y0)
    for _ in range(n):
        yy_ += float(hh) * ff(xx_, yy_); xx_ += float(hh)
        if yy_ <= 0.05: raise Skip("leaves positive values")
    if fam == "circle" and (float(x0) + n * float(hh)) ** 2 > 0.6 * (float(x0) ** 2 + float(y0) ** 2): raise Skip("near the circle's edge")
    y2 = diff(fx, x) + diff(fx, y) * fx
    s = simplify(y2.subs({x: Rational(x0.numerator, x0.denominator), y: Rational(y0.numerator, y0.denominator)}))
    if s == 0: raise Skip("flat")
    up = s > 0
    xe = x0 + n * hh
    key_t = ("less than" if up else "greater than", "up" if up else "down")
    def txt(rel, conc):
        return f"TEXT:The approximation is {rel} $g({fm(xe)})$ because the graph of $g$ is concave {conc} on the interval."
    cands = [(txt("greater than" if up else "less than", "up" if up else "down"), "Euler's method follows tangent lines. Where the graph is concave up, the tangent lines lie below it, so the approximation is too small; where it is concave down, the tangents lie above it. The relationship here is reversed."),
             (txt("less than" if up else "greater than", "down" if up else "up"), "The conclusion about the approximation is right for a graph with the other concavity, but the concavity here is the opposite."),
             (txt("greater than" if up else "less than", "down" if up else "up"), "Both the comparison and the concavity are reversed.")]
    key = txt(*key_t)
    stem = rf"Let $y = g(x)$ be the solution of $\dfrac{{dy}}{{dx}} = {tex}$ with $g({fm(x0)}) = {fm(y0)}$, and suppose $g(x) > 0$ on the interval. Euler's method with {n} steps of size {fm(hh)} is used to approximate $g({fm(xe)})$. Which statement is true?"
    sval = L(s) if s.is_Rational else ""
    return it("difficult", "7.5", stem, (key, rf"Differentiating, $\dfrac{{d^{{2}}y}}{{dx^{{2}}}} = {L(y2)}$ (using $\dfrac{{dy}}{{dx}} = {tex}$), which is {'positive' if up else 'negative'} at $({fm(x0)}, {fm(y0)})$ and keeps that sign on the interval. The graph is concave {'up' if up else 'down'}, so the tangent lines lie {'below' if up else 'above'} it and the approximation is {'less' if up else 'greater'} than the true value."), cands)
t75_concavity.max = 4

CF = [("\\sin x + y", lambda a, b: math.sin(a) + b), ("y\\cos x", lambda a, b: b * math.cos(a)), ("\\sqrt{x + y}", lambda a, b: math.sqrt(a + b)),
      ("e^{-x} - y", lambda a, b: math.exp(-a) - b), ("\\ln(x + y)", lambda a, b: math.log(a + b)), ("\\dfrac{x + y}{1 + x^{2}}", lambda a, b: (a + b) / (1 + a * a)),
      ("x e^{-y}", lambda a, b: a * math.exp(-b)), ("\\cos x - y^{2}", lambda a, b: math.cos(a) - b * b)]
def euler_f(f, x0, y0, h, n, mode="std"):
    xx, yy = x0, y0
    for _ in range(n):
        if mode == "std": yy = yy + h * f(xx, yy)
        elif mode == "noh": yy = yy + f(xx, yy)
        elif mode == "right": yy = yy + h * f(xx + h, yy)
        elif mode == "xfix": yy = yy + h * f(x0, yy)
        xx = xx + h
    return yy
def t75_calc(r):
    tex, f = r.choice(CF)
    x0 = r.choice([0, 1, 0.5, 2]); y0 = r.choice([1, 2, 3, 0.5, 1.5]); h = r.choice([0.5, 0.25, 0.2, 0.1, 1]); n = r.choice([3, 4, 5])
    try:
        vals = {m: euler_f(f, x0, y0, h, n, m) for m in ("std", "noh", "right", "xfix")}
        fewer = euler_f(f, x0, y0, h, n - 1); more = euler_f(f, x0, y0, h, n + 1)
    except (ValueError, ZeroDivisionError, OverflowError):
        raise Skip("domain")
    if max(abs(v) for v in list(vals.values()) + [fewer, more]) > 60: raise Skip("big")
    key = dec(vals["std"])
    cands = [(dec(fewer), f"This takes {n - 1} steps instead of {n}."),
             (dec(more), f"This takes {n + 1} steps instead of {n}."),
             (dec(vals["noh"]), f"This adds the slope at each step without multiplying by $h = {h:g}$."),
             (dec(vals["right"]), r"This uses the slope $f(x + h, y)$ at the right end of each step. Euler's method uses the slope at the left end."),
             (dec(vals["xfix"]), rf"This never updates $x$ in the slope, so every step uses the slope at $x = {x0:g}$.")]
    w = pick3(r, key, cands)
    xe = x0 + n * h
    stem = rf"Let $y = g(x)$ be the solution of $\dfrac{{dy}}{{dx}} = {tex}$ with $g({x0:g}) = {y0:g}$. Euler's method with {n} steps of size $h = {h:g}$ is used to approximate $g({xe:g})$. What is the approximation?"
    return it("moderate", "7.5", stem, (key, rf"Starting at $({x0:g}, {y0:g})$, each step adds $h\,f(x, y) = {h:g}\left({tex}\right)$ evaluated at the current point and then increases $x$ by ${h:g}$. After {n} steps, $y \approx {key}$."), w, calc=True)
t75_calc.max = 6

# ---------------------------------------------------------------- 7.9 logistic models
CTX = [("population of a species of fish in a lake", "years", "P"), ("population of deer in a wildlife preserve", "years", "P"),
       ("number of bacteria, in thousands, in a culture", "hours", "P"), ("population of a colony of seals on an island", "years", "P")]

def kfmt(k):
    k = Q(k)
    return fm(Fr(k.p, k.q))

def Mfrom(r):
    return r.choice([200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2400, 5000])

def t79_cap(r):
    form = r.choice(["std", "ab", "kmp"]); M = Mfrom(r)
    if form == "std":
        k = r.choice([Q(1, 5), Q(1, 4), Q(3, 10), Q(1, 10), Q(1, 2), Q(2, 5), Q(3, 20)])
        de = rf"\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left(1 - \dfrac{{P}}{{{M}}}\right)"
        cands = [(str(k if False else kfmt(k)), "This is the growth constant $k$, not the carrying capacity."),
                 (fw(Fr(M, 2)), "This is the population at which the growth rate is largest, half of the carrying capacity."),
                 (fw(Fr(M) * Fr(k.p, k.q)), r"This multiplies $k$ by the capacity. The carrying capacity is the value of $P$ that makes $1 - \dfrac{P}{" + str(M) + r"}$ equal to $0$."),
                 (fw(Fr(2 * M)), "This doubles the correct value.")]
        why = rf"The growth rate is $0$ when $1 - \dfrac{{P}}{{{M}}} = 0$, so $P = {M}$. In the form $kP\left(1 - \dfrac{{P}}{{M}}\right)$ the carrying capacity is $M = {M}$."
    elif form == "ab":
        b = r.choice([Q(1, 100), Q(1, 200), Q(1, 250), Q(1, 500), Q(1, 400), Q(1, 1000)])
        a = b * M
        de = rf"\dfrac{{dP}}{{dt}} = {kfmt(a)}P - {kfmt(b)}P^{{2}}"
        cands = [(fw(Fr(b.p, b.q) / Fr(a.p, a.q)), r"This is $\dfrac{b}{a}$, the reciprocal of the carrying capacity. The growth stops when $aP - bP^{2} = 0$, so $P = \dfrac{a}{b}$."),
                 (kfmt(a), r"This is the coefficient $a$. It is the growth rate for small populations, not the carrying capacity."),
                 (fw(Fr(M, 2)), "This is the population at which the growth rate is largest, half of the carrying capacity."),
                 (fw(Fr(a.p, a.q) * Fr(b.p, b.q)), r"This is the product $ab$. The carrying capacity is $\dfrac{a}{b}$.")]
        why = rf"Factor $\dfrac{{dP}}{{dt}} = P\left({kfmt(a)} - {kfmt(b)}P\right)$. The growth rate is $0$ when $P = \dfrac{{{kfmt(a)}}}{{{kfmt(b)}}} = {M}$."
    else:
        k = r.choice([Q(1, 5000), Q(1, 2500), Q(1, 4000), Q(1, 10000), Q(1, 2000), Q(3, 10000)])
        de = rf"\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left({M} - P\right)"
        cands = [(kfmt(k), "This is the constant $k$, not the carrying capacity."),
                 (fw(Fr(M, 2)), "This is the population at which the growth rate is largest, half of the carrying capacity."),
                 (fw(Fr(k.p, k.q) * M), r"This multiplies $k$ by $" + str(M) + r"$. The carrying capacity is the value of $P$ where the growth rate is $0$."),
                 (fw(Fr(2 * M)), "This doubles the correct value.")]
        why = rf"The growth rate is $0$ when ${M} - P = 0$, so the carrying capacity is $P = {M}$."
    key = str(M)
    w = pick3(r, key, cands)
    ctx = r.choice(CTX)
    stem = rf"The {ctx[0]} satisfies the logistic differential equation ${de}$, where $t$ is measured in {ctx[1]}. What is the carrying capacity?"
    return it("easy", "7.9", stem, (key, why), w)
t79_cap.max = 5

def t79_limit(r):
    M = Mfrom(r); k = r.choice([Q(1, 5), Q(1, 4), Q(3, 10), Q(1, 10), Q(1, 2), Q(2, 5)])
    P0 = r.choice([Q(M, 10), Q(M, 5), Q(M, 4), Q(M, 8), Q(3 * M, 2), Q(M, 20), 2 * M])
    P0 = Q(round(Q(P0)))
    ctx = r.choice(CTX)
    cands = [(fw(Fr(P0.p, P0.q)), "This is the initial population. The population changes with time, and the limit is the carrying capacity."),
             (r"\infty", "This treats the growth as exponential. The factor $1 - \\dfrac{P}{" + str(M) + r"}$ slows the growth to zero as $P$ approaches the carrying capacity."),
             ("0", "A positive population does not die out. The growth rate is positive for $0 < P < " + str(M) + r"$ and negative for $P > " + str(M) + r"$, so $P$ moves toward $" + str(M) + r"$."),
             (fw(Fr(M, 2)), "This is the population at which the growth rate is largest, not the limit."),
             (fw(Fr(k.p, k.q)), "This is the growth constant $k$.")]
    key = str(M)
    w = pick3(r, key, cands)
    stem = rf"The {ctx[0]} $P(t)$ satisfies $\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left(1 - \dfrac{{P}}{{{M}}}\right)$ with $P(0) = {P0}$. What is $\displaystyle\lim_{{t \to \infty}} P(t)$?"
    return it("easy" if P0 < M else "moderate", "7.9", stem, (key, rf"For a logistic equation with $P(0) > 0$, the solution approaches the carrying capacity ${M}$ whether $P(0)$ is below it or above it."), w)
t79_limit.max = 5

def t79_fastest(r):
    M = Mfrom(r); k = r.choice([Q(1, 5), Q(1, 4), Q(3, 10), Q(1, 10), Q(1, 2), Q(2, 5), Q(1, 20)])
    which = r.choice(["P", "rate"])
    ctx = r.choice(CTX)
    de = rf"\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left(1 - \dfrac{{P}}{{{M}}}\right)"
    kk = Fr(k.p, k.q)
    if which == "P":
        key = fm(Fr(M, 2))
        cands = [(str(M), "At the carrying capacity the growth rate is $0$."),
                 (fw(Fr(M, 4)), "This is a quarter of the carrying capacity. The rate $kP\\left(1 - \\dfrac{P}{M}\\right)$ is a parabola in $P$ with its vertex at $\\dfrac{M}{2}$."),
                 (fw(kk * M / 4), "This is the maximum value of the growth rate, not the population at which it occurs."),
                 (fw(Fr(2 * M, 3)), "The vertex of the parabola $kP - \\dfrac{k}{M}P^{2}$ is at $\\dfrac{M}{2}$, not $\\dfrac{2M}{3}$."),
                 ("0", "At $P = 0$ the growth rate is $0$.")]
        w = pick3(r, key, cands)
        stem = rf"The {ctx[0]} $P(t)$ satisfies ${de}$. For what value of $P$ is the population growing fastest?"
        return it("moderate", "7.9", stem, (key, rf"$\dfrac{{dP}}{{dt}} = {kfmt(k)}P - \dfrac{{{kfmt(k)}}}{{{M}}}P^{{2}}$ is a downward parabola in $P$ with zeros at $0$ and ${M}$, so its maximum is at the midpoint $P = {key}$."), w)
    key = fm(kk * M / 4)
    cands = [(fw(kk * M), r"This is $kM$. The maximum of $kP\left(1 - \dfrac{P}{M}\right)$ occurs at $P = \dfrac{M}{2}$, where the value is $\dfrac{kM}{4}$."),
             (fw(kk * M / 2), r"This is $\dfrac{kM}{2}$, which comes from using $P = \dfrac{M}{2}$ and forgetting the factor $\left(1 - \dfrac{P}{M}\right) = \dfrac{1}{2}$."),
             (fw(Fr(M, 2)), "This is the population at which the maximum occurs, not the maximum rate."),
             (fw(kk * M / 8), "This divides by $8$ where the maximum is $\\dfrac{kM}{4}$.")]
    w = pick3(r, key, cands)
    stem = rf"The {ctx[0]} $P(t)$ satisfies ${de}$. What is the maximum value of $\dfrac{{dP}}{{dt}}$?"
    return it("difficult", "7.9", stem, (key, rf"The rate is largest at $P = \dfrac{{{M}}}{{2}} = {fm(Fr(M, 2))}$, where $\dfrac{{dP}}{{dt}} = {kfmt(k)}\cdot{fm(Fr(M, 2))}\cdot\dfrac{{1}}{{2}} = {key}$."), w)
t79_fastest.max = 5

def sol_tex(M, A, k, wrong_sign=False):
    A = Q(A)
    ek = rf"e^{{{'' if wrong_sign else '-'}{kfmt(k)}t}}"
    den = "1" + (" + " if A > 0 else " - ") + ("" if abs(A) == 1 else L(abs(A))) + ek
    return rf"P(t) = \dfrac{{{M}}}{{{den}}}"

def t79_sol(r):
    M = r.choice([200, 400, 500, 600, 800, 1000, 1200, 2000]); k = r.choice([Q(1, 5), Q(1, 4), Q(3, 10), Q(1, 10), Q(1, 2), Q(2, 5)])
    div = [d for d in (10, 20, 25, 40, 50) if M % d == 0 and d != M]
    P0 = r.choice([M // d for d in div] + [M // 2, 2 * M]) if div else M // 2
    if P0 == M: raise Skip("equilibrium")
    A = Q(M - P0, P0)
    ctx = r.choice(CTX)
    cands = [(sol_tex(M, Q(P0, M - P0) if M != P0 else 1, k), r"This takes $A = \dfrac{P_0}{M - P_0}$, the reciprocal of the correct constant."),
             (sol_tex(M, Q(M, P0), k), r"This takes $A = \dfrac{M}{P_0}$ and misses the $-1$. At $t = 0$ it gives $P(0) = \dfrac{M}{1 + M/P_0} \ne P_0$."),
             (sol_tex(M, A, k, True), rf"The exponent should be $-{kfmt(k)}t$. With $e^{{{kfmt(k)}t}}$ the denominator grows and the population heads to $0$."),
             (sol_tex(M, Q(M - P0, M), k), r"This takes $A = \dfrac{M - P_0}{M}$, dividing by $M$ where the formula divides by $P_0$."),
             (sol_tex(M, A, Q(k) / M), r"This uses $\dfrac{k}{M}$ in the exponent, which is the coefficient of $P^{2}$ in the expanded equation. The exponent is $-kt$.")]
    key = sol_tex(M, A, k)
    w = pick3(r, key, cands)
    de = rf"\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left(1 - \dfrac{{P}}{{{M}}}\right)"
    stem = rf"The {ctx[0]} $P(t)$ satisfies ${de}$ with $P(0) = {P0}$. Which of the following is the solution?"
    return it("difficult", "7.9", stem, (key, rf"The general solution is $P(t) = \dfrac{{M}}{{1 + Ae^{{-kt}}}}$ with $M = {M}$ and $k = {kfmt(k)}$. At $t = 0$, $\dfrac{{{M}}}{{1 + A}} = {P0}$, so $A = \dfrac{{{M} - {P0}}}{{{P0}}} = {L(A)}$."), w)
t79_sol.max = 5

def t79_rate(r):
    M = r.choice([200, 400, 500, 800, 1000, 1200, 2000]); k = r.choice([Q(1, 5), Q(1, 4), Q(3, 10), Q(1, 10), Q(1, 2), Q(2, 5), Q(1, 20)])
    f = r.choice([Q(1, 4), Q(1, 5), Q(1, 2), Q(3, 4), Q(3, 5), Q(1, 10), Q(2, 5)]); P1 = f * M
    kk = Fr(k.p, k.q); P1f = Fr(P1.p, P1.q)
    if not P1.is_integer: raise Skip("non-integer")
    key_v = kk * P1f * (1 - P1f / M)
    ctx = r.choice(CTX)
    cands = [(fw(kk * P1f), r"This is $kP$ and leaves out the factor $\left(1 - \dfrac{P}{M}\right)$."),
             (fw(kk * (1 - P1f / M)), r"This is $k\left(1 - \dfrac{P}{M}\right)$ and leaves out the factor $P$."),
             (fw(P1f * (1 - P1f / M)), "This leaves out the constant $k$."),
             (fw(kk * P1f * (1 - M / P1f)), r"This inverts the ratio and uses $1 - \dfrac{M}{P}$ in place of $1 - \dfrac{P}{M}$."),
             (fw(kk * P1f * (1 + P1f / M)), "This adds $\\dfrac{P}{M}$ where the equation subtracts it.")]
    key = fm(key_v)
    w = pick3(r, key, cands)
    stem = rf"The {ctx[0]} $P(t)$ satisfies $\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left(1 - \dfrac{{P}}{{{M}}}\right)$. At the moment when $P = {fm(P1f)}$, what is the value of $\dfrac{{dP}}{{dt}}$?"
    return it("easy", "7.9", stem, (key, rf"$\dfrac{{dP}}{{dt}} = {kfmt(k)}\cdot{fm(P1f)}\left(1 - \dfrac{{{fm(P1f)}}}{{{M}}}\right) = {key}$."), w)
t79_rate.max = 5

def t79_concavity(r):
    M = Mfrom(r); kind = r.choice(["down", "up"])
    ctx = r.choice(CTX); k = r.choice([Q(1, 5), Q(1, 4), Q(3, 10), Q(1, 10), Q(2, 5)])
    P0 = r.choice([Q(M, 10), Q(M, 5), Q(M, 8), Q(M, 20)]); P0 = Q(round(P0))
    h = fm(Fr(M, 2))
    iv = lambda a, b: rf"{a} < P < {b}"
    right = iv(h, M) if kind == "down" else iv(0, h)
    other = iv(0, h) if kind == "down" else iv(h, M)
    cands = [(other, "These are the values for the opposite concavity. Concavity changes at $P = \\dfrac{M}{2}$, where the growth rate is at its maximum."),
             (iv(0, M), "The concavity does not stay the same across the whole range. It changes at $P = \\dfrac{M}{2}$."),
             (rf"P > {M}", rf"This is outside the range of the solution, since $P(0) = {P0}$ is below the carrying capacity and $P$ stays below ${M}$."),
             (iv(fw(Fr(M, 4)), fm(Fr(3 * M, 4))), "The concavity changes at $P = \\dfrac{M}{2}$, not at $\\dfrac{M}{4}$ and $\\dfrac{3M}{4}$.")]
    w = pick3(r, right, cands)
    stem = rf"The {ctx[0]} $P(t)$ satisfies $\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left(1 - \dfrac{{P}}{{{M}}}\right)$ with $P(0) = {P0}$. For which values of $P$ is the graph of $P$ as a function of $t$ concave {kind}?"
    sign = "negative" if kind == "down" else "positive"
    return it("difficult", "7.9", stem, (right, rf"The rate $\dfrac{{dP}}{{dt}}$ increases while $P < {h}$, so the graph is concave up there, and decreases for ${h} < P < {M}$, so the graph is concave down there. Concave {kind} corresponds to ${right}$."), w)
t79_concavity.max = 5

def t79_setup(r):
    M = Mfrom(r); ctx = r.choice(CTX)
    cands = [(rf"\dfrac{{dP}}{{dt}} = kP\left({M} - P\right)", ""),
             (rf"\dfrac{{dP}}{{dt}} = k\left({M} - P\right)", rf"This is proportional to ${M} - P$ alone. The rate must also be proportional to $P$."),
             (rf"\dfrac{{dP}}{{dt}} = kP", rf"This is exponential growth. It has no factor of ${M} - P$ to limit the growth."),
             (rf"\dfrac{{dP}}{{dt}} = \dfrac{{kP}}{{{M} - P}}", rf"This divides by ${M} - P$, so the rate is inversely proportional to ${M} - P$ instead of proportional to it."),
             (rf"\dfrac{{dP}}{{dt}} = kP\left({M} + P\right)", rf"This uses ${M} + P$. The growth should slow down as $P$ approaches ${M}$, so the factor is ${M} - P$.")]
    key = cands[0][0]
    w = pick3(r, key, cands[1:])
    stem = rf"The rate of change of the {ctx[0]} $P$ with respect to time is jointly proportional to $P$ and to ${M} - P$, where $k$ is the constant of proportionality. Which differential equation models this?"
    return it("easy", "7.9", stem, (key, rf"Jointly proportional to $P$ and ${M} - P$ means a constant times the product $P\left({M} - P\right)$."), w)
t79_setup.max = 1

def t79_behavior(r):
    M = Mfrom(r); k = r.choice([Q(1, 5), Q(1, 4), Q(3, 10), Q(1, 10), Q(2, 5)]); ctx = r.choice(CTX)
    below = r.random() < 0.5
    P0 = r.choice([Q(M, 10), Q(M, 5), Q(M, 4)]) if below else r.choice([Q(3 * M, 2), 2 * M, Q(5 * M, 4)])
    P0 = Q(round(P0))
    if below:
        key = f"TEXT:$P(t)$ is increasing and approaches ${M}$."
        cands = [(f"TEXT:$P(t)$ is decreasing and approaches ${M}$.", rf"The rate is positive for $0 < P < {M}$, so $P$ increases."),
                 (f"TEXT:$P(t)$ is increasing and grows without bound.", "The factor $1 - \\dfrac{P}{M}$ approaches $0$, so the growth levels off at the carrying capacity."),
                 (f"TEXT:$P(t)$ is decreasing and approaches $0$.", rf"The rate is positive for $0 < P < {M}$, so $P$ increases toward ${M}$.")]
        why = rf"At $P = {P0} < {M}$, $\dfrac{{dP}}{{dt}} > 0$, so $P$ increases. It levels off at the carrying capacity ${M}$."
    else:
        key = f"TEXT:$P(t)$ is decreasing and approaches ${M}$."
        cands = [(f"TEXT:$P(t)$ is increasing and approaches ${M}$.", rf"For $P > {M}$ the factor $1 - \dfrac{{P}}{{{M}}}$ is negative, so $\dfrac{{dP}}{{dt}} < 0$."),
                 (f"TEXT:$P(t)$ is increasing and grows without bound.", rf"For $P > {M}$ the factor $1 - \dfrac{{P}}{{{M}}}$ is negative, so the population decreases."),
                 (f"TEXT:$P(t)$ is decreasing and approaches $0$.", rf"The population decreases only until it reaches the carrying capacity ${M}$, where $\dfrac{{dP}}{{dt}} = 0$.")]
        why = rf"At $P = {P0} > {M}$, $\dfrac{{dP}}{{dt}} < 0$, so $P$ decreases. It levels off at the carrying capacity ${M}$."
    stem = rf"The {ctx[0]} $P(t)$ satisfies $\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left(1 - \dfrac{{P}}{{{M}}}\right)$ with $P(0) = {P0}$. Which statement about $P(t)$ is true for $t > 0$?"
    return it("moderate", "7.9", stem, (key, why), cands)
t79_behavior.max = 5

def t79_calc_value(r):
    M = r.choice([400, 500, 800, 1000, 1200, 2000]); k = r.choice([Q(1, 5), Q(1, 4), Q(3, 10), Q(1, 10), Q(2, 5), Q(1, 2)])
    P0 = r.choice([M // 20, M // 10, M // 8, M // 5, M // 4]); t1 = r.choice([2, 3, 4, 5, 6, 8, 10])
    ctx = r.choice(CTX); kf = float(k)
    A = (M - P0) / P0
    val = lambda A_, kk_, s=-1: M / (1 + A_ * math.exp(s * kk_ * t1))
    key_v = val(A, kf)
    cands = [(dec(val(A, kf, 1)), r"This uses $e^{kt}$ in the denominator in place of $e^{-kt}$."),
             (dec(val(M / P0, kf)), r"This uses $A = \dfrac{M}{P_0}$ in place of $\dfrac{M - P_0}{P_0}$."),
             (dec(P0 * math.exp(kf * t1)), r"This uses exponential growth, $P_0e^{kt}$, which ignores the carrying capacity."),
             (dec(val(P0 / (M - P0), kf)), r"This uses $A = \dfrac{P_0}{M - P_0}$, the reciprocal of the correct constant."),
             (dec(M / (1 + A * math.exp(-kf * t1 * M))) if False else dec(val(A, kf * 2)), "This doubles the growth constant in the exponent.")]
    key = dec(key_v)
    w = pick3(r, key, cands)
    stem = rf"The {ctx[0]} $P(t)$ satisfies $\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left(1 - \dfrac{{P}}{{{M}}}\right)$ with $P(0) = {P0}$, where $t$ is measured in {ctx[1]}. What is $P({t1})$?"
    return it("moderate", "7.9", stem, (key, rf"The solution is $P(t) = \dfrac{{{M}}}{{1 + Ae^{{-{kfmt(k)}t}}}}$ with $A = \dfrac{{{M} - {P0}}}{{{P0}}} = {L(Q(M - P0, P0))}$. Then $P({t1}) = \dfrac{{{M}}}{{1 + {L(Q(M - P0, P0))}e^{{-{kfmt(k * t1)}}}}} = {key}$."), w, calc=True)
t79_calc_value.max = 5

def t79_calc_time(r):
    M = r.choice([400, 500, 800, 1000, 1200, 2000]); k = r.choice([Q(1, 5), Q(1, 4), Q(3, 10), Q(1, 10), Q(2, 5), Q(1, 2)])
    P0 = r.choice([M // 20, M // 10, M // 8, M // 5]); frac = r.choice([Q(1, 2), Q(3, 5), Q(3, 4), Q(2, 3), Q(9, 10)])
    P1 = M * frac
    if not (P1 > P0 and P1.is_integer): raise Skip("below start")
    ctx = r.choice(CTX); kf = float(k); A = (M - P0) / P0; P1 = float(P1)
    key_v = math.log(A * P1 / (M - P1)) / kf
    cands = [(dec(math.log(P1 / (M - P1)) / kf), "This leaves the factor $A$ out of the logarithm."),
             (dec(math.log(A * P1 / (M - P1))), "This does not divide by $k$."),
             (dec(math.log(A * (M - P1) / P1) / kf) if A * (M - P1) / P1 > 0 else dec(-1), r"This inverts the ratio inside the logarithm, using $\dfrac{M - P}{P}$ where the solution gives $\dfrac{P}{M - P}$ ."),
             (dec(math.log(P1 / P0) / kf), "This uses exponential growth, $P = P_0e^{kt}$, which ignores the carrying capacity."),
             (dec(math.log(A * P1 / (M - P1)) * kf), "This multiplies by $k$ where it should divide by $k$.")]
    key = dec(key_v)
    if key_v <= 0: raise Skip("neg")
    w = pick3(r, key, cands)
    stem = rf"The {ctx[0]} $P(t)$ satisfies $\dfrac{{dP}}{{dt}} = {kfmt(k)}P\left(1 - \dfrac{{P}}{{{M}}}\right)$ with $P(0) = {P0}$, where $t$ is measured in {ctx[1]}. At what time $t$ does $P(t) = {fm(Fr(int(P1)))}$?"
    return it("difficult", "7.9", stem, (key, rf"With $P(t) = \dfrac{{{M}}}{{1 + Ae^{{-{kfmt(k)}t}}}}$ and $A = {L(Q(M - P0, P0))}$, setting $P = {int(P1)}$ gives $e^{{-{kfmt(k)}t}} = \dfrac{{{M} - {int(P1)}}}{{{L(Q(M - P0, P0))}\cdot{int(P1)}}}$, so $t = \dfrac{{1}}{{{kfmt(k)}}}\ln\left(\dfrac{{{L(Q(M - P0, P0))}\cdot{int(P1)}}}{{{M} - {int(P1)}}}\right) = {key}$."), w, calc=True)
t79_calc_time.max = 5

TEMPLATES = {
    "7.5": [t75_one, t75_steps, t75_nsteps, t75_slope2, t75_findk, t75_concavity, t75_calc],
    "7.9": [t79_cap, t79_limit, t79_fastest, t79_sol, t79_rate, t79_concavity, t79_setup, t79_behavior, t79_calc_value, t79_calc_time],
}
