"""Unit 8 BC topic: 8.13 arc length of a smooth planar curve and distance traveled.
Every key and wrong choice is computed; every item carries a difficulty."""
import core
from core import *
from sympy import Rational as Q, Integral, lambdify, Symbol, atan
import mpmath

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

def dec(v):
    return f"{float(v):.3f}"

def qn(f, a, b):
    """Numerical integral of a sympy expression in x or t over [a, b]."""
    fn = lambdify(x if x in f.free_symbols or t not in f.free_symbols else t, f, "mpmath")
    return mpmath.quad(fn, [a, b])

def qt(f, a, b):
    fn = lambdify(t, f, "mpmath")
    return mpmath.quad(fn, [a, b])

def cof(v):
    return "" if v == 1 else L(v)

def ex(v):
    return L(simplify(v))

# ---------------------------------------------------------------- exact arc length with a perfect square
def t813_exact(r):
    n = r.choice([1, 2, 2, 3]); b = r.choice([2, 2, 3, 4])
    if n == 1:
        f = x ** 2 / 4 - log(x) / 2
    else:
        f = x ** (n + 1) / (2 * (n + 1)) + x ** (1 - n) / (2 * (n - 1))
    fp = diff(f, x)
    g = (x ** n + x ** (-n)) / 2           # sqrt(1 + f'^2)
    assert simplify(1 + fp ** 2 - g ** 2) == 0
    key_v = integrate(g, (x, 1, b)); key = ex(key_v)
    tex = L(f).replace(r"\log", r"\ln")
    cands = [(ex(integrate(1 + fp ** 2, (x, 1, b))), r"This integrates $1 + \left(f'(x)\right)^{2}$ without the square root."),
             (ex(integrate(fp, (x, 1, b))), r"This integrates $f'(x)$ alone, which is the change in $y$, " + "$f(" + str(b) + r") - f(1)$, not the length of the curve."),
             (ex(integrate(fp, (x, 1, b)) + (b - 1)), r"This adds the horizontal run, $" + str(b - 1) + r"$, to the vertical change. The length is the integral of $\sqrt{1 + \left(f'(x)\right)^{2}}$, not the sum of a horizontal run and a vertical change."),
             (ex(integrate(fp ** 2, (x, 1, b))), r"This integrates $\left(f'(x)\right)^{2}$ and leaves out the $1$ and the square root.")]
    w = pick3(r, key, cands)
    stem = rf"What is the length of the curve $y = {tex}$ from $x = 1$ to $x = {b}$?"
    fps = L(fp).replace(r"\log", r"\ln")
    return it("difficult", "8.13", stem, (key, rf"Here $f'(x) = {fps}$, and $1 + \left(f'(x)\right)^{{2}} = \left({L(g)}\right)^{{2}}$. The length is $\displaystyle\int_1^{{{b}}} \left({L(g)}\right)dx = {key}$."), w)
t813_exact.max = 5

def t813_fromderiv(r):
    kind = r.choice(["x", "x2", "2x", "x3", "ex"])
    a = r.choice([1, 1, 2]); b = a + r.choice([1, 2, 3])
    if kind == "x":
        g, dtex = x, r"\sqrt{x^{2} - 1}"
    elif kind == "x2":
        g, dtex = x ** 2, r"\sqrt{x^{4} - 1}"
    elif kind == "2x":
        g, dtex = 2 * x, r"\sqrt{4x^{2} - 1}"
    elif kind == "x3":
        g, dtex = x ** 3, r"\sqrt{x^{6} - 1}"
    else:
        g, dtex = exp(x), r"\sqrt{e^{2x} - 1}"
        a = r.choice([1, 2]); b = a + r.choice([1, 2])
    G = integrate(g, x)
    key = ex(G.subs(x, b) - G.subs(x, a))
    cands = [(ex(integrate(g ** 2, (x, a, b))), r"This integrates $1 + \left(\dfrac{dy}{dx}\right)^{2} = " + L(g ** 2) + r"$ without the square root."),
             (ex(integrate(g ** 2 - 1, (x, a, b))), r"This integrates $\left(\dfrac{dy}{dx}\right)^{2}$ and leaves out the $1$ under the root and the root itself."),
             (ex(G.subs(x, b)), r"This evaluates the antiderivative at the upper limit only and never subtracts its value at $x = " + str(a) + r"$."),
             (ex(g.subs(x, b) - g.subs(x, a)), r"This subtracts the values of $\sqrt{1 + \left(\dfrac{dy}{dx}\right)^{2}}$ at the endpoints instead of integrating it.")]
    w = pick3(r, key, cands)
    stem = rf"A curve $y = f(x)$ has $\dfrac{{dy}}{{dx}} = {dtex}$ for $x \ge 1$. What is the length of the curve from $x = {a}$ to $x = {b}$?"
    return it("moderate", "8.13", stem, (key, rf"$1 + \left(\dfrac{{dy}}{{dx}}\right)^{{2}} = {L(g ** 2)}$, so $\sqrt{{1 + \left(\dfrac{{dy}}{{dx}}\right)^{{2}}}} = {L(g)}$ for $x \ge 1$. The length is $\displaystyle\int_{{{a}}}^{{{b}}} {L(g)}\,dx = {key}$."), w)
t813_fromderiv.max = 5

# ---------------------------------------------------------------- setup of the arc length integral
SETUPF = [(exp(2 * x), 0, 1), (log(x), 1, 3), (sin(x), 0, pi), (x ** 3, 0, 2), (sqrt(x), 1, 4), (cos(2 * x), 0, pi / 2), (x ** 2 + 1, 0, 3), (exp(-x), 0, 2),
          (tan(x), 0, pi / 4), (x ** 4, 1, 2), (x * exp(x), 0, 1), (2 * sin(3 * x), 0, 1), (log(x ** 2 + 1), 0, 2), (x ** Rational(3, 2), 1, 4)]
def t813_setup(r):
    f, a, b = r.choice(SETUPF)
    c = r.choice([1, 1, 2, 3])
    f = f if c == 1 else c * f
    fp = diff(f, x)
    I = lambda body: rf"\int_{{{L(a)}}}^{{{L(b)}}} {body}\,dx"
    ftex = L(f).replace(r"\log", r"\ln")
    key = I(rf"\sqrt{{1 + \left({L(fp)}\right)^{{2}}}}")
    cands = [(I(rf"\sqrt{{1 + \left({ftex}\right)^{{2}}}}"), r"This puts $f(x)$ under the root where the formula uses the derivative $f'(x)$."),
             (I(rf"1 + \left({L(fp)}\right)^{{2}}"), r"This leaves out the square root."),
             (I(rf"\sqrt{{\left({L(fp)}\right)^{{2}}}}"), r"This leaves out the $1$ under the root. That integral is the total change in $y$ (when $f'$ keeps its sign), not the length."),
             (rf"\pi" + I(rf"\left({ftex}\right)^{{2}}"), r"This is a volume integral (disks about the $x$-axis), not an arc length.")]
    fpl = lambdify(x, fp, "mpmath")
    if min(1 + fpl(float(a) + (float(b) - float(a)) * i / 40) for i in range(41)) > 0:
        cands.append((I(rf"\sqrt{{1 + {L(fp)}}}"), r"This does not square the derivative."))
    w = pick3(r, key, [c_ for c_ in cands])
    stem = rf"Which of the following integrals gives the length of the curve $y = {ftex}$ from $x = {L(a)}$ to $x = {L(b)}$?"
    return it("easy", "8.13", stem, (key, rf"The length of $y = f(x)$ from $x = a$ to $x = b$ is $\displaystyle\int_a^b \sqrt{{1 + \left(f'(x)\right)^{{2}}}}\,dx$. Here $f'(x) = {L(fp)}$."), w)
t813_setup.max = 6

# ---------------------------------------------------------------- calculator: arc length of a graph
CALCF = [(sin(x), 0, pi, r"\sin x"), (x ** 2, 0, 2, r"x^{2}"), (exp(x), 0, 1, r"e^{x}"), (log(x), 1, 4, r"\ln x"), (x ** 3 / 3, 0, 2, r"\dfrac{x^{3}}{3}"), (cos(x) + x / 2, 0, 3, r"\cos x + \dfrac{x}{2}"),
         (sqrt(x), 1, 5, r"\sqrt{x}"), (exp(-x / 2) * 3, 0, 3, r"3e^{-x/2}"), (x * sin(x), 0, 3, r"x\sin x"), (2 * cos(x), 0, 2, r"2\cos x"), (x ** 2 - 2 * x, 0, 3, r"x^{2} - 2x"), (atan(x), 0, 3, r"\arctan x")]
def t813_calc(r):
    f, a, b, tex = r.choice(CALCF)
    s = r.choice([1, 1, 2, 3]) if tex in ("x^{2}", "e^{x}", r"\sin x") else 1
    f = s * f; tex = (str(s) if s != 1 else "") + tex
    fp = diff(f, x)
    fl = lambdify(x, f, "mpmath"); fpl = lambdify(x, fp, "mpmath")
    an, bn = float(a), float(b)
    key_v = mpmath.quad(lambda u: mpmath.sqrt(1 + fpl(u) ** 2), [an, bn])
    cands = [(dec(mpmath.quad(lambda u: 1 + fpl(u) ** 2, [an, bn])), r"This integrates $1 + \left(f'(x)\right)^{2}$ without the square root."),
             (dec(mpmath.quad(lambda u: mpmath.sqrt(1 + fl(u) ** 2), [an, bn])), r"This uses $f(x)$ in place of $f'(x)$ under the root."),
             (dec(abs(fl(bn) - fl(an))), r"This is the change in $y$ between the endpoints, which ignores the horizontal motion."),
             (dec(mpmath.sqrt((bn - an) ** 2 + (fl(bn) - fl(an)) ** 2)), r"This is the straight-line distance between the endpoints. The curve is longer than the chord joining them."),
             (dec(mpmath.quad(lambda u: abs(fpl(u)), [an, bn])), r"This integrates $\left|f'(x)\right|$ and leaves out the $1$ under the root.")]
    if min(1 + fpl(u) for u in [an + (bn - an) * i / 20 for i in range(21)]) > 0:
        cands.append((dec(mpmath.quad(lambda u: mpmath.sqrt(1 + fpl(u)), [an, bn])), r"This does not square the derivative inside the root."))
    key = dec(key_v)
    w = pick3(r, key, cands)
    stem = rf"What is the length of the curve $y = {tex}$ from $x = {L(a)}$ to $x = {L(b)}$?"
    return it("moderate", "8.13", stem, (key, rf"The length is $\displaystyle\int_{{{L(a)}}}^{{{L(b)}}} \sqrt{{1 + \left({L(fp)}\right)^{{2}}}}\,dx = {key}$."), w, calc=True)
t813_calc.max = 5

# ---------------------------------------------------------------- distance traveled by a particle in the plane
PARAM = [(t ** 2, t ** 3 / 3, 0, 2, r"t^{2}", r"\dfrac{t^{3}}{3}"), (2 * cos(t), 3 * sin(t), 0, pi, r"2\cos t", r"3\sin t"), (t - sin(t), 1 - cos(t), 0, 2 * pi, r"t - \sin t", r"1 - \cos t"),
         (exp(t) * cos(t), exp(t) * sin(t), 0, 2, r"e^{t}\cos t", r"e^{t}\sin t"), (t ** 3, t ** 2, 0, 2, r"t^{3}", r"t^{2}"), (sin(2 * t), cos(3 * t), 0, 3, r"\sin 2t", r"\cos 3t"),
         (3 * t, t ** 2 - 4 * t, 0, 4, r"3t", r"t^{2} - 4t"), (t * cos(t), t * sin(t), 0, 3, r"t\cos t", r"t\sin t"), (exp(-t) + t, 2 * t - t ** 2 / 2, 0, 3, r"e^{-t} + t", r"2t - \dfrac{t^{2}}{2}"),
         (4 * cos(t), 4 * sin(t), 0, 2, r"4\cos t", r"4\sin t"), (t ** 2, 2 * t, 0, 3, r"t^{2}", r"2t")]
def t813_dist(r):
    xf, yf, a, b, xt, yt = r.choice(PARAM)
    b = b * r.choice([1, 1, Q(1, 2)])
    xp, yp = diff(xf, t), diff(yf, t)
    X = lambdify(t, xf, "mpmath"); Y = lambdify(t, yf, "mpmath"); XP = lambdify(t, xp, "mpmath"); YP = lambdify(t, yp, "mpmath")
    an, bn = float(a), float(b)
    key_v = mpmath.quad(lambda u: mpmath.sqrt(XP(u) ** 2 + YP(u) ** 2), [an, bn])
    cands = [(dec(mpmath.quad(lambda u: XP(u) ** 2 + YP(u) ** 2, [an, bn])), r"This integrates $\left(x'(t)\right)^{2} + \left(y'(t)\right)^{2}$ without the square root."),
             (dec(mpmath.sqrt((X(bn) - X(an)) ** 2 + (Y(bn) - Y(an)) ** 2)), r"This is the straight-line distance between the starting and ending positions, not the length of the path."),
             (dec(mpmath.quad(lambda u: mpmath.sqrt(X(u) ** 2 + Y(u) ** 2), [an, bn])), r"This integrates the distance from the origin, $\sqrt{x(t)^{2} + y(t)^{2}}$, using the position instead of the velocity."),
             (dec(mpmath.quad(lambda u: abs(XP(u)) + abs(YP(u)), [an, bn])), r"This integrates $\left|x'(t)\right| + \left|y'(t)\right|$, which adds the horizontal and vertical speeds instead of combining them with the Pythagorean theorem."),
             (dec(mpmath.sqrt(XP(bn) ** 2 + YP(bn) ** 2)), r"This is the speed at $t = " + L(b) + r"$, not the distance traveled.")]
    key = dec(key_v)
    w = pick3(r, key, cands)
    stem = rf"A particle moves in the $xy$-plane so that its position at time $t$ is $(x(t), y(t))$, where $x(t) = {xt}$ and $y(t) = {yt}$. What is the total distance the particle travels from $t = {L(a)}$ to $t = {L(b)}$?"
    return it("moderate", "8.13", stem, (key, rf"The distance traveled is $\displaystyle\int_{{{L(a)}}}^{{{L(b)}}} \sqrt{{\left(x'(t)\right)^{{2}} + \left(y'(t)\right)^{{2}}}}\,dt$ with $x'(t) = {L(xp)}$ and $y'(t) = {L(yp)}$, which equals ${key}$."), w, calc=True)
t813_dist.max = 6

def t813_distexact(r):
    c = r.choice([1, 2, 3, 6]); T2 = r.choice([3, 8, 15, 24]); T = sqrt(T2)
    xf, yf = c * t ** 2 / 2, c * t ** 3 / 3
    xp, yp = diff(xf, t), diff(yf, t)
    key_v = integrate(sqrt(1 + t ** 2) * c * t, (t, 0, T)); key = ex(key_v)
    cands = [(ex(integrate(xp ** 2 + yp ** 2, (t, 0, T))), r"This integrates $\left(x'(t)\right)^{2} + \left(y'(t)\right)^{2}$ without the square root."),
             (ex(xf.subs(t, T)), r"This is the horizontal distance only, $x(T) - x(0)$. The particle also moves vertically."),
             (ex(sqrt(xf.subs(t, T) ** 2 + yf.subs(t, T) ** 2)), r"This is the straight-line distance from the starting point to the ending point, not the length of the path."),
             (ex(c * ((1 + T2) ** Rational(3, 2) - 1)), r"The antiderivative of $ct\sqrt{1 + t^{2}}$ is $\dfrac{c}{3}\left(1 + t^{2}\right)^{3/2}$. This leaves out the factor $\dfrac{1}{3}$."),
             (ex(c * T * sqrt(1 + T2)), r"This is the speed at $t = \sqrt{" + str(T2) + r"}$ times the time, which treats the speed as constant."),]
    w = pick3(r, key, cands)
    stem = rf"A particle moves in the $xy$-plane so that its position at time $t \ge 0$ is $x(t) = {cof(Rational(c, 2))}t^{{2}}$, $y(t) = {cof(Rational(c, 3))}t^{{3}}$. What is the distance traveled by the particle from $t = 0$ to $t = \sqrt{{{T2}}}$?"
    return it("difficult", "8.13", stem, (key, rf"$x'(t) = {L(xp)}$ and $y'(t) = {L(yp)}$, so the speed is $\sqrt{{{L(xp ** 2)} + {L(yp ** 2)}}} = {c}t\sqrt{{1 + t^{{2}}}}$. Then $\displaystyle\int_0^{{\sqrt{{{T2}}}}} {c}t\sqrt{{1 + t^{{2}}}}\,dt = \dfrac{{{c}}}{{3}}\left(1 + t^{{2}}\right)^{{3/2}}\Big|_0^{{\sqrt{{{T2}}}}} = {key}$."), w)
t813_distexact.max = 5

def t813_meaning(r):
    kind = r.choice(["arc", "dist", "arc2"])
    a = r.choice([0, 1, 2]); b = a + r.choice([2, 3, 4])
    if kind in ("arc", "arc2"):
        e = rf"\int_{{{a}}}^{{{b}}} \sqrt{{1 + \left(f'(x)\right)^{{2}}}}\,dx"
        stem = rf"Let $f$ be a function with a continuous derivative on $[{a}, {b}]$. What does ${e}$ represent?"
        key = f"TEXT:The length of the graph of $y = f(x)$ from $x = {a}$ to $x = {b}$."
        cands = [(f"TEXT:The area of the region between the graph of $f$ and the $x$-axis from $x = {a}$ to $x = {b}$.", "The area under the graph is $\\int_a^b f(x)\\,dx$. The square root of $1 + (f')^{2}$ measures a small piece of the curve's length."),
                 (f"TEXT:The change in the value of $f$ from $x = {a}$ to $x = {b}$.", "The change in $f$ is $\\int_a^b f'(x)\\,dx$, which does not include the horizontal motion."),
                 (f"TEXT:The straight-line distance between the points $({a}, f({a}))$ and $({b}, f({b}))$.", "The straight-line distance comes from the distance formula, not from an integral. The integral adds up the lengths of small pieces of the curve, which is more than the chord unless the graph is a line."),
                 (f"TEXT:The average value of the slope of the graph of $f$ on $[{a}, {b}]$.", "The average value of $f'$ is $\\dfrac{1}{b - a}\\int_a^b f'(x)\\,dx$.")]
        why = r"A small piece of the curve has length $\sqrt{(dx)^{2} + (dy)^{2}} = \sqrt{1 + \left(f'(x)\right)^{2}}\,dx$. Adding these pieces gives the length of the curve."
        diff_ = "easy"
    else:
        e = rf"\int_{{{a}}}^{{{b}}} \sqrt{{\left(x'(t)\right)^{{2}} + \left(y'(t)\right)^{{2}}}}\,dt"
        stem = rf"A particle moves in the $xy$-plane with position $(x(t), y(t))$ at time $t$, where $x$ and $y$ have continuous derivatives. What does ${e}$ represent?"
        key = f"TEXT:The total distance the particle travels from $t = {a}$ to $t = {b}$."
        cands = [(f"TEXT:The displacement of the particle from $t = {a}$ to $t = {b}$.", "The displacement is the straight-line change in position. The integral of speed counts the full path."),
                 (f"TEXT:The speed of the particle at $t = {b}$.", "The speed at one instant is $\\sqrt{(x')^{2} + (y')^{2}}$ without an integral."),
                 (f"TEXT:The average speed of the particle on the interval $[{a}, {b}]$.", f"The average speed divides this integral by the length of the interval, ${b - a}$."),
                 (f"TEXT:The distance of the particle from the origin at $t = {b}$.", "The distance from the origin is $\\sqrt{x(t)^{2} + y(t)^{2}}$ evaluated at one time.")]
        why = r"The speed is $\sqrt{\left(x'(t)\right)^{2} + \left(y'(t)\right)^{2}}$, and integrating the speed over a time interval gives the total distance traveled."
        diff_ = "easy"
    w = pick3(r, key, cands)
    return it(diff_, "8.13", stem, (key, why), w)
t813_meaning.max = 3

TEMPLATES = {
    "8.13": [t813_exact, t813_fromderiv, t813_setup, t813_calc, t813_dist, t813_distexact, t813_meaning],
}
