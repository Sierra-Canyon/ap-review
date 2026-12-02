"""Unit 9, Parametric Equations, Polar Coordinates, and Vector-Valued Functions (AP Calculus BC).
Every key and wrong choice is computed; every item carries a difficulty."""
import re
import core
from core import *
from sympy import lambdify, Symbol, Rational, sqrt, sin, cos, tan, cot, sec, csc, exp, log, pi, simplify, diff, integrate, Integral, together, cancel, expand, factor, N, asin, atan, Abs
from mpmath import mp, quad, findroot, mpf
mp.dps = 30

th = Symbol("theta", real=True)
SQ3 = sqrt(3)

def it(diff_, *a, **k):
    d = item(*a, **k); d["difficulty"] = diff_; return d

# ------------------------------------------------------------------ helpers
def Lt(e):
    """L() with single-letter trig arguments written without parentheses and trig powers tidy."""
    s = L(e)
    s = re.sub(r"\\(sin|cos|tan|sec|csc|cot|ln)\\left\((t|\\theta)\\right\)", r"\\\1 \2", s)
    s = re.sub(r"\\(sin|cos|tan|sec|csc|cot)\^\{(\d)\}\{\\left\((t|\\theta|\d+ t|\d+ \\theta)\s*\\right\)\}", r"\\\1^{\2}\\left(\3\\right)", s)
    s = re.sub(r"\\(sin|cos|tan|sec|csc|cot)\^\{(\d)\}\\left\((t|\\theta)\\right\)", r"\\\1^{\2} \3", s)
    return s

def V(a, b):
    return rf"\langle {Lt(a)}, {Lt(b)}\rangle"

def ns(s):
    return re.sub(r"\s+", "", s)

def _fl(v, pts=((0.6137, 1.3711, 0.4421), (1.8309, 0.7733, 1.2127))):
    v = sympify(v)
    out = []
    for p in pts:
        sub = {s: p[i % 3] + 0.1 * i for i, s in enumerate(sorted(v.free_symbols, key=str))}
        out.append(complex(N(v.subs(sub), 20)))
    return out

def same(a, b):
    if isinstance(a, (tuple, list)):
        return all(same(p, q) for p, q in zip(a, b))
    try:
        return all(abs(p - q) < 1e-7 for p, q in zip(_fl(a), _fl(b)))
    except Exception:
        return False

def mk(diff_, tp, q, right, wrongs, calc=False):
    """right and each wrong: (choice LaTeX, why[, value]). A wrong whose value equals the key's value is dropped, and
    so is a repeat; the first three that remain are shown."""
    out = []
    keys = [ns(right[0])]
    for w in wrongs:
        k = ns(w[0])
        if k in keys:
            continue
        wv = w[2] if len(w) > 2 else None
        rv = right[2] if len(right) > 2 else None
        if rv is not None and wv is not None and same(rv, wv):
            continue
        if wv is not None and any((len(o) > 2 and o[2] is not None and same(o[2], wv)) for o in out):
            continue
        keys.append(k); out.append(w)
    if len(out) < 3:
        raise Skip("not enough distinct wrong choices")
    return it(diff_, tp, fx_(D(q)), (right[0], fx_(D(right[1]))), [(w[0], fx_(D(w[1]))) for w in out[:3]], calc=calc)

def fx_(s):
    """Fractions inside exponents stay small."""
    return re.sub(r"([\^_])\{(-?\s*)\\dfrac\{([^{}]*)\}\{([^{}]*)\}\}", r"\1{\2\\frac{\3}{\4}}", s)

def d3(v):
    return f"{float(v):.3f}"

def dd(*v):
    s = [d3(a) for a in v]
    if len(set(s)) < len(s):
        raise Skip("same after rounding")
    return s

def nint(f, a, b, var=t):
    g = lambdify(var, f, "mpmath")
    return quad(g, [mpf(float(a)), mpf(float(b))])

def lam(f, var=t):
    return lambdify(var, f, "mpmath")

def rpoly(r, deg, lo=-4, hi=5, var=t, zero_const=False):
    cs = [r.randint(lo, hi) for _ in range(deg + 1)]
    while cs[deg] == 0:
        cs[deg] = r.randint(lo, hi)
    if zero_const:
        cs[0] = 0
    return sum(c * var**i for i, c in enumerate(cs))

def ps(x0, y0, m):
    """Point-slope form y - y0 = m(x - x0)."""
    mm = "" if m == 1 else ("-" if m == -1 else Lt(m))
    ys = f"y {pm(-y0)}" if y0 != 0 else "y"
    xs = f"x {pm(-x0)}" if x0 != 0 else "x"
    if m == 0:
        return f"{ys} = 0"
    return rf"{ys} = {mm}\left({xs}\right)"

def dydx(X, Y, var=t):
    return diff(Y, var) / diff(X, var)

def d2ydx2(X, Y, var=t):
    return diff(dydx(X, Y, var), var) / diff(X, var)

def Pt(v, var=t):
    return v

def dt_dx_notes():
    pass

# ================================================================== 9.1 defining and differentiating parametric equations
def t91_slope(r):
    a = r.choice([1, 2, 3, 4, -1, -2]); b = r.randint(-5, 5); c = r.choice([1, 2, 3, -1, -2]); d = r.randint(-6, 6); t0 = r.choice([1, 2, 3, -1, -2])
    X = a * t**2 + b * t; Y = c * t**3 + d * t
    xp, yp = diff(X, t), diff(Y, t)
    x0, y0 = xp.subs(t, t0), yp.subs(t, t0)
    if x0 == 0 or y0 == 0 or X.subs(t, t0) == 0:
        raise Skip("bad")
    key = Rational(y0, x0)
    q = rf"A curve is defined by the parametric equations $x = {Lt(X)}$ and $y = {Lt(Y)}$. What is $\dfrac{{dy}}{{dx}}$ at $t = {t0}$?"
    return mk("easy", "9.1", q, (num(key), rf"$\dfrac{{dx}}{{dt}} = {Lt(xp)}$ and $\dfrac{{dy}}{{dt}} = {Lt(yp)}$. At $t = {t0}$ these are ${x0}$ and ${y0}$, so $\dfrac{{dy}}{{dx}} = \dfrac{{dy/dt}}{{dx/dt}} = {num(key)}$.", key),
        [(num(Rational(x0, y0)), rf"This is $\dfrac{{dx/dt}}{{dy/dt}} = \dfrac{{{x0}}}{{{y0}}}$, the reciprocal. The slope is $\dfrac{{dy/dt}}{{dx/dt}}$.", Rational(x0, y0)),
         (num(y0), rf"This is $\dfrac{{dy}}{{dt}} = {y0}$ at $t = {t0}$. The slope also needs the division by $\dfrac{{dx}}{{dt}}$.", y0),
         (num(Rational(Y.subs(t, t0), X.subs(t, t0))), rf"This divides the coordinates $\dfrac{{y({t0})}}{{x({t0})}}$, the slope of a line from the origin, instead of the derivatives.", Rational(Y.subs(t, t0), X.subs(t, t0))),
         (num(y0 - x0), rf"This subtracts the derivatives. The slope is their quotient, not their difference.", y0 - x0)])
t91_slope.max = 99

def t91_trig(r):
    a = r.randint(1, 6); b = r.randint(1, 6)
    kind = r.choice(["cs", "sc"])
    if kind == "cs":
        X, Y = a * cos(t), b * sin(t)
        key = -Rational(b, a) * cot(t); w = [(Rational(b, a) * cot(t), "sign"), (-Rational(a, b) * tan(t), "recip"), (-Rational(b, a) * tan(t), "swap")]
    else:
        X, Y = a * sin(t), b * cos(t)
        key = -Rational(b, a) * tan(t); w = [(Rational(b, a) * tan(t), "sign"), (-Rational(a, b) * cot(t), "recip"), (-Rational(b, a) * cot(t), "swap")]
    assert same(key, dydx(X, Y)), (a, b, kind)
    q = rf"A curve is defined by $x = {Lt(X)}$ and $y = {Lt(Y)}$. Which expression equals $\dfrac{{dy}}{{dx}}$?"
    why = {"sign": r"The derivative of $\cos t$ is $-\sin t$ and the derivative of $\sin t$ is $\cos t$. This choice loses the minus sign from the cosine derivative.",
           "recip": r"This is $\dfrac{dx/dt}{dy/dt}$, the reciprocal. The slope is $\dfrac{dy/dt}{dx/dt}$.",
           "swap": r"This has sine and cosine in the wrong places, as if $\dfrac{dy}{dt}$ and $\dfrac{dx}{dt}$ were each given by the other function."}
    return mk("moderate", "9.1", q, (Lt(key), rf"$\dfrac{{dx}}{{dt}} = {Lt(diff(X, t))}$ and $\dfrac{{dy}}{{dt}} = {Lt(diff(Y, t))}$, so $\dfrac{{dy}}{{dx}} = {Lt(key)}$.", key),
        [(Lt(e), why[k], e) for e, k in w])
t91_trig.max = 99

def t91_tangent(r):
    a = r.choice([1, 2, 3, -1, -2]); b = r.randint(-4, 4); c = r.randint(-5, 5); d = r.choice([1, 2, 3, -1, -2]); e = r.randint(-4, 4)
    t0 = r.choice([1, 2, -1, 0, 3])
    X = a * t**2 + b * t + c; Y = d * t**3 + e * t
    xp, yp = diff(X, t).subs(t, t0), diff(Y, t).subs(t, t0)
    x0, y0 = X.subs(t, t0), Y.subs(t, t0)
    if xp == 0 or yp == 0:
        raise Skip("bad")
    m_ = Rational(yp, xp)
    q = rf"A curve is defined by $x = {Lt(X)}$ and $y = {Lt(Y)}$. Which equation is the line tangent to the curve at $t = {t0}$?"
    return mk("moderate", "9.1", q, (ps(x0, y0, m_), rf"At $t = {t0}$ the point is $({x0}, {y0})$ and the slope is $\dfrac{{dy/dt}}{{dx/dt}} = \dfrac{{{yp}}}{{{xp}}} = {Lt(m_)}$.", None),
        [(ps(x0, y0, Rational(xp, yp)), rf"This uses the reciprocal slope $\dfrac{{dx/dt}}{{dy/dt}}$ instead of $\dfrac{{dy/dt}}{{dx/dt}}$."),
         (ps(t0, y0, m_), rf"This puts the parameter value $t = {t0}$ in place of the $x$-coordinate ${x0}$ of the point."),
         (ps(x0, y0, yp), rf"This uses $\dfrac{{dy}}{{dt}} = {yp}$ as the slope. The slope is $\dfrac{{dy}}{{dx}} = \dfrac{{dy/dt}}{{dx/dt}}$."),
         (ps(x0, y0, -m_), rf"This has the wrong sign for the slope $\dfrac{{dy/dt}}{{dx/dt}} = {Lt(m_)}$.")])
t91_tangent.max = 99

def t91_hv(r):
    a = r.randint(1, 5); s = r.randint(1, 4)
    if a == s * s or a == -s:
        raise Skip("overlap")
    b = s * s
    X = t**2 - 2 * a * t; Y = t**3 - 3 * b * t
    hv = r.choice(["h", "v"])
    if s == a: raise Skip("overlap")
    hor = f"t = -{s} \\text{{ and }} t = {s}"; ver = f"t = {a}"
    zx = f"t = 0 \\text{{ and }} t = {2 * a}"
    if hv == "h":
        key, kw = hor, rf"$\dfrac{{dy}}{{dt}} = 3t^{{2}} - {3 * b} = 3(t - {s})(t + {s})$ is zero at $t = \pm {s}$, and $\dfrac{{dx}}{{dt}} = {2}(t - {a})$ is not zero there."
        wr = [(ver, rf"This is the time when $\dfrac{{dx}}{{dt}} = 0$, which gives a vertical tangent. A horizontal tangent needs $\dfrac{{dy}}{{dt}} = 0$."),
              (zx, r"These are the times when $x = 0$. A horizontal tangent needs $\dfrac{dy}{dt} = 0$."),
              (f"t = {s}", r"This keeps only the positive root of $\dfrac{dy}{dt} = 0$. The negative root $t = -" + str(s) + r"$ also gives a horizontal tangent.")]
        qq = rf"A curve is defined by $x = {Lt(X)}$ and $y = {Lt(Y)}$. At which values of $t$ does the curve have a horizontal tangent?"
    else:
        key, kw = ver, rf"$\dfrac{{dx}}{{dt}} = 2t - {2 * a} = 2(t - {a})$ is zero at $t = {a}$, and $\dfrac{{dy}}{{dt}} = 3t^{{2}} - {3 * b}$ is not zero there."
        wr = [(hor, r"These are the times when $\dfrac{dy}{dt} = 0$, which gives a horizontal tangent. A vertical tangent needs $\dfrac{dx}{dt} = 0$."),
              (zx, r"These are the times when $x = 0$. A vertical tangent needs $\dfrac{dx}{dt} = 0$."),
              (f"t = {a} \\text{{ and }} t = {s}", rf"This mixes a zero of $\dfrac{{dx}}{{dt}}$ with a zero of $\dfrac{{dy}}{{dt}}$. At $t = {s}$ the tangent is horizontal, not vertical.")]
        qq = rf"A curve is defined by $x = {Lt(X)}$ and $y = {Lt(Y)}$. At which value of $t$ does the curve have a vertical tangent?"
    return mk("moderate", "9.1", qq, (key, kw), wr)
t91_hv.max = 99

def t91_elim(r):
    kind = r.choice(["shift", "ln", "ellipse", "sqrt"])
    if kind == "shift":
        p = r.choice([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); q_ = r.randint(-6, 6); k = r.choice([1, 2, 3])
        X = t + p; Y = k * t**2 + q_
        key = expand(k * (x - p)**2 + q_)
        w = [(expand(k * (x + p)**2 + q_), "The substitution is $t = x - p$. This uses $t = x + p$ and has the wrong sign inside the square.".replace("p", str(p))),
             (expand(k * x**2 + q_), f"This forgets the shift. Since $x = t {pm(p)}$, the parameter is $t = x {pm(-p)}$, not $t = x$."),
             (expand(k * (x**2 - p**2) + q_), f"This expands $(x {pm(-p)})^{{2}}$ as $x^{{2}} - {p**2}$ and loses the middle term.")]
        qq = rf"A curve is defined by $x = {Lt(X)}$ and $y = {Lt(Y)}$. Which equation relates $y$ and $x$?"
        return mk("easy", "9.1", qq, (f"y = {Lt(key)}", rf"From $x = t {pm(p)}$, $t = x {pm(-p)}$. Then $y = {k if k != 1 else ''}(x {pm(-p)})^{{2}} {pm(q_)} = {Lt(key)}$.", key),
                  [(f"y = {Lt(e)}", wy, e) for e, wy in w])
    if kind == "ln":
        k = r.choice([2, 3, 4]); c = r.choice([-3, -2, -1, 1, 2, 5])
        X = log(t); Y = t**k + c
        key = exp(k * x) + c
        w = [(x**k + c, "This replaces $t$ by $x$. Since $x = \\ln t$, the parameter is $t = e^{x}$."),
             (k * exp(x) + c, f"This turns $t^{{{k}}}$ into ${k}e^{{x}}$. Since $t = e^{{x}}$, $t^{{{k}}} = e^{{{k}x}}$."),
             (exp(x**k) + c, f"This puts the exponent on $x$. Since $t = e^{{x}}$, $t^{{{k}}} = \\left(e^{{x}}\\right)^{{{k}}} = e^{{{k}x}}$.")]
        qq = rf"A curve is defined for $t > 0$ by $x = \ln t$ and $y = {Lt(Y)}$. Which equation relates $y$ and $x$?"
        return mk("moderate", "9.1", qq, (f"y = {Lt(key)}", rf"$x = \ln t$ gives $t = e^{{x}}$, so $y = \left(e^{{x}}\right)^{{{k}}} {pm(c)} = {Lt(key)}$.", key),
                  [(f"y = {Lt(e)}", wy, e) for e, wy in w])
    if kind == "ellipse":
        a = r.randint(2, 7); b = r.randint(2, 7)
        if a == b: raise Skip("circle")
        key = rf"\dfrac{{x^{{2}}}}{{{a * a}}} + \dfrac{{y^{{2}}}}{{{b * b}}} = 1"
        qq = rf"A curve is defined by $x = {a}\cos t$ and $y = {b}\sin t$ for $0 \le t \le 2\pi$. Which equation relates $x$ and $y$?"
        return mk("moderate", "9.1", qq, (key, rf"$\cos t = \dfrac{{x}}{{{a}}}$ and $\sin t = \dfrac{{y}}{{{b}}}$, and $\cos^{{2}} t + \sin^{{2}} t = 1$ gives ${key}$.", None),
            [(rf"\dfrac{{x^{{2}}}}{{{a}}} + \dfrac{{y^{{2}}}}{{{b}}} = 1", rf"This divides by ${a}$ and ${b}$ instead of ${a * a}$ and ${b * b}$. The squares of $\cos t = \dfrac{{x}}{{{a}}}$ and $\sin t = \dfrac{{y}}{{{b}}}$ put the squares in the denominators."),
             (rf"\dfrac{{x^{{2}}}}{{{b * b}}} + \dfrac{{y^{{2}}}}{{{a * a}}} = 1", rf"This swaps the denominators. The $x$-values reach ${a}$, so the $x$ term is divided by ${a * a}$."),
             (rf"\dfrac{{x^{{2}}}}{{{a * a}}} - \dfrac{{y^{{2}}}}{{{b * b}}} = 1", r"This has a minus sign. The Pythagorean identity adds $\cos^{2} t$ and $\sin^{2} t$.")])
    # sqrt
    k = r.randint(1, 4); c = r.randint(-5, 5)
    X = sqrt(t); Y = k * t + c
    key = k * x**2 + c
    qq = rf"A curve is defined for $t \ge 0$ by $x = \sqrt{{t}}$ and $y = {Lt(Y)}$. Which equation relates $y$ and $x$?"
    return mk("easy", "9.1", qq, (f"y = {Lt(key)}", rf"$x = \sqrt{{t}}$ gives $t = x^{{2}}$, so $y = {Lt(key)}$.", key),
        [(f"y = {Lt(k * sqrt(x) + c)}", rf"This replaces $t$ by $\sqrt{{x}}$. Since $x = \sqrt{{t}}$, squaring gives $t = x^{{2}}$.", k * sqrt(x) + c),
         (f"y = {Lt(k * x + c)}", "This replaces $t$ by $x$. Since $x = \\sqrt{t}$, $t = x^{2}$.", k * x + c),
         (f"y = {Lt((k * x + c)**2)}", rf"This squares the whole expression $y$. Only $t$ is replaced, by $x^{{2}}$.", (k * x + c)**2)])
t91_elim.max = 99

def t91_ln(r):
    m_ = r.randint(2, 5); c = r.randint(-4, 5); t0 = r.choice([1, 2, 3])
    X = log(t); Y = t**m_ + c * t
    key = (diff(Y, t) / diff(X, t)).subs(t, t0)
    yp0 = diff(Y, t).subs(t, t0)
    q = rf"A curve is defined for $t > 0$ by $x = \ln t$ and $y = {Lt(Y)}$. What is $\dfrac{{dy}}{{dx}}$ at $t = {t0}$?"
    return mk("moderate", "9.1", q, (num(key), rf"$\dfrac{{dx}}{{dt}} = \dfrac{{1}}{{t}}$ and $\dfrac{{dy}}{{dt}} = {Lt(diff(Y, t))}$. So $\dfrac{{dy}}{{dx}} = t\left({Lt(diff(Y, t))}\right)$, which is ${num(key)}$ at $t = {t0}$.", key),
        [(num(Rational(yp0, t0)), rf"This divides $\dfrac{{dy}}{{dt}}$ by $t$. Dividing by $\dfrac{{dx}}{{dt}} = \dfrac{{1}}{{t}}$ means multiplying by $t$.", Rational(yp0, t0)),
         (num(yp0), rf"This is $\dfrac{{dy}}{{dt}} = {yp0}$ alone. The slope also needs the division by $\dfrac{{dx}}{{dt}}$.", yp0),
         (num(Rational(t0, yp0) if yp0 != 0 else 0), r"This is $\dfrac{dx/dt}{dy/dt}$, the reciprocal of the slope.", Rational(t0, yp0) if yp0 != 0 else 0)])
t91_ln.max = 99

def t91_given(r):
    p = r.choice([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]); q_ = r.choice([-9, -6, -4, -3, -2, 2, 3, 5, 6, 7, 10]); t0 = r.randint(1, 6)
    if p == q_: raise Skip("same")
    key = Rational(q_, p)
    q = rf"A curve is defined by $x = f(t)$ and $y = g(t)$, where $f$ and $g$ are differentiable. At $t = {t0}$, $f'({t0}) = {p}$ and $g'({t0}) = {q_}$. What is the slope of the line tangent to the curve at $t = {t0}$?"
    return mk("easy", "9.1", q, (num(key), rf"The slope is $\dfrac{{dy/dt}}{{dx/dt}} = \dfrac{{g'({t0})}}{{f'({t0})}} = \dfrac{{{q_}}}{{{p}}} = {num(key)}$.", key),
        [(num(Rational(p, q_)), rf"This is $\dfrac{{f'({t0})}}{{g'({t0})}}$, the reciprocal. The slope is $\dfrac{{dy/dt}}{{dx/dt}}$.", Rational(p, q_)),
         (num(q_ - p), r"This subtracts the derivatives. The slope is their quotient.", q_ - p),
         (num(-key), rf"This changes the sign of the quotient $\dfrac{{{q_}}}{{{p}}}$. The sign of the slope comes from the signs of $g'$ and $f'$ as given.", -key),
         (num(q_ * p), r"This multiplies the derivatives. The slope is their quotient.", q_ * p)])
t91_given.max = 99

def t91_concept(r):
    t0 = r.randint(1, 9)
    kind = r.choice(["v", "h", "z"])
    if kind == "v":
        q = rf"A curve is defined by $x = f(t)$ and $y = g(t)$. At $t = {t0}$, $f'({t0}) = 0$ and $g'({t0}) \ne 0$. Which statement must be true about the curve at $t = {t0}$?"
        key = ("The tangent line is vertical.", r"The slope $\dfrac{g'(t)}{f'(t)}$ has a zero denominator and a nonzero numerator, so the tangent line is vertical.")
        w = [("The tangent line is horizontal.", r"A horizontal tangent needs $g'(t) = 0$ with $f'(t) \ne 0$. Here it is $f'$ that is zero."),
             ("The slope of the tangent line is zero.", r"The slope is $\dfrac{g'(t)}{f'(t)}$. Its denominator is zero here, so it is not zero."),
             ("The curve has a cusp.", r"A cusp needs both derivatives to be zero. Here $g'$ is not zero.")]
    elif kind == "h":
        q = rf"A curve is defined by $x = f(t)$ and $y = g(t)$. At $t = {t0}$, $f'({t0}) \ne 0$ and $g'({t0}) = 0$. Which statement must be true about the curve at $t = {t0}$?"
        key = ("The tangent line is horizontal.", r"The slope $\dfrac{g'(t)}{f'(t)}$ has a zero numerator and a nonzero denominator, so the slope is $0$.")
        w = [("The tangent line is vertical.", r"A vertical tangent needs $f'(t) = 0$ with $g'(t) \ne 0$. Here it is $g'$ that is zero."),
             ("The slope of the tangent line is undefined.", r"The slope is $\dfrac{g'(t)}{f'(t)}$, and its denominator is not zero here."),
             ("The particle that traces the curve stops moving.", r"Stopping needs both $f'$ and $g'$ to be zero. Here $f'$ is not zero.")]
    else:
        q = rf"A particle moves along a curve with position $(x(t), y(t))$. At $t = {t0}$, $x'({t0}) \ne 0$ and $y'({t0}) \ne 0$. Which expression gives the slope of the tangent line at $t = {t0}$?"
        key = (r"$\dfrac{y'(" + str(t0) + r")}{x'(" + str(t0) + ")}$", r"The slope is $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$.")
        w = [(r"$\dfrac{x'(" + str(t0) + r")}{y'(" + str(t0) + ")}$", r"This is the reciprocal of the slope."),
             (r"$y'(" + str(t0) + ")x'(" + str(t0) + ")$", r"This is the product of the derivatives. The slope is their quotient."),
             (r"$\dfrac{y(" + str(t0) + r")}{x(" + str(t0) + ")}$", r"This is the quotient of the coordinates, the slope of a line through the origin, not the slope of the tangent line.")]
    return mk("easy", "9.1", q, (text_choice(key[0]) if not key[0].startswith("$") else key[0], key[1]), [(text_choice(a) if not a.startswith("$") else a, b) for a, b in w])
t91_concept.max = 99

def t91_expr(r):
    a = r.randint(1, 4); b = r.randint(-5, 5); c = r.randint(1, 5); d = r.randint(-4, 4)
    if b == 0 and d == 0: raise Skip("flat")
    X = t**3 + a * t + d; Y = t**2 + b * t + c
    xp, yp = diff(X, t), diff(Y, t)
    key = yp / xp
    q = rf"A curve is defined by $x = {Lt(X)}$ and $y = {Lt(Y)}$. Which expression gives $\dfrac{{dy}}{{dx}}$?"
    return mk("easy", "9.1", q, (Lt(key), rf"$\dfrac{{dy}}{{dx}} = \dfrac{{dy/dt}}{{dx/dt}} = {Lt(key)}$.", key),
        [(Lt(xp / yp), r"This is the reciprocal, $\dfrac{dx/dt}{dy/dt}$.", xp / yp),
         (Lt(yp - xp), r"This subtracts the derivatives. The slope is their quotient.", yp - xp),
         (Lt(yp / (X)), r"This divides $\dfrac{dy}{dt}$ by $x$ itself. The denominator is $\dfrac{dx}{dt}$.", yp / X),
         (Lt(diff(Y / X, t)), r"This differentiates the quotient $\dfrac{y}{x}$ with respect to $t$. The slope is the quotient of the two derivatives.", diff(Y / X, t))])
t91_expr.max = 99

CALC91 = [(t**2 + sin(t), exp(t) - t, "t^{2} + \\sin t", "e^{t} - t"), (t + cos(2 * t), t**2 + 3 * t, "t + \\cos 2t", "t^{2} + 3t"), (exp(t) + t, sin(t) + 2 * t, "e^{t} + t", "\\sin t + 2t"),
          (t**3 + log(t + 1), cos(t) + t**2, "t^{3} + \\ln(t + 1)", "\\cos t + t^{2}"), (t * cos(t), t * sin(t), "t\\cos t", "t\\sin t"), (3 * sin(t) + t, 2 * cos(t) + t**2, "3\\sin t + t", "2\\cos t + t^{2}")]
def t91_calc(r):
    X, Y, tx, ty = r.choice(CALC91); t0 = r.choice([1, 2, 3, Rational(1, 2), Rational(3, 2)])
    xp, yp = diff(X, t).subs(t, t0), diff(Y, t).subs(t, t0)
    if abs(N(xp)) < 0.05: raise Skip("bad")
    key = N(yp / xp, 20)
    chs = dd(key, N(xp / yp, 20), N(yp, 20), N(Y.subs(t, t0) / X.subs(t, t0), 20))
    tt = Lt(t0)
    q = rf"A curve is defined by $x = {tx}$ and $y = {ty}$. What is $\dfrac{{dy}}{{dx}}$ at $t = {tt}$?"
    return mk("moderate", "9.1", q, (chs[0], rf"$\dfrac{{dx}}{{dt}} = {d3(xp)}$ and $\dfrac{{dy}}{{dt}} = {d3(yp)}$ at $t = {tt}$, so $\dfrac{{dy}}{{dx}} = \dfrac{{{d3(yp)}}}{{{d3(xp)}}} = {chs[0]}$.", None),
        [(chs[1], "This is $\\dfrac{dx/dt}{dy/dt}$, the reciprocal of the slope."), (chs[2], "This is $\\dfrac{dy}{dt}$ alone. The slope also needs the division by $\\dfrac{dx}{dt}$."),
         (chs[3], "This divides the coordinates $\\dfrac{y}{x}$ instead of the derivatives.")], calc=True)
t91_calc.max = 99

# ================================================================== 9.2 second derivatives of parametric equations
FAMS92 = [
    lambda r: (t**2, t**3 + r.choice([-3, -2, -1, 1, 2, 3, 4]) * t),
    lambda r: (exp(t), t**2 + r.choice([-3, -2, -1, 1, 2, 3]) * t),
    lambda r: (log(t), t**3 + r.choice([-2, -1, 1, 2, 3]) * t),
    lambda r: (r.choice([2, 3, 4]) * cos(t), r.choice([1, 2, 3, 5]) * sin(t)),
    lambda r: (t**3 - r.choice([1, 2, 3]) * t, t**2 + r.choice([1, 2, 3]) * t),
    lambda r: (t**2 + r.choice([1, 2, 3]) * t, t**3 - r.choice([1, 3]) * t),
]
def tidy_expr(e):
    e = sympify(e)
    if e.has(sin, cos, exp, log, tan):
        return simplify(e)
    return factor(cancel(together(e)))

def tex_xy(X, Y):
    return rf"$x = {Lt(X)}$ and $y = {Lt(Y)}$"

def t92_value(r):
    X, Y = r.choice(FAMS92[:3] + FAMS92[4:])(r)
    t0 = r.choice([1, 2, 3, -1, -2]) if not (X.has(log)) else r.choice([1, 2, 3])
    xp = diff(X, t); yp = diff(Y, t)
    if simplify(xp.subs(t, t0)) == 0 or simplify(diff(X, t, 2).subs(t, t0)) == 0: raise Skip("bad")
    key = simplify(d2ydx2(X, Y).subs(t, t0))
    w1 = simplify((diff(Y, t, 2) / diff(X, t, 2)).subs(t, t0))
    w2 = simplify(diff(dydx(X, Y), t).subs(t, t0))
    w3 = simplify((diff(Y, t, 2) / xp).subs(t, t0))
    w4 = simplify((diff(Y, t, 2) / xp**2).subs(t, t0))
    q = rf"A curve is defined by {tex_xy(X, Y)}. What is $\dfrac{{d^{{2}}y}}{{dx^{{2}}}}$ at $t = {t0}$?"
    return mk("difficult", "9.2", q, (num(key), rf"$\dfrac{{dy}}{{dx}} = {Lt(simplify(dydx(X, Y)))}$. Then $\dfrac{{d^{{2}}y}}{{dx^{{2}}}} = \dfrac{{\frac{{d}}{{dt}}\left(dy/dx\right)}}{{dx/dt}}$, and at $t = {t0}$ this is ${num(key)}$.", key),
        [(num(w1), r"This is $\dfrac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$. The second derivative of $y$ with respect to $x$ is not the quotient of the second derivatives with respect to $t$.", w1),
         (num(w2), r"This is $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$ and stops there. It still has to be divided by $\dfrac{dx}{dt}$ to differentiate with respect to $x$.", w2),
         (num(w3), r"This divides $\dfrac{d^{2}y}{dt^{2}}$ by $\dfrac{dx}{dt}$. The numerator must be the derivative of the slope $\dfrac{dy}{dx}$, not of $\dfrac{dy}{dt}$.", w3),
         (num(w4), r"This divides $\dfrac{d^{2}y}{dt^{2}}$ by $\left(\dfrac{dx}{dt}\right)^{2}$. The numerator must be the derivative of the slope $\dfrac{dy}{dx}$.", w4)])
t92_value.max = 99

def t92_expr(r):
    X, Y = r.choice(FAMS92)(r)
    xp, yp = diff(X, t), diff(Y, t)
    key = tidy_expr(d2ydx2(X, Y))
    w1 = tidy_expr(diff(Y, t, 2) / diff(X, t, 2))
    w2 = tidy_expr(diff(dydx(X, Y), t))
    w3 = tidy_expr(diff(Y, t, 2) / xp)
    q = rf"A curve is defined by {tex_xy(X, Y)}. Which expression equals $\dfrac{{d^{{2}}y}}{{dx^{{2}}}}$?"
    return mk("difficult", "9.2", q, (Lt(key), rf"$\dfrac{{dy}}{{dx}} = {Lt(tidy_expr(dydx(X, Y)))}$, so $\dfrac{{d^{{2}}y}}{{dx^{{2}}}} = \dfrac{{\frac{{d}}{{dt}}\left(dy/dx\right)}}{{dx/dt}} = {Lt(key)}$.", key),
        [(Lt(w1), r"This is $\dfrac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$, the quotient of the second derivatives with respect to $t$.", w1),
         (Lt(w2), r"This is $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$ with no division by $\dfrac{dx}{dt}$.", w2),
         (Lt(w3), r"This divides $\dfrac{d^{2}y}{dt^{2}}$ by $\dfrac{dx}{dt}$. The numerator should be the derivative of $\dfrac{dy}{dx}$.", w3)])
t92_expr.max = 99

def t92_trig(r):
    a = r.randint(1, 5); b = r.randint(1, 6); t0 = r.choice([pi / 6, pi / 4, pi / 3, 3 * pi / 4, 2 * pi / 3])
    X, Y = a * cos(t), b * sin(t)
    key = simplify(d2ydx2(X, Y).subs(t, t0))
    w1 = simplify((-Rational(b, a) * (-1 / sin(t)**2)).subs(t, t0) * 1)   # d/dt(dy/dx) with no division
    w1 = simplify(diff(dydx(X, Y), t).subs(t, t0))
    w2 = simplify((diff(Y, t, 2) / diff(X, t, 2)).subs(t, t0))
    w3 = simplify(-key)
    q = rf"A curve is defined by $x = {a}\cos t$ and $y = {b}\sin t$. What is $\dfrac{{d^{{2}}y}}{{dx^{{2}}}}$ at $t = {Lt(t0)}$?"
    return mk("difficult", "9.2", q, (num(key), rf"$\dfrac{{dy}}{{dx}} = -{Lt(Rational(b, a)) if b != a else ''}\cot t$, whose derivative with respect to $t$ is ${Lt(Rational(b, a)) if b != a else ''}\csc^{{2}} t$. Dividing by $\dfrac{{dx}}{{dt}} = -{a}\sin t$ gives $-{Lt(Rational(b, a * a)) if b != a * a else ''}\csc^{{3}} t$, which is ${num(key)}$ at $t = {Lt(t0)}$.", key),
        [(num(w1), r"This is $\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)$ and it is not divided by $\dfrac{dx}{dt}$.", w1),
         (num(w2), r"This is $\dfrac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$, the quotient of the second derivatives with respect to $t$.", w2),
         (num(w3), r"This has the wrong sign. Dividing by $\dfrac{dx}{dt} = -" + str(a) + r"\sin t$ brings in a minus sign.", w3)])
t92_trig.max = 99

def t92_concavity(r):
    a = r.choice([1, 2, 3]); c = r.choice([-4, -3, -2, -1, 1, 2, 3, 5, 6])
    X, Y = exp(t), a * t**2 - c * t
    k = Rational(2 * a + c, 2 * a); k0 = Rational(c, 2 * a)
    if k == k0: raise Skip("same")
    key = rf"t < {Lt(k)}"
    q = rf"A curve is defined by $x = e^{{t}}$ and $y = {Lt(Y)}$. For which values of $t$ is the curve concave up?"
    assert same(d2ydx2(X, Y), (2 * a + c - 2 * a * t) * exp(-2 * t))
    return mk("difficult", "9.2", q, (key, rf"$\dfrac{{dy}}{{dx}} = {Lt(simplify(dydx(X, Y)))}$ and $\dfrac{{d^{{2}}y}}{{dx^{{2}}}} = \left({Lt(expand(2 * a + c - 2 * a * t))}\right)e^{{-2t}}$. This is positive when $t < {Lt(k)}$.", None),
        [(rf"t > {Lt(k)}", r"This reverses the inequality. The second derivative is positive when the linear factor is positive, and that factor decreases as $t$ increases."),
         (rf"t > {Lt(k0)}", rf"This is where $\dfrac{{dy}}{{dx}} > 0$, so the curve is rising. Concavity depends on the sign of $\dfrac{{d^{{2}}y}}{{dx^{{2}}}}$."),
         (r"\text{all real } t", rf"This uses $\dfrac{{d^{{2}}y}}{{dt^{{2}}}} = {2 * a} > 0$. The concavity of the curve in the $xy$-plane depends on $\dfrac{{d^{{2}}y}}{{dx^{{2}}}}$."),
         (rf"t < {Lt(k0)}", r"This is where $\dfrac{dy}{dx} < 0$, so the curve is falling. Concavity depends on the sign of $\dfrac{d^{2}y}{dx^{2}}$.")])
t92_concavity.max = 99

def t92_sign(r):
    a = r.choice([1, 2, 3, -1, -2]); b = r.randint(-4, 4); c = r.choice([1, 2, 3, -1, -2, -3]); d = r.randint(-6, 6); t0 = r.choice([1, 2, 3, -1, -2])
    X = a * t**2 + b * t; Y = c * t**3 + d * t
    xp = diff(X, t).subs(t, t0)
    if a == 0 or xp == 0: raise Skip("bad")
    s1 = dydx(X, Y).subs(t, t0); s2 = d2ydx2(X, Y).subs(t, t0)
    if s1 == 0 or s2 == 0: raise Skip("zero")
    def txt(p, q_):
        return f"The curve is {'rising' if p > 0 else 'falling'} and concave {'up' if q_ > 0 else 'down'}."
    combos = [(s1, s2), (-s1, s2), (s1, -s2), (-s1, -s2)]
    key = txt(s1, s2)
    q = rf"A curve is defined by {tex_xy(X, Y)}. Which statement describes the curve at $t = {t0}$?"
    why_key = rf"At $t = {t0}$, $\dfrac{{dy}}{{dx}} = {num(s1)}$ is {'positive' if s1 > 0 else 'negative'}, so the curve is {'rising' if s1 > 0 else 'falling'}, and $\dfrac{{d^{{2}}y}}{{dx^{{2}}}} = {num(s2)}$ is {'positive' if s2 > 0 else 'negative'}, so it is concave {'up' if s2 > 0 else 'down'}."
    out = []
    for p, q_ in combos[1:]:
        if p != s1:
            wy = rf"Here $\dfrac{{dy}}{{dx}} = {num(s1)}$ is {'positive' if s1 > 0 else 'negative'}, so the curve is {'rising' if s1 > 0 else 'falling'}, not {'rising' if p > 0 else 'falling'}."
        else:
            wy = rf"Here $\dfrac{{d^{{2}}y}}{{dx^{{2}}}} = {num(s2)}$ is {'positive' if s2 > 0 else 'negative'}, so the curve is concave {'up' if s2 > 0 else 'down'}, not concave {'up' if q_ > 0 else 'down'}."
        if p != s1 and q_ != s2:
            wy += rf" Also $\dfrac{{d^{{2}}y}}{{dx^{{2}}}} = {num(s2)}$ makes it concave {'up' if s2 > 0 else 'down'}."
        out.append((txt(p, q_), wy))
    return mk("difficult", "9.2", q, (text_choice(key), why_key), [(text_choice(a_), b_) for a_, b_ in out])
t92_sign.max = 99

CALC92 = [(t + cos(t), t**2 + sin(t), "t + \\cos t", "t^{2} + \\sin t"), (exp(t / 2) + t, t**3 - t, "e^{t/2} + t", "t^{3} - t"), (t**2 + sin(t), exp(t) + t, "t^{2} + \\sin t", "e^{t} + t"),
          (t**3 + t, cos(t) + 2 * t, "t^{3} + t", "\\cos t + 2t"), (2 * t + sin(t), t * exp(t), "2t + \\sin t", "te^{t}")]
def t92_calc(r):
    X, Y, tx, ty = r.choice(CALC92); t0 = r.choice([1, 2, Rational(1, 2), Rational(3, 2), 3])
    xp = diff(X, t).subs(t, t0)
    if abs(N(xp)) < 0.2 or abs(N(diff(X, t, 2).subs(t, t0))) < 0.05: raise Skip("bad")
    key = N(d2ydx2(X, Y).subs(t, t0), 20)
    w1 = N((diff(Y, t, 2) / diff(X, t, 2)).subs(t, t0), 20)
    w2 = N(diff(dydx(X, Y), t).subs(t, t0), 20)
    w3 = N((diff(Y, t, 2) / xp).subs(t, t0), 20)
    chs = dd(key, w1, w2, w3)
    tt = Lt(t0)
    q = rf"A curve is defined by $x = {tx}$ and $y = {ty}$. What is $\dfrac{{d^{{2}}y}}{{dx^{{2}}}}$ at $t = {tt}$?"
    return mk("difficult", "9.2", q, (chs[0], rf"$\dfrac{{d^{{2}}y}}{{dx^{{2}}}} = \dfrac{{\frac{{d}}{{dt}}\left(dy/dx\right)}}{{dx/dt}}$. At $t = {tt}$, $\dfrac{{d}}{{dt}}\left(\dfrac{{dy}}{{dx}}\right) = {d3(w2)}$ and $\dfrac{{dx}}{{dt}} = {d3(xp)}$, so the value is ${chs[0]}$.", None),
        [(chs[1], "This is $\\dfrac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$, the quotient of the second derivatives with respect to $t$."),
         (chs[2], "This is $\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)$ with no division by $\\dfrac{dx}{dt}$."),
         (chs[3], "This divides $\\dfrac{d^{2}y}{dt^{2}}$ by $\\dfrac{dx}{dt}$. The numerator should be the derivative of $\\dfrac{dy}{dx}$.")], calc=True)
t92_calc.max = 99

def t92_formula(r):
    X_, Y_, T_ = r.choice([("x", "y", "t"), ("x", "y", "s"), ("u", "v", "t"), ("p", "q", "s"), ("x", "y", r"\theta")])
    stem = r.choice([f"A curve is defined by differentiable functions ${X_}({T_})$ and ${Y_}({T_})$, with $\\dfrac{{d{X_}}}{{d{T_}}} \\ne 0$.",
                     f"Let ${X_}$ and ${Y_}$ be twice differentiable functions of ${T_}$ with $\\dfrac{{d{X_}}}{{d{T_}}} \\ne 0$."])
    q = stem + f" Which expression equals $\\dfrac{{d^{{2}}{Y_}}}{{d{X_}^{{2}}}}$?"
    dx = "\\dfrac{d" + X_ + "}{d" + T_ + "}"
    dy = "\\dfrac{d" + Y_ + "}{d" + X_ + "}"
    d2y = "\\dfrac{d^{2}" + Y_ + "}{d" + T_ + "^{2}}"
    d2x = "\\dfrac{d^{2}" + X_ + "}{d" + T_ + "^{2}}"
    key = "\\dfrac{\\dfrac{d}{d" + T_ + "}\\left(" + dy + "\\right)}{" + dx + "}"
    return mk("easy", "9.2", q, (key, "The second derivative with respect to $" + X_ + "$ is the derivative of $" + dy + "$ with respect to $" + X_ + "$. By the chain rule, differentiate with respect to $" + T_ + "$ and divide by $" + dx + "$.", None),
        [("\\dfrac{" + d2y + "}{" + d2x + "}", "This is the quotient of the second derivatives with respect to $" + T_ + "$. It does not equal the second derivative of $" + Y_ + "$ with respect to $" + X_ + "$."),
         ("\\dfrac{d}{d" + T_ + "}\\left(" + dy + "\\right)", "This is the derivative of the slope with respect to $" + T_ + "$. It must be divided by $" + dx + "$ to get the derivative with respect to $" + X_ + "$."),
         ("\\dfrac{" + d2y + "}{" + dx + "}", "This divides the second derivative of $" + Y_ + "$ by $" + dx + "$. The numerator must be the derivative of the slope $" + dy + "$.")])
t92_formula.max = 99

# ================================================================== 9.3 arc length of a parametric curve
def co(n):
    return "" if n == 1 else ("-" if n == -1 else str(n))

def sqsum(xp, yp):
    return rf"\sqrt{{\left({Lt(xp)}\right)^{{2}} + \left({Lt(yp)}\right)^{{2}}}}"

FAM93 = [
    lambda r: (r.randint(1, 4) * t**2 + r.choice([0, 1, -1]) * t, r.randint(1, 3) * t**3 + r.choice([0, 2, -2]) * t),
    lambda r: (exp(r.choice([1, 2]) * t), r.randint(1, 4) * t**2),
    lambda r: (t**3 + r.choice([0, 1]) * t, r.randint(2, 5) * t**2),
    lambda r: (r.randint(1, 3) * t**2 - t, r.choice([2, 3, 4]) * t),
    lambda r: (log(t), r.randint(1, 3) * t**2),
]
def t93_setup_poly(r):
    f = r.randrange(len(FAM93)); X, Y = FAM93[f](r)
    p, q_ = (1, 3) if f == 4 else r.choice([(0, 1), (0, 2), (0, 3), (1, 2), (1, 4), (2, 5)])
    xp, yp = diff(X, t), diff(Y, t)
    key = rf"\int_{{{p}}}^{{{q_}}} {sqsum(xp, yp)}\,dt"
    sq = rf"\left({Lt(xp)}\right)^{{2}} + \left({Lt(yp)}\right)^{{2}}"
    q = rf"A curve is defined by $x = {Lt(X)}$ and $y = {Lt(Y)}$ for ${p} \le t \le {q_}$. Which integral gives the length of the curve?"
    return mk("easy", "9.3", q, (key, rf"The length is $\displaystyle\int_{{{p}}}^{{{q_}}} \sqrt{{\left(\dfrac{{dx}}{{dt}}\right)^{{2}} + \left(\dfrac{{dy}}{{dt}}\right)^{{2}}}}\,dt$ with $\dfrac{{dx}}{{dt}} = {Lt(xp)}$ and $\dfrac{{dy}}{{dt}} = {Lt(yp)}$."),
        [(rf"\int_{{{p}}}^{{{q_}}} \left({sq}\right)dt", r"This leaves out the square root. The speed is the square root of the sum of the squares of the derivatives."),
         (rf"\int_{{{p}}}^{{{q_}}} \sqrt{{\left({Lt(X)}\right)^{{2}} + \left({Lt(Y)}\right)^{{2}}}}\,dt", r"This uses $x$ and $y$ inside the square root. The integrand needs the derivatives $\dfrac{dx}{dt}$ and $\dfrac{dy}{dt}$."),
         (rf"\int_{{{p}}}^{{{q_}}} \sqrt{{1 + \left({Lt(yp)}\right)^{{2}}}}\,dt", r"This is the arc length formula for $y = f(x)$ with $\dfrac{dy}{dt}$ in place of $\dfrac{dy}{dx}$. For a parametric curve both derivatives with respect to $t$ appear."),
         (rf"\int_{{{p}}}^{{{q_}}} \sqrt{{{Lt(xp)} + {Lt(yp)}}}\,dt", r"This adds the derivatives without squaring them.")])
t93_setup_poly.max = 99

def t93_setup_trig(r):
    a = r.randint(1, 6); b = r.randint(1, 6)
    if a == b: raise Skip("same")
    p, q_ = r.choice([(0, pi / 4), (0, pi / 3), (0, pi / 6), (pi / 4, pi / 2), (pi / 6, pi / 2), (pi / 3, pi / 2), (0, 3 * pi / 4)])
    I1 = nint2(sqrt(a * a * sin(t)**2 + b * b * cos(t)**2), p, q_); I2 = nint2(sqrt(a * a * cos(t)**2 + b * b * sin(t)**2), p, q_)
    if abs(I1 - I2) < 1e-4: raise Skip("swapped integral has the same value")
    lim = rf"{Lt(p)}"; lim2 = rf"{Lt(q_)}"
    key = rf"\int_{{{lim}}}^{{{lim2}}} \sqrt{{{co(a * a)}\sin^{{2}} t + {co(b * b)}\cos^{{2}} t}}\,dt"
    q = rf"A curve is defined by $x = {co(a)}\cos t$ and $y = {co(b)}\sin t$ for ${lim} \le t \le {lim2}$. Which integral gives the length of the curve?"
    return mk("moderate", "9.3", q, (key, rf"$\dfrac{{dx}}{{dt}} = -{co(a)}\sin t$ and $\dfrac{{dy}}{{dt}} = {co(b)}\cos t$, so the length is $\displaystyle\int \sqrt{{{co(a * a)}\sin^{{2}} t + {co(b * b)}\cos^{{2}} t}}\,dt$ over the interval."),
        [(rf"\int_{{{lim}}}^{{{lim2}}} \sqrt{{{co(a * a)}\cos^{{2}} t + {co(b * b)}\sin^{{2}} t}}\,dt", r"This uses $x$ and $y$ inside the square root. The integrand needs $\dfrac{dx}{dt}$ and $\dfrac{dy}{dt}$."),
         (rf"\int_{{{lim}}}^{{{lim2}}} \left({co(a * a)}\sin^{{2}} t + {co(b * b)}\cos^{{2}} t\right)dt", r"This leaves out the square root."),
         (rf"\int_{{{lim}}}^{{{lim2}}} \sqrt{{{co(a * a)}\sin^{{2}} t - {co(b * b)}\cos^{{2}} t}}\,dt", r"This subtracts the squares. The speed is the square root of the sum of the squares of the derivatives."),
         (rf"\int_{{{lim}}}^{{{lim2}}} \sqrt{{-{co(a)}\sin t + {co(b)}\cos t}}\,dt", r"This adds the derivatives without squaring them.")])
t93_setup_trig.max = 99

def t93_exact_a(r):
    k = r.randint(1, 5); T = r.randint(1, 5)
    X, Y = 3 * k * t**2, k * t**3 - 3 * k * t
    assert same(sqrt(diff(X, t)**2 + diff(Y, t)**2), 3 * k * (t**2 + 1))
    key = k * (T**3 + 3 * T)
    disp = sqrt((X.subs(t, T) - X.subs(t, 0))**2 + (Y.subs(t, T) - Y.subs(t, 0))**2)
    nosq = integrate(diff(X, t)**2 + diff(Y, t)**2, (t, 0, T))
    added = (X.subs(t, T) - X.subs(t, 0)) + (Y.subs(t, T) - Y.subs(t, 0))
    q = rf"A curve is defined by $x = {Lt(X)}$ and $y = {Lt(Y)}$ for $0 \le t \le {T}$. What is the length of the curve?"
    return mk("moderate", "9.3", q, (num(key), rf"$\dfrac{{dx}}{{dt}} = {6 * k}t$ and $\dfrac{{dy}}{{dt}} = {3 * k}t^{{2}} - {3 * k}$. Then $\left(\dfrac{{dx}}{{dt}}\right)^{{2}} + \left(\dfrac{{dy}}{{dt}}\right)^{{2}} = {9 * k * k}\left(t^{{2}} + 1\right)^{{2}}$, so the length is $\displaystyle\int_0^{{{T}}} {3 * k}\left(t^{{2}} + 1\right)dt = {num(key)}$.", key),
        [(num(disp), r"This is the straight-line distance between the endpoints of the curve. The length of the curve is measured along it, with an integral of the speed.", disp),
         (num(nosq), r"This integrates $\left(\dfrac{dx}{dt}\right)^{2} + \left(\dfrac{dy}{dt}\right)^{2}$ without the square root.", nosq),
         (num(added), r"This integrates the sum of the derivatives, which is the change in $x$ plus the change in $y$. Length uses the square root of the sum of the squares.", added)])
t93_exact_a.max = 99

def t93_exact_b(r):
    k = r.randint(1, 5); m_ = r.randint(k + 1, k + 6); T = m_**2 - k**2
    key = Rational(2, 3) * (m_**3 - k**3)
    X = Rational(2, 3) * t**Rational(3, 2); Y = k * t
    q = rf"A curve is defined by $x = \dfrac{{2}}{{3}}t^{{3/2}}$ and $y = {co(k)}t$ for $0 \le t \le {T}$. What is the length of the curve?"
    return mk("moderate", "9.3", q, (num(key), rf"$\dfrac{{dx}}{{dt}} = t^{{1/2}}$ and $\dfrac{{dy}}{{dt}} = {k}$, so the length is $\displaystyle\int_0^{{{T}}} \sqrt{{t + {k * k}}}\,dt = \dfrac{{2}}{{3}}\left(t + {k * k}\right)^{{3/2}}\Big|_0^{{{T}}} = \dfrac{{2}}{{3}}\left({m_**3} - {k**3}\right) = {num(key)}$.", key),
        [(num(m_**3 - k**3), r"This is the antiderivative of $\sqrt{t + " + str(k * k) + r"}$ with the factor $\dfrac{2}{3}$ left out.", m_**3 - k**3),
         (num(Rational(2, 3) * m_**3), r"This evaluates the antiderivative at the upper limit only. The value at $t = 0$ must be subtracted.", Rational(2, 3) * m_**3),
         (num(Rational(3, 2) * (m_**3 - k**3)), r"This uses $\dfrac{3}{2}$ for the antiderivative of $\sqrt{u}$. The power rule gives $\dfrac{2}{3}u^{3/2}$.", Rational(3, 2) * (m_**3 - k**3))])
t93_exact_b.max = 99

def t93_circle(r):
    R = r.randint(2, 9); k = r.randint(2, 6); j = r.choice([1, 2, 3, 4, 6]); T = pi / j
    key = R * k * T
    q = rf"A curve is defined by $x = {R}\cos({k}t)$ and $y = {R}\sin({k}t)$ for $0 \le t \le {Lt(T)}$. What is the length of the curve?"
    return mk("easy", "9.3", q, (num(key), rf"$\dfrac{{dx}}{{dt}} = -{R * k}\sin({k}t)$ and $\dfrac{{dy}}{{dt}} = {R * k}\cos({k}t)$, so the speed is ${R * k}$ and the length is ${R * k}\cdot {Lt(T)} = {num(key)}$.", key),
        [(num(R * T), rf"This leaves out the chain rule factor ${k}$ in both derivatives. The speed is ${R * k}$, not ${R}$.", R * T),
         (num(R * R * k * k * T), rf"This integrates $\left(\dfrac{{dx}}{{dt}}\right)^{{2}} + \left(\dfrac{{dy}}{{dt}}\right)^{{2}} = {R * R * k * k}$ without the square root.", R * R * k * k * T),
         (num(k * T), rf"This uses ${k}$ as the speed and drops the factor ${R}$ from the derivatives.", k * T),
         (num(R * k * T / 2), r"This takes half of the correct length.", R * k * T / 2)])
t93_circle.max = 99

def nint2(f, a, b, var=t, pieces=8):
    g = lambdify(var, f, "mpmath")
    pts = [mpf(float(a)) + (mpf(float(b)) - mpf(float(a))) * i / pieces for i in range(pieces + 1)]
    return quad(g, pts)

CAL93 = [(t**2, t**3, 0, [1, 2], "t^{2}", "t^{3}"), (exp(t), t**2, 0, [1, 2], "e^{t}", "t^{2}"), (t * cos(t), t * sin(t), 0, [2, 3, 4], "t\\cos t", "t\\sin t"),
         (3 * cos(t), 2 * sin(2 * t), 0, [2, 3, 4], "3\\cos t", "2\\sin 2t"), (t**3, 3 * t, 0, [1, 2], "t^{3}", "3t"), (log(t), t**2 / 2, 1, [2, 3], "\\ln t", "\\dfrac{t^{2}}{2}"),
         (sin(t) + t, cos(t), 0, [2, 3, 4], "t + \\sin t", "\\cos t"), (t**2 - t, exp(t / 2), 0, [2, 3], "t^{2} - t", "e^{t/2}"), (4 * sin(t), t**2, 0, [2, 3], "4\\sin t", "t^{2}")]
def t93_calc1(r):
    X, Y, a, bs, tx, ty = r.choice(CAL93); b = r.choice(bs)
    xp, yp = diff(X, t), diff(Y, t)
    key = nint2(sqrt(xp**2 + yp**2), a, b)
    chord = sqrt((X.subs(t, b) - X.subs(t, a))**2 + (Y.subs(t, b) - Y.subs(t, a))**2)
    nosq = nint2(xp**2 + yp**2, a, b)
    sab = nint2(Abs(xp) + Abs(yp), a, b)
    chs = dd(key, chord, nosq, sab)
    q = rf"A curve is defined by $x = {tx}$ and $y = {ty}$ for ${a} \le t \le {b}$. To three decimal places, what is the length of the curve?"
    return mk("moderate", "9.3", q, (chs[0], rf"The length is $\displaystyle\int_{{{a}}}^{{{b}}} \sqrt{{\left(\dfrac{{dx}}{{dt}}\right)^{{2}} + \left(\dfrac{{dy}}{{dt}}\right)^{{2}}}}\,dt$. With $\dfrac{{dx}}{{dt}} = {Lt(xp)}$ and $\dfrac{{dy}}{{dt}} = {Lt(yp)}$, a calculator gives ${chs[0]}$."),
        [(chs[1], "This is the straight-line distance between the endpoints of the curve, not the distance along it."),
         (chs[2], "This integrates $\\left(\\dfrac{dx}{dt}\\right)^{2} + \\left(\\dfrac{dy}{dt}\\right)^{2}$ without the square root."),
         (chs[3], "This integrates $\\left|\\dfrac{dx}{dt}\\right| + \\left|\\dfrac{dy}{dt}\\right|$. The speed is the square root of the sum of the squares, which is less than the sum of the absolute values.")], calc=True)
t93_calc1.max = 99

def t93_calc2(r):
    a = r.randint(2, 8); b = r.randint(2, 8)
    if a == b: raise Skip("circle")
    n = r.choice([1, 2]); U = n * pi / 2
    key = nint2(sqrt(a * a * sin(t)**2 + b * b * cos(t)**2), 0, U)
    avg = n * pi * (a + b) / 4
    chord = sqrt((a * cos(U) - a) ** 2 + (b * sin(U)) ** 2)
    nosq = nint2(a * a * sin(t)**2 + b * b * cos(t)**2, 0, U)
    chs = dd(key, avg, chord, nosq)
    q = rf"A curve is defined by $x = {a}\cos t$ and $y = {b}\sin t$ for $0 \le t \le {Lt(U)}$. To three decimal places, what is the length of the curve?"
    return mk("moderate", "9.3", q, (chs[0], rf"$\dfrac{{dx}}{{dt}} = -{a}\sin t$ and $\dfrac{{dy}}{{dt}} = {b}\cos t$. A calculator gives $\displaystyle\int_0^{{{Lt(U)}}} \sqrt{{{a * a}\sin^{{2}} t + {b * b}\cos^{{2}} t}}\,dt = {chs[0]}$."),
        [(chs[1], rf"This treats the curve as part of a circle with radius ${Lt(Rational(a + b, 2))}$, the average of the two semi-axes. The curve is an ellipse, and its length needs the integral."),
         (chs[2], "This is the straight-line distance between the endpoints of the curve."),
         (chs[3], "This integrates the sum of the squares of the derivatives without the square root.")], calc=True)
t93_calc2.max = 99

def t93_meaning(r):
    p = r.randint(0, 4); q_ = p + r.randint(1, 5)
    kind = r.choice(["len", "spd", "dx"])
    if kind == "len":
        q = rf"A particle moves in the $xy$-plane so that its position at time $t$ is $(x(t), y(t))$, where $x$ and $y$ are differentiable. What does $\displaystyle\int_{{{p}}}^{{{q_}}} \sqrt{{\left(x'(t)\right)^{{2}} + \left(y'(t)\right)^{{2}}}}\,dt$ represent?"
        ch = [("The total distance the particle travels from $t = %d$ to $t = %d$" % (p, q_), r"The integrand is the speed, so its integral is the distance traveled along the path."),
              ("The straight-line distance from the position at $t = %d$ to the position at $t = %d$" % (p, q_), r"That distance is $\sqrt{\left(x(b) - x(a)\right)^{2} + \left(y(b) - y(a)\right)^{2}}$, with no integral. The integral adds up speed along the path."),
              ("The speed of the particle at $t = %d$" % q_, r"The speed at one time is the integrand evaluated there, not its integral."),
              ("The average speed of the particle on the interval from $t = %d$ to $t = %d$" % (p, q_), rf"The average speed would be this integral divided by ${q_ - p}$, the length of the interval.")]
    elif kind == "spd":
        q = rf"A particle moves in the $xy$-plane so that its position at time $t$ is $(x(t), y(t))$, where $x$ and $y$ are differentiable. What does $\sqrt{{\left(x'({q_})\right)^{{2}} + \left(y'({q_})\right)^{{2}}}}$ represent?"
        ch = [("The speed of the particle at $t = %d$" % q_, r"The magnitude of the velocity vector $\langle x'(t), y'(t)\rangle$ is the speed."),
              ("The total distance the particle travels from $t = 0$ to $t = %d$" % q_, r"Distance traveled needs an integral of the speed."),
              ("The magnitude of the acceleration at $t = %d$" % q_, r"Acceleration comes from the second derivatives $x''$ and $y''$."),
              ("The slope of the path at $t = %d$" % q_, r"The slope is the quotient $\dfrac{y'(t)}{x'(t)}$, not the square root of a sum of squares.")]
    else:
        q = rf"A particle moves in the $xy$-plane so that its position at time $t$ is $(x(t), y(t))$, where $x$ and $y$ are differentiable. What does $\displaystyle\int_{{{p}}}^{{{q_}}} x'(t)\,dt$ represent?"
        ch = [("The change in the $x$-coordinate of the particle from $t = %d$ to $t = %d$" % (p, q_), r"By the Fundamental Theorem of Calculus the integral equals $x(b) - x(a)$."),
              ("The total distance the particle travels from $t = %d$ to $t = %d$" % (p, q_), r"Distance traveled needs the speed, which uses both $x'$ and $y'$."),
              ("The length of the path from $t = %d$ to $t = %d$" % (p, q_), r"Path length needs $\sqrt{\left(x'\right)^{2} + \left(y'\right)^{2}}$ in the integrand."),
              ("The $x$-coordinate of the particle at $t = %d$" % q_, r"The integral gives the change in $x$, which is $x(b) - x(a)$, not $x(b)$.")]
    return mk("easy", "9.3", q, (text_choice(ch[0][0]), ch[0][1]), [(text_choice(c), w) for c, w in ch[1:]])
t93_meaning.max = 99

def t93_spiral(r):
    k = r.choice([1, 2, 3]); mm = r.choice([2, 3])
    key = sqrt(k * k + 1) * (mm**k - 1) / Rational(k)
    X, Y = exp(k * t) * cos(t), exp(k * t) * sin(t)
    assert same(sqrt(diff(X, t)**2 + diff(Y, t)**2), sqrt(k * k + 1) * exp(k * t))
    q = rf"A curve is defined by $x = e^{{{co(k)}t}}\cos t$ and $y = e^{{{co(k)}t}}\sin t$ for $0 \le t \le \ln {mm}$. What is the length of the curve?"
    return mk("difficult", "9.3", q, (num(key), rf"$\left(\dfrac{{dx}}{{dt}}\right)^{{2}} + \left(\dfrac{{dy}}{{dt}}\right)^{{2}} = {k * k + 1}e^{{{co(2 * k)}t}}$, so the speed is $\sqrt{{{k * k + 1}}}\,e^{{{co(k)}t}}$ and the length is $\sqrt{{{k * k + 1}}}\displaystyle\int_0^{{\ln {mm}}} e^{{{co(k)}t}}\,dt = {num(key)}$.", key),
        [(num(sqrt(k * k + 1) * (mm**k - 1)), rf"This leaves out the factor $\dfrac{{1}}{{{k}}}$ from integrating $e^{{{co(k)}t}}$.", sqrt(k * k + 1) * (mm**k - 1)),
         (num((k + 1) * (mm**k - 1) / Rational(k)), rf"This replaces $\sqrt{{{k * k + 1}}}$ with ${k + 1}$. The square root of a sum is not the sum of the square roots.", (k + 1) * (mm**k - 1) / Rational(k)),
         (num(sqrt(k * k + 1) * (mm**k - 1) * k), rf"This multiplies by ${k}$ instead of dividing by ${k}$ when integrating $e^{{{co(k)}t}}$.", sqrt(k * k + 1) * (mm**k - 1) * k),
         (num(sqrt(k * k + 1) * mm**k / Rational(k)), r"This evaluates the antiderivative at the upper limit only. The value at $t = 0$ must be subtracted.", sqrt(k * k + 1) * mm**k / Rational(k))])
t93_spiral.max = 99

# ================================================================== 9.4 defining and differentiating vector-valued functions
def rvec(X, Y):
    return rf"\mathbf{{r}}(t) = {V(X, Y)}"

def t94_vel_poly(r):
    X = rpoly(r, r.choice([2, 3]), -4, 5, zero_const=True); Y = rpoly(r, r.choice([2, 3]), -4, 5, zero_const=True); t0 = r.choice([1, 2, 3, -1, -2])
    xp, yp = diff(X, t), diff(Y, t)
    a, b = xp.subs(t, t0), yp.subs(t, t0)
    if a == 0 or b == 0 or a == b: raise Skip("bad")
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$. What is the velocity vector at $t = {t0}$?"
    return mk("easy", "9.4", q, (V(a, b), rf"$\mathbf{{v}}(t) = \mathbf{{r}}'(t) = {V(xp, yp)}$, so $\mathbf{{v}}({t0}) = {V(a, b)}$.", (a, b)),
        [(V(X.subs(t, t0), Y.subs(t, t0)), r"This is the position $\mathbf{r}(" + str(t0) + r")$. The velocity is the derivative of the position.", (X.subs(t, t0), Y.subs(t, t0))),
         (V(b, a), r"This swaps the components. The $x$-component of the velocity is $x'(t)$ and the $y$-component is $y'(t)$.", (b, a)),
         (V(a, Y.subs(t, t0)), r"This differentiates only the first component. Both components of $\mathbf{r}(t)$ must be differentiated.", (a, Y.subs(t, t0))),
         (num(Rational(b, a)), r"This is the slope $\dfrac{y'}{x'}$, a number. The velocity is a vector with both components.", None)])
t94_vel_poly.max = 99

def t94_vel_mixed(r):
    a = r.randint(1, 5); b = r.randint(1, 5); k = r.randint(2, 4); mm = r.randint(2, 5)
    f = r.randrange(3)
    if f == 0:
        X, Y, Xn, Yn = a * exp(k * t), b * sin(mm * t), a * exp(k * t), b * cos(mm * t)
    elif f == 1:
        X, Y, Xn, Yn = a * sin(k * t), b * exp(mm * t), a * cos(k * t), b * exp(mm * t)
    else:
        X, Y, Xn, Yn = a * cos(k * t) + a * t, b * log(mm * t + 1), -a * sin(k * t) + a, b / (mm * t + 1)
    t0 = 0
    xp, yp = diff(X, t).subs(t, t0), diff(Y, t).subs(t, t0)
    wn = (Xn.subs(t, t0), Yn.subs(t, t0))
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$. What is the velocity vector at $t = 0$?"
    return mk("moderate", "9.4", q, (V(xp, yp), rf"$\mathbf{{v}}(t) = {V(diff(X, t), diff(Y, t))}$, so $\mathbf{{v}}(0) = {V(xp, yp)}$.", (xp, yp)),
        [(V(*wn), r"This leaves out the chain rule factor in at least one component. The derivative of a function of $kt$ carries the factor $k$.", wn),
         (V(X.subs(t, 0), Y.subs(t, 0)), r"This is the position $\mathbf{r}(0)$. The velocity is the derivative of the position.", (X.subs(t, 0), Y.subs(t, 0))),
         (V(yp, xp), r"This swaps the components of the velocity.", (yp, xp)),
         (V(-xp, yp), r"This has the wrong sign on the first component.", (-xp, yp))])
t94_vel_mixed.max = 99

def t94_speed(r):
    X = rpoly(r, r.choice([2, 3]), -4, 5, zero_const=True); Y = rpoly(r, 2, -5, 5, zero_const=True); t0 = r.choice([1, 2, 3, -1, -2])
    xp, yp = diff(X, t), diff(Y, t)
    a, b = xp.subs(t, t0), yp.subs(t, t0)
    if a == 0 or b == 0 or abs(a) == abs(b): raise Skip("bad")
    key = sqrt(a * a + b * b)
    pos = sqrt(X.subs(t, t0)**2 + Y.subs(t, t0)**2)
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$. What is the speed of the particle at $t = {t0}$?"
    return mk("moderate", "9.4", q, (num(key), rf"$\mathbf{{v}}({t0}) = {V(a, b)}$, so the speed is $\sqrt{{\left({a}\right)^{{2}} + \left({b}\right)^{{2}}}} = {num(key)}$.", key),
        [(num(a * a + b * b), r"This is the sum of the squares of the components, without the square root.", a * a + b * b),
         (num(Abs(a) + Abs(b)), r"This adds the absolute values of the components. The speed is the magnitude of the velocity vector, the square root of the sum of the squares.", Abs(a) + Abs(b)),
         (num(pos), r"This is the distance of the particle from the origin, the magnitude of the position vector, not the speed.", pos),
         (num(sqrt(Abs(a) + Abs(b))), r"This takes the square root of the sum of the components without squaring them.", sqrt(Abs(a) + Abs(b)))])
t94_speed.max = 99

def t94_acc(r):
    a = r.randint(1, 4); b = r.randint(-3, 3); c = r.randint(-4, 4); k = r.randint(2, 4); s_ = r.randint(1, 5)
    kind = r.choice(["exp", "sin", "cos", "ln"])
    if kind == "exp":
        Y = s_ * exp(k * t); Yw = s_ * k * exp(k * t)
        why = rf"This has the factor ${k}$ once. Each differentiation of $e^{{{k}t}}$ multiplies by ${k}$, so the second derivative has the factor ${k * k}$."
    elif kind == "sin":
        Y = s_ * sin(k * t); Yw = -s_ * k * sin(k * t)
        why = rf"This has the factor ${k}$ once. Each differentiation multiplies by ${k}$, so the second derivative has the factor ${k * k}$."
    elif kind == "cos":
        Y = s_ * cos(k * t); Yw = -s_ * k * cos(k * t)
        why = rf"This has the factor ${k}$ once. Each differentiation multiplies by ${k}$, so the second derivative has the factor ${k * k}$."
    else:
        Y = s_ * log(t); Yw = -s_ / t
        why = r"The first derivative is $\dfrac{" + str(s_) + r"}{t}$, whose derivative has $t^{2}$ in the denominator, not $t$."
    X = a * t**3 + b * t**2 + c * t
    key = (expand(diff(X, t, 2)), diff(Y, t, 2))
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$ for $t > 0$. Which vector is the acceleration $\mathbf{{a}}(t)$?"
    wrongs = [(V(expand(diff(X, t)), diff(Y, t)), r"This is the velocity vector $\mathbf{r}'(t)$. The acceleration is the second derivative.", (diff(X, t), diff(Y, t))),
              (V(key[0], Yw), why, (key[0], Yw)),
              (V(expand(diff(X, t, 3)), diff(Y, t, 3)), r"This is the third derivative. The acceleration is the second derivative of the position.", (diff(X, t, 3), diff(Y, t, 3))),
              (V(key[1], key[0]), r"This swaps the components of the acceleration.", (key[1], key[0]))]
    return mk("moderate", "9.4", q, (V(*key), rf"Differentiating each component twice gives $\mathbf{{a}}(t) = {V(*key)}$.", key), wrongs)
t94_acc.max = 99

def t94_accmag(r):
    a = r.randint(1, 3); b = r.randint(-3, 3); c = r.randint(1, 3); d = r.randint(-3, 3); t0 = r.choice([1, 2, 3, -1])
    X = a * t**3 + b * t**2 + 2 * t; Y = c * t**3 + d * t
    ax, ay = diff(X, t, 2).subs(t, t0), diff(Y, t, 2).subs(t, t0)
    vx, vy = diff(X, t).subs(t, t0), diff(Y, t).subs(t, t0)
    if ax == 0 or ay == 0 or abs(ax) == abs(ay): raise Skip("bad")
    key = sqrt(ax * ax + ay * ay)
    spd = sqrt(vx * vx + vy * vy)
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$. What is the magnitude of the acceleration vector at $t = {t0}$?"
    return mk("moderate", "9.4", q, (num(key), rf"$\mathbf{{a}}(t) = {V(expand(diff(X, t, 2)), expand(diff(Y, t, 2)))}$, so $\mathbf{{a}}({t0}) = {V(ax, ay)}$ and its magnitude is $\sqrt{{\left({ax}\right)^{{2}} + \left({ay}\right)^{{2}}}} = {num(key)}$.", key),
        [(num(spd), r"This is the speed, the magnitude of the velocity vector. The question asks for the magnitude of the acceleration.", spd),
         (num(ax * ax + ay * ay), r"This is the sum of the squares of the components, without the square root.", ax * ax + ay * ay),
         (num(Abs(ax) + Abs(ay)), r"This adds the absolute values of the components of the acceleration instead of finding the magnitude.", Abs(ax) + Abs(ay)),
         (num(ax + ay), r"This adds the components of the acceleration. The magnitude of a vector is the square root of the sum of the squares of its components.", ax + ay)])
t94_accmag.max = 99

def t94_limit(r):
    a = r.randint(2, 7); b = r.randint(2, 7)
    kind = r.choice(["lin", "sq"])
    if kind == "lin":
        key = (a, b)
        q = rf"What is $\displaystyle\lim_{{t \to 0}} \left\langle \dfrac{{\sin({a}t)}}{{t}}, \dfrac{{e^{{{b}t}} - 1}}{{t}} \right\rangle$?"
        wr = [((1, 1), r"This treats each quotient as if the coefficient were $1$. The limit of $\dfrac{\sin(kt)}{t}$ is $k$, and the limit of $\dfrac{e^{kt} - 1}{t}$ is $k$ as well."),
              ((0, 0), r"This substitutes $t = 0$ in the numerators only. Each quotient has the form $\dfrac{0}{0}$, so the limits need L'Hospital's Rule or a known limit."),
              ((a, 1), rf"The first component is correct, but the second is $\dfrac{{e^{{{b}t}} - 1}}{{t}}$, whose limit is ${b}$ by L'Hospital's Rule, not $1$."),
              ((1, b), rf"The second component is correct, but the first is $\dfrac{{\sin({a}t)}}{{t}}$, whose limit is ${a}$ by L'Hospital's Rule, not $1$.")]
        why = rf"By L'Hospital's Rule, $\displaystyle\lim_{{t \to 0}} \dfrac{{\sin({a}t)}}{{t}} = \lim_{{t \to 0}} {a}\cos({a}t) = {a}$ and $\displaystyle\lim_{{t \to 0}} \dfrac{{e^{{{b}t}} - 1}}{{t}} = \lim_{{t \to 0}} {b}e^{{{b}t}} = {b}$."
    else:
        key = (Rational(a * a, 2), b)
        q = rf"What is $\displaystyle\lim_{{t \to 0}} \left\langle \dfrac{{1 - \cos({a}t)}}{{t^{{2}}}}, \dfrac{{\ln(1 + {b}t)}}{{t}} \right\rangle$?"
        wr = [((Rational(a, 2), b), rf"This has $\dfrac{{{a}}}{{2}}$ for the first limit. Two applications of L'Hospital's Rule produce ${a}^{{2}} = {a * a}$ in the numerator, because the chain rule factor ${a}$ appears twice."),
              ((a * a, b), r"This leaves out the $2$ in the denominator. The second derivative of $t^{2}$ is $2$, so the limit is half of what this choice shows."),
              ((Rational(a * a, 2), 1), rf"The first component is correct, but the limit of $\dfrac{{\ln(1 + {b}t)}}{{t}}$ is ${b}$, not $1$."),
              ((0, b), rf"The first quotient has the form $\dfrac{{0}}{{0}}$, and its limit is $\dfrac{{{a * a}}}{{2}}$, not $0$.")]
        why = rf"Applying L'Hospital's Rule twice gives $\displaystyle\lim_{{t \to 0}} \dfrac{{1 - \cos({a}t)}}{{t^{{2}}}} = \dfrac{{{a * a}}}{{2}}$, and once gives $\displaystyle\lim_{{t \to 0}} \dfrac{{\ln(1 + {b}t)}}{{t}} = {b}$."
    return mk("moderate", "9.4", q, (V(*key), why, key), [(V(*w), y_, w) for w, y_ in wr])
t94_limit.max = 99

def t94_direction(r):
    X = rpoly(r, 2, -5, 5, zero_const=True); Y = rpoly(r, 2, -5, 5, zero_const=True); t0 = r.choice([1, 2, 3, -1, -2, 4])
    a, b = diff(X, t).subs(t, t0), diff(Y, t).subs(t, t0)
    if a == 0 or b == 0: raise Skip("zero")
    def txt(sx, sy):
        return f"To the {'right' if sx > 0 else 'left'} and {'up' if sy > 0 else 'down'}"
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$. In which direction is the particle moving at $t = {t0}$?"
    out = []
    for sx, sy in [(-a, b), (a, -b), (-a, -b)]:
        parts = []
        if sx != a: parts.append(rf"$x'({t0}) = {a}$ is {'positive' if a > 0 else 'negative'}, so the particle is moving to the {'right' if a > 0 else 'left'}")
        if sy != b: parts.append(rf"$y'({t0}) = {b}$ is {'positive' if b > 0 else 'negative'}, so the particle is moving {'up' if b > 0 else 'down'}")
        out.append((text_choice(txt(sx, sy)), "Here " + ", and ".join(parts) + "."))
    return mk("easy", "9.4", q, (text_choice(txt(a, b)), rf"$\mathbf{{v}}({t0}) = {V(a, b)}$. The $x$-component is {'positive' if a > 0 else 'negative'} and the $y$-component is {'positive' if b > 0 else 'negative'}, so the particle moves {txt(a, b).lower()}."), out)
t94_direction.max = 99

def t94_parallel(r):
    X = rpoly(r, 2, -4, 5, zero_const=True); Y = rpoly(r, 3, -3, 4, zero_const=True); t0 = r.choice([1, 2, -1, 3])
    a, b = diff(X, t).subs(t, t0), diff(Y, t).subs(t, t0)
    x0, y0 = X.subs(t, t0), Y.subs(t, t0)
    if a == 0 or b == 0 or a == b: raise Skip("bad")
    q = rf"A curve is traced by $\mathbf{{r}}(t) = {V(X, Y)}$. Which vector is parallel to the line tangent to the curve at $t = {t0}$?"
    return mk("moderate", "9.4", q, (V(a, b), rf"A tangent vector is $\mathbf{{r}}'({t0}) = {V(a, b)}$.", (a, b)),
        [(V(b, a), r"This swaps the components of $\mathbf{r}'(t)$. Its slope is the reciprocal of the slope of the tangent line.", (b, a)),
         (V(-b, a), r"This is perpendicular to the tangent vector, so it points along the normal line, not the tangent line.", (-b, a)),
         (V(x0, y0), r"This is the position vector $\mathbf{r}(" + str(t0) + r")$, which points from the origin to the point. The tangent direction comes from the derivative.", (x0, y0))])
t94_parallel.max = 99

def t94_rest(r):
    s = r.randint(1, 7); u = r.randint(1, 7)
    if s == u or (s + u) % 2: raise Skip("bad")
    X = t**3 - Rational(3 * (s + u), 2) * t**2 + 3 * s * u * t; Y = t**2 - 2 * s * t
    assert same(diff(X, t), 3 * (t - s) * (t - u)) and same(diff(Y, t), 2 * (t - s))
    mid = Rational(s + u, 2)
    q = rf"The position of a particle at time $t \ge 0$ is $\mathbf{{r}}(t) = {V(X, Y)}$. At what time is the particle at rest?"
    return mk("moderate", "9.4", q, (f"t = {s}", rf"$\mathbf{{v}}(t) = \left\langle 3(t - {s})(t - {u}), 2(t - {s}) \right\rangle$. The particle is at rest when both components are zero. Both are zero only at $t = {s}$."),
        [(f"t = {u}", rf"At $t = {u}$ the first component is zero, but $y'({u}) = {2 * (u - s)}$ is not. Both components must be zero."),
         (rf"t = {s} \text{{ and }} t = {u}", rf"The first component is zero at both times, but the second is zero only at $t = {s}$."),
         (f"t = {mid}", rf"This is where $x''(t) = 0$. Being at rest requires $x'(t) = 0$ and $y'(t) = 0$.")])
t94_rest.max = 99

CAL94 = [(exp(t / 2) + t, t**2 - sin(t), "e^{t/2} + t", "t^{2} - \\sin t"), (t * cos(t), exp(-t) + t, "t\\cos t", "e^{-t} + t"), (sin(2 * t) + t**2, cos(t) * t, "\\sin 2t + t^{2}", "t\\cos t"), (log(t + 1) * t, exp(t) - 2 * t, "t\\ln(t + 1)", "e^{t} - 2t"), (t**3 - t, sin(3 * t) + t, "t^{3} - t", "\\sin 3t + t")]
def t94_calc(r):
    X, Y, tx, ty = r.choice(CAL94); t0 = r.choice([Rational(1, 2), 1, Rational(3, 2), 2, 3])
    a, b = N(diff(X, t).subs(t, t0), 20), N(diff(Y, t).subs(t, t0), 20)
    key = sqrt(a * a + b * b)
    pos = sqrt(N(X.subs(t, t0), 20)**2 + N(Y.subs(t, t0), 20)**2)
    chs = dd(key, a * a + b * b, abs(a) + abs(b), pos)
    tt = Lt(t0)
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = \left\langle {tx}, {ty} \right\rangle$. To three decimal places, what is the speed of the particle at $t = {tt}$?"
    return mk("moderate", "9.4", q, (chs[0], rf"$\mathbf{{v}}(t) = \left\langle {Lt(diff(X, t))}, {Lt(diff(Y, t))} \right\rangle$. At $t = {tt}$, $\mathbf{{v}} = \langle {d3(a)}, {d3(b)} \rangle$, so the speed is $\sqrt{{\left({d3(a)}\right)^{{2}} + \left({d3(b)}\right)^{{2}}}} = {chs[0]}$."),
        [(chs[1], "This is the sum of the squares of the velocity components, without the square root."),
         (chs[2], "This adds the absolute values of the components. The speed is the magnitude of the velocity vector."),
         (chs[3], "This is the distance of the particle from the origin, the magnitude of the position vector, not the speed.")], calc=True)
t94_calc.max = 99

def t94_prod(r):
    f = r.randrange(2); k = r.randint(2, 4); a = r.randint(1, 5)
    if f == 0:
        X, Y = t * exp(k * t), log(t**2 + a)
        key = (diff(X, t), diff(Y, t)); nopr = k * exp(k * t); nochn = 1 / (t**2 + a)
    else:
        X, Y = t**2 * sin(t), exp(k * t**2)
        key = (diff(X, t), diff(Y, t)); nopr = 2 * t * cos(t); nochn = exp(k * t**2)
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$. Which vector is the velocity $\mathbf{{v}}(t)$?"
    return mk("difficult", "9.4", q, (V(*key), rf"The first component needs the product rule and the second needs the chain rule, so $\mathbf{{v}}(t) = {V(*key)}$.", key),
        [(V(nopr, key[1]), r"The first component takes the derivative of each factor of the product and multiplies them. The product rule gives $f'g + fg'$.", (nopr, key[1])),
         (V(key[0], nochn), r"The second component leaves out the chain rule factor, the derivative of the inner function.", (key[0], nochn)),
         (V(nopr, nochn), r"This misses the product rule in the first component and the chain rule in the second.", (nopr, nochn)),
         (V(key[1], key[0]), r"This swaps the components of the velocity.", (key[1], key[0]))])
t94_prod.max = 99

def t94_param(r):
    kind = r.choice(["parab", "line", "circle"])
    if kind == "parab":
        a = r.randint(2, 6); b = r.randint(-5, 5)
        fx = a * x**2 + b
        right = (t, a * t**2 + b)
        cands = [(a * t**2 + b, t), (t**2, a * t + b), (a * t, t**2 + b), (t, a * t + b**2)]
        qq = rf"Which vector-valued function traces the curve $y = {Lt(fx)}$ as $t$ ranges over all real numbers?"
        def fits(c):
            return simplify(c[1] - fx.subs(x, c[0])) == 0
        why_r = rf"With $x = t$, $y = {Lt(fx.subs(x, t))}$, so $\mathbf{{r}}(t) = {V(*right)}$ satisfies $y = {Lt(fx)}$."
        reasons = [r"This swaps the roles of $x$ and $y$.", None, None, None]
    elif kind == "line":
        a = r.randint(2, 7); b = r.randint(-6, 6)
        fx = a * x + b
        right = (t, a * t + b)
        cands = [(a * t + b, t), (t, t + b), (a * t, t + b), (t + b, a * t)]
        qq = rf"Which vector-valued function traces the line $y = {Lt(fx)}$ as $t$ ranges over all real numbers?"
        def fits(c):
            return simplify(c[1] - fx.subs(x, c[0])) == 0
        why_r = rf"With $x = t$, $y = {Lt(fx.subs(x, t))}$, so $\mathbf{{r}}(t) = {V(*right)}$ satisfies $y = {Lt(fx)}$."
        reasons = [r"This swaps the roles of $x$ and $y$.", None, None, None]
    else:
        R = r.randint(2, 9)
        right = (R * cos(t), R * sin(t))
        cands = [(R**2 * cos(t), R**2 * sin(t)), (cos(R * t), sin(R * t)), (R * cos(t), R * cos(t)), (R * sin(t), R * cos(t) + 1)]
        qq = rf"Which vector-valued function traces the circle $x^{{2}} + y^{{2}} = {R * R}$ as $t$ ranges over $0 \le t \le 2\pi$?"
        def fits(c):
            return simplify(c[0]**2 + c[1]**2 - R * R) == 0
        why_r = rf"Here $x^{{2}} + y^{{2}} = {R * R}\cos^{{2}} t + {R * R}\sin^{{2}} t = {R * R}$, and $t$ from $0$ to $2\pi$ traces the whole circle."
        reasons = [rf"Here $x^{{2}} + y^{{2}} = {R**4}$, a circle of radius ${R * R}$. The radius must be ${R}$.", rf"Here $x^{{2}} + y^{{2}} = 1$, a circle of radius $1$. The radius ${R}$ must multiply the trigonometric functions.",
                   r"Here $x = y$ at every point, so the curve is a line segment, not a circle.", r"This is not a circle centered at the origin, because the second component has an added constant $1$."]
    ws = []
    for i, c in enumerate(cands):
        if fits(c):
            continue
        rs = reasons[i] if reasons[i] else (rf"Here $y = {Lt(simplify(c[1]))}$ is not ${Lt(fx)}$ when $x = {Lt(c[0])}$. Substituting $x$ into the equation does not give $y$." if kind != "circle" else "This does not satisfy the equation.")
        ws.append((V(*c), rs))
    assert fits(right)
    return mk("easy", "9.4", qq, (V(*right), why_r), ws)
t94_param.max = 99

# ================================================================== 9.5 integrating vector-valued functions
def defint(f, a, b):
    return simplify(integrate(f, (t, a, b)))

def t95_def(r):
    X = rpoly(r, r.choice([1, 2, 3]), -4, 6); Y = rpoly(r, r.choice([1, 2, 3]), -4, 6)
    p, q_ = r.choice([(0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (-1, 1), (-1, 2), (0, 4)])
    key = (defint(X, p, q_), defint(Y, p, q_))
    FX, FY = integrate(X, t), integrate(Y, t)
    up = (FX.subs(t, q_), FY.subs(t, q_))
    der = (diff(X, t).subs(t, q_) - diff(X, t).subs(t, p), diff(Y, t).subs(t, q_) - diff(Y, t).subs(t, p))
    # power rule error: t^n -> t^(n+1) with no division
    def nodiv(P):
        pl = Poly(P, t); e = sum(c * t**(m_[0] + 1) for m_, c in pl.terms()); return e.subs(t, q_) - e.subs(t, p)
    wd = (nodiv(X), nodiv(Y))
    q = rf"What is $\displaystyle\int_{{{p}}}^{{{q_}}} {V(X, Y)}\,dt$?"
    return mk("easy", "9.5", q, (V(*key), rf"Integrate each component: $\displaystyle\int_{{{p}}}^{{{q_}}} \left({Lt(X)}\right)dt = {Lt(key[0])}$ and $\displaystyle\int_{{{p}}}^{{{q_}}} \left({Lt(Y)}\right)dt = {Lt(key[1])}$.", key),
        [(V(*up), rf"This evaluates the antiderivatives at the upper limit ${q_}$ only. The values at ${p}$ must be subtracted.", up),
         (V(*der), r"This differentiates each component and evaluates the change in the derivative, instead of integrating.", der),
         (V(*wd), r"This raises each power by one without dividing by the new exponent.", wd),
         (V(key[1], key[0]), r"This swaps the components of the answer.", (key[1], key[0]))])
t95_def.max = 99

def t95_trig(r):
    a = r.randint(1, 6); b = r.randint(1, 6); mm = r.randint(2, 4)
    U = r.choice([pi / (2 * mm), pi / mm, pi / (3 * mm)])
    kx, ky = r.choice([("sin", "cos"), ("cos", "sin"), ("sin", "sin"), ("cos", "cos")])
    fn = {"sin": sin, "cos": cos}
    F = {"sin": lambda c: -c * cos(mm * t) / mm, "cos": lambda c: c * sin(mm * t) / mm}
    NC = {"sin": lambda c: -c * cos(mm * t), "cos": lambda c: c * sin(mm * t)}     # drops the 1/m
    SG = {"sin": lambda c: c * cos(mm * t) / mm, "cos": lambda c: -c * sin(mm * t) / mm}
    X, Y = a * fn[kx](mm * t), b * fn[ky](mm * t)
    ev = lambda f: simplify(f.subs(t, U) - f.subs(t, 0))
    key = (ev(F[kx](a)), ev(F[ky](b)))
    nc = (ev(NC[kx](a)), ev(NC[ky](b)))
    sg = (ev(SG[kx](a)), ev(SG[ky](b)))
    dv = (simplify(diff(X, t).subs(t, U) - diff(X, t).subs(t, 0)), simplify(diff(Y, t).subs(t, U) - diff(Y, t).subs(t, 0)))
    assert same(key[0], integrate(X, (t, 0, U))) and same(key[1], integrate(Y, (t, 0, U)))
    q = rf"What is $\displaystyle\int_{{0}}^{{{Lt(U)}}} {V(X, Y)}\,dt$?"
    return mk("moderate", "9.5", q, (V(*key), rf"$\displaystyle\int {Lt(X)}\,dt = {Lt(F[kx](a))}$ and $\displaystyle\int {Lt(Y)}\,dt = {Lt(F[ky](b))}$. Evaluating from $0$ to ${Lt(U)}$ gives ${V(*key)}$.", key),
        [(V(*nc), rf"This leaves out the factor $\dfrac{{1}}{{{mm}}}$ in each antiderivative. The derivative of ${mm}t$ is ${mm}$, so the antiderivative of $\sin({mm}t)$ or $\cos({mm}t)$ is divided by ${mm}$.", nc),
         (V(*sg), r"This has the wrong sign on each antiderivative. The antiderivative of $\sin$ is $-\cos$ and the antiderivative of $\cos$ is $\sin$.", sg),
         (V(*dv), r"This differentiates each component instead of integrating it.", dv),
         (V(key[1], key[0]), r"This swaps the components of the answer.", (key[1], key[0]))])
t95_trig.max = 99

def ex_(n):
    return "e" if n == 1 else f"e^{{{n}}}"

def t95_exp(r):
    a = r.randint(1, 5); b = r.randint(1, 6); k = r.choice([1, 2, 3])
    p, q_ = r.choice([(1, 2), (1, 3), (2, 4), (1, 4)])
    X, Y = a * exp(k * t), b / t
    dif = f"{ex_(k * q_)} - {ex_(k * p)}"
    cf = Rational(a, k)
    kx = rf"{'' if cf == 1 else Lt(cf)}\left({dif}\right)"
    ky = Lt(b * log(Rational(q_, p)))
    vx = cf * (exp(k * q_) - exp(k * p)); vy = b * log(Rational(q_, p))
    ncv = a * (exp(k * q_) - exp(k * p)); ddv = a * k * (exp(k * q_) - exp(k * p))
    wyv = b * (Rational(1, p) - Rational(1, q_)); wrongv = b * (q_ - p)
    kcf = lambda c: "" if c == 1 else str(c)
    q = rf"What is $\displaystyle\int_{{{p}}}^{{{q_}}} {V(X, Y)}\,dt$?"
    return mk("moderate", "9.5", q, (rf"\left\langle {kx}, {ky} \right\rangle", rf"$\displaystyle\int {kcf(a)}e^{{{co(k)}t}}\,dt = \dfrac{{{kcf(a)}e^{{{co(k)}t}}}}{{{k}}}$ and $\displaystyle\int \dfrac{{{b}}}{{t}}\,dt = {b}\ln t$. Evaluating from ${p}$ to ${q_}$ gives the vector shown." if k != 1 else rf"$\displaystyle\int {kcf(a)}e^{{t}}\,dt = {kcf(a)}e^{{t}}$ and $\displaystyle\int \dfrac{{{b}}}{{t}}\,dt = {b}\ln t$. Evaluating from ${p}$ to ${q_}$ gives the vector shown.", (vx, vy)),
        [(rf"\left\langle {kcf(a)}\left({dif}\right), {ky} \right\rangle", rf"This leaves out the factor $\dfrac{{1}}{{{k}}}$ from the antiderivative of $e^{{{co(k)}t}}$.", (ncv, vy)),
         (rf"\left\langle {kcf(a * k)}\left({dif}\right), {ky} \right\rangle", r"This multiplies the first component by $k$ instead of dividing by $k$, as if differentiating.", (ddv, vy)),
         (rf"\left\langle {kx}, {Lt(wyv)} \right\rangle", rf"This uses $-\dfrac{{{b}}}{{t}}$ as the antiderivative of $\dfrac{{{b}}}{{t}}$, from the power rule. The antiderivative of $\dfrac{{1}}{{t}}$ is $\ln t$.", (vx, wyv)),
         (rf"\left\langle {kx}, {Lt(wrongv)} \right\rangle", r"This treats the second component as a constant when evaluating. The antiderivative of $\dfrac{1}{t}$ is $\ln t$.", (vx, wrongv))])
t95_exp.max = 99

def t95_position(r):
    X = rpoly(r, r.choice([1, 2]), -3, 5); Y = rpoly(r, r.choice([1, 2]), -3, 5)
    p = r.randint(-5, 6); q0 = r.randint(-5, 6); T = r.randint(1, 3)
    key = (p + defint(X, 0, T), q0 + defint(Y, 0, T))
    nin = (defint(X, 0, T), defint(Y, 0, T))
    vT = (X.subs(t, T), Y.subs(t, T))
    xo = (p + defint(X, 0, T), defint(Y, 0, T))
    if key[0] == nin[0] and key[1] == nin[1]: raise Skip("no initial")
    q = rf"A particle moves in the plane with velocity vector $\mathbf{{v}}(t) = {V(X, Y)}$ for $t \ge 0$. At $t = 0$ the particle is at the point $({p}, {q0})$. What is the position of the particle at $t = {T}$?"
    return mk("moderate", "9.5", q, (V(*key), rf"$\mathbf{{r}}({T}) = \mathbf{{r}}(0) + \displaystyle\int_0^{{{T}}} \mathbf{{v}}(t)\,dt = \langle {p}, {q0} \rangle + {V(*nin)} = {V(*key)}$.", key),
        [(V(*nin), r"This is the displacement $\displaystyle\int_0^{" + str(T) + r"} \mathbf{v}(t)\,dt$. The initial position $\langle " + f"{p}, {q0}" + r" \rangle$ must be added.", nin),
         (V(*vT), rf"This is the velocity $\mathbf{{v}}({T})$, not the position. The position comes from integrating the velocity.", vT),
         (V(*xo), r"This adds the initial position to the $x$-coordinate only. Both coordinates need the initial value.", xo),
         (V(key[1], key[0]), r"This swaps the components of the position.", (key[1], key[0]))])
t95_position.max = 99

def t95_posformula(r):
    a = r.randint(1, 5); b = r.randint(-4, 4); c = r.randint(1, 5); p = r.randint(-4, 5); q0 = r.randint(-4, 5)
    kind = r.choice(["cos", "sin", "exp"])
    X = a * t + b
    if kind == "cos": Y = c * cos(t)
    elif kind == "sin": Y = c * sin(t)
    else: Y = c * exp(t)
    s_ = Symbol("s")
    rx = p + integrate(X.subs(t, s_), (s_, 0, t)); ry = q0 + integrate(Y.subs(t, s_), (s_, 0, t))
    key = (expand(rx), simplify(ry))
    disp = (expand(rx - p), simplify(ry - q0))
    noC = (expand(integrate(X, t)), integrate(Y, t))
    swp = (expand(rx - p + q0), simplify(ry - q0 + p))
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = {V(X, Y)}$. At $t = 0$ the particle is at the point $({p}, {q0})$. Which vector is the position $\mathbf{{r}}(t)$?"
    return mk("moderate", "9.5", q, (V(*key), rf"Integrating gives $\mathbf{{r}}(t) = {V(*noC)} + \mathbf{{C}}$. The condition $\mathbf{{r}}(0) = \langle {p}, {q0} \rangle$ fixes the constant vector, so $\mathbf{{r}}(t) = {V(*key)}$.", key),
        [(V(*disp), r"This is $\displaystyle\int_0^{t} \mathbf{v}(s)\,ds$ and leaves out the initial position.", disp),
         (V(*noC), r"This drops the constant of integration. The initial position determines it.", noC),
         (V(*swp), r"This adds the initial $x$-coordinate to the $y$-component and the initial $y$-coordinate to the $x$-component.", swp)])
t95_posformula.max = 99

def t95_acc2(r):
    a1 = r.randint(-3, 4); a0 = r.randint(-3, 4); b1 = r.randint(-3, 4); b0 = r.randint(-3, 4)
    if a1 == 0 and a0 == 0 or b1 == 0 and b0 == 0: raise Skip("zero")
    v1 = r.randint(-4, 5); v2 = r.randint(-4, 5); p = r.randint(-4, 5); q0 = r.randint(-4, 5); T = r.randint(1, 3)
    A = (a1 * t + a0, b1 * t + b0)
    vx = v1 + defint(A[0], 0, t) if False else None
    s_ = Symbol("s")
    VX = v1 + integrate(A[0].subs(t, s_), (s_, 0, t)); VY = v2 + integrate(A[1].subs(t, s_), (s_, 0, t))
    RX = p + integrate(VX.subs(t, s_), (s_, 0, t)); RY = q0 + integrate(VY.subs(t, s_), (s_, 0, t))
    key = (RX.subs(t, T), RY.subs(t, T))
    nov = (p + integrate(integrate(A[0], t), (t, 0, T)) if False else key[0] - v1 * T, key[1] - v2 * T)
    nop = (key[0] - p, key[1] - q0)
    vT = (VX.subs(t, T), VY.subs(t, T))
    if len({key, nov, nop, vT}) < 4: raise Skip("collide")
    q = rf"A particle moves in the plane with acceleration $\mathbf{{a}}(t) = {V(*A)}$. At $t = 0$, its velocity is $\langle {v1}, {v2} \rangle$ and its position is $({p}, {q0})$. What is the position of the particle at $t = {T}$?"
    return mk("difficult", "9.5", q, (V(*key), rf"Integrating once gives $\mathbf{{v}}(t) = {V(expand(VX), expand(VY))}$, and integrating again gives $\mathbf{{r}}(t) = {V(expand(RX), expand(RY))}$. At $t = {T}$ this is ${V(*key)}$.", key),
        [(V(*nov), r"This leaves out the initial velocity when integrating the acceleration. The velocity is $\mathbf{v}(0) + \displaystyle\int_0^{t} \mathbf{a}(s)\,ds$.", nov),
         (V(*nop), r"This leaves out the initial position in the final step.", nop),
         (V(*vT), rf"This is the velocity $\mathbf{{v}}({T})$ after one integration. The position needs a second integration.", vT)])
t95_acc2.max = 99

def t95_avg(r):
    X = rpoly(r, 2, -3, 5); Y = rpoly(r, 1, -4, 6)
    p = r.choice([0, 1, 2]); q_ = p + r.choice([2, 3, 4])
    n = q_ - p
    key = (defint(X, p, q_) / n, defint(Y, p, q_) / n)
    nodiv = (defint(X, p, q_), defint(Y, p, q_))
    endp = ((X.subs(t, p) + X.subs(t, q_)) / 2, (Y.subs(t, p) + Y.subs(t, q_)) / 2)
    divq = (defint(X, p, q_) / q_, defint(Y, p, q_) / q_)
    q = rf"The velocity vector of a particle is $\mathbf{{v}}(t) = {V(X, Y)}$. What is the average velocity vector of the particle on the interval ${p} \le t \le {q_}$?"
    return mk("moderate", "9.5", q, (V(*key), rf"The average velocity is $\dfrac{{1}}{{{q_} - {p}}}\displaystyle\int_{{{p}}}^{{{q_}}} \mathbf{{v}}(t)\,dt = \dfrac{{1}}{{{n}}}{V(*nodiv)} = {V(*key)}$.", key),
        [(V(*nodiv), rf"This is the integral of $\mathbf{{v}}$, the displacement, without dividing by the length of the interval, ${n}$.", nodiv),
         (V(*endp), rf"This averages the velocities at the endpoints, $\dfrac{{\mathbf{{v}}({p}) + \mathbf{{v}}({q_})}}{{2}}$. The average velocity comes from the integral.", endp),
         (V(*divq), rf"This divides by ${q_}$, the upper limit, instead of by the length ${n}$ of the interval.", divq)])
t95_avg.max = 99

def t95_meaning(r):
    a = r.randint(0, 4); b = a + r.randint(1, 5)
    kind = r.choice(["disp", "dist", "posv"])
    if kind == "disp":
        q = rf"A particle moves in the plane with velocity vector $\mathbf{{v}}(t)$ and position vector $\mathbf{{r}}(t)$. What does $\displaystyle\int_{{{a}}}^{{{b}}} \mathbf{{v}}(t)\,dt$ represent?"
        ch = [(rf"The displacement vector of the particle from $t = {a}$ to $t = {b}$", r"The integral of the velocity is the change in position, $\mathbf{r}(b) - \mathbf{r}(a)$."),
              (rf"The total distance the particle travels from $t = {a}$ to $t = {b}$", r"Distance traveled is the integral of the speed, a scalar, not of the velocity vector."),
              (rf"The velocity vector at $t = {b}$", r"The integral of the velocity gives the change in position, not the velocity at one time."),
              (rf"The acceleration vector at $t = {b}$", r"The acceleration is the derivative of the velocity, not its integral.")]
    elif kind == "dist":
        q = rf"A particle moves in the plane with velocity vector $\mathbf{{v}}(t)$. Which expression gives the total distance the particle travels from $t = {a}$ to $t = {b}$?"
        ch = [(rf"$\displaystyle\int_{{{a}}}^{{{b}}} \left\|\mathbf{{v}}(t)\right\|\,dt$", r"Distance traveled is the integral of the speed $\left\|\mathbf{v}(t)\right\|$."),
              (rf"$\left\|\displaystyle\int_{{{a}}}^{{{b}}} \mathbf{{v}}(t)\,dt\right\|$", r"This is the magnitude of the displacement, the straight-line distance between the start and end positions. It is less than the distance traveled unless the particle moves in a straight line without turning back."),
              (rf"$\left\|\mathbf{{v}}({b})\right\| - \left\|\mathbf{{v}}({a})\right\|$", r"This is the change in the speed, not the distance traveled."),
              (rf"$\displaystyle\int_{{{a}}}^{{{b}}} \mathbf{{a}}(t)\,dt$", r"This is the change in the velocity, where $\mathbf{a}$ is the acceleration vector.")]
    else:
        q = rf"A particle moves in the plane with velocity vector $\mathbf{{v}}(t)$, and its position at $t = {a}$ is $\mathbf{{r}}({a})$. Which expression gives the position vector at $t = {b}$?"
        ch = [(rf"$\mathbf{{r}}({a}) + \displaystyle\int_{{{a}}}^{{{b}}} \mathbf{{v}}(t)\,dt$", r"The position at $t = b$ is the starting position plus the displacement."),
              (rf"$\displaystyle\int_{{{a}}}^{{{b}}} \mathbf{{v}}(t)\,dt$", rf"This is the displacement only. The starting position $\mathbf{{r}}({a})$ must be added."),
              (rf"$\mathbf{{r}}({a}) + \displaystyle\int_{{{a}}}^{{{b}}} \left\|\mathbf{{v}}(t)\right\|\,dt$", r"This adds the distance traveled, a number, to a vector. The displacement is the integral of the velocity vector."),
              (rf"$\mathbf{{r}}({a}) + \mathbf{{v}}({b})$", r"This adds the velocity at $t = b$ to the starting position. The displacement is the integral of the velocity over the interval.")]
    return mk("easy", "9.5", q, (text_choice(ch[0][0]) if not ch[0][0].startswith("$") else ch[0][0], ch[0][1]), [(text_choice(c) if not c.startswith("$") else c, w) for c, w in ch[1:]])
t95_meaning.max = 99

CAL95 = [(exp(-t**2), 1 / (1 + t**3), "e^{-t^{2}}", "\\dfrac{1}{1 + t^{3}}"), (sin(t**2), exp(-t / 2), "\\sin\\left(t^{2}\\right)", "e^{-t/2}"), (sqrt(1 + t**3), cos(t**2), "\\sqrt{1 + t^{3}}", "\\cos\\left(t^{2}\\right)"),
         (exp(sin(t)), t / (1 + t**2), "e^{\\sin t}", "\\dfrac{t}{1 + t^{2}}"), (log(1 + t**2), exp(-t**2 / 2), "\\ln\\left(1 + t^{2}\\right)", "e^{-t^{2}/2}")]
def t95_calc(r):
    X, Y, tx, ty = r.choice(CAL95); T = r.choice([1, 2, 3]); p = r.randint(-4, 5); q0 = r.randint(-4, 5)
    ix, iy = nint2(X, 0, T), nint2(Y, 0, T)
    key = (p + ix, q0 + iy)
    which = r.choice(["pt", "x"])
    if which == "pt":
        chs = [f"\\langle {d3(key[0])}, {d3(key[1])} \\rangle", f"\\langle {d3(ix)}, {d3(iy)} \\rangle", f"\\langle {d3(lam(X)(T))}, {d3(lam(Y)(T))} \\rangle", f"\\langle {d3(p + iy)}, {d3(q0 + ix)} \\rangle"]
        if len(set(chs)) < 4: raise Skip("round")
        q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = \left\langle {tx}, {ty} \right\rangle$ for $t \ge 0$. At $t = 0$ the particle is at $({p}, {q0})$. To three decimal places, what is the position of the particle at $t = {T}$?"
        return mk("moderate", "9.5", q, (chs[0], rf"$\mathbf{{r}}({T}) = \langle {p}, {q0} \rangle + \displaystyle\int_0^{{{T}}} \mathbf{{v}}(t)\,dt$. A calculator gives the integrals ${d3(ix)}$ and ${d3(iy)}$, so $\mathbf{{r}}({T}) = {chs[0]}$."),
            [(chs[1], "This is the displacement and leaves out the initial position."), (chs[2], f"This is the velocity $\\mathbf{{v}}({T})$, not the position."),
             (chs[3], "This swaps the integrals between the components.")], calc=True)
    chs = dd(key[0], ix, lam(X)(T), p + iy)
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = \left\langle {tx}, {ty} \right\rangle$ for $t \ge 0$. At $t = 0$ the particle is at $({p}, {q0})$. To three decimal places, what is the $x$-coordinate of the particle at $t = {T}$?"
    return mk("moderate", "9.5", q, (chs[0], rf"$x({T}) = {p} + \displaystyle\int_0^{{{T}}} {tx}\,dt = {p} + {d3(ix)} = {chs[0]}$."),
        [(chs[1], "This is the change in $x$ and leaves out the initial $x$-coordinate."), (chs[2], f"This is $x'({T})$, the horizontal velocity, not the horizontal position."),
         (chs[3], "This integrates the $y$-component of the velocity instead of the $x$-component.")], calc=True)
t95_calc.max = 99

# ================================================================== 9.6 motion problems
def t96_speed_v(r):
    A = rpoly(r, r.choice([1, 2]), -4, 5); B = rpoly(r, 2, -3, 4); t0 = r.choice([1, 2, 3, -1, 4])
    a, b = A.subs(t, t0), B.subs(t, t0)
    ax, ay = diff(A, t).subs(t, t0), diff(B, t).subs(t, t0)
    if a == 0 or b == 0 or abs(a) == abs(b) or ax == 0 or ay == 0: raise Skip("bad")
    key = sqrt(a * a + b * b); acc = sqrt(ax * ax + ay * ay)
    q = rf"A particle moves in the plane with velocity vector $\mathbf{{v}}(t) = {V(A, B)}$. What is the speed of the particle at $t = {t0}$?"
    return mk("easy", "9.6", q, (num(key), rf"$\mathbf{{v}}({t0}) = {V(a, b)}$, so the speed is $\sqrt{{\left({a}\right)^{{2}} + \left({b}\right)^{{2}}}} = {num(key)}$.", key),
        [(num(a * a + b * b), r"This is the sum of the squares of the components, without the square root.", a * a + b * b),
         (num(Abs(a) + Abs(b)), r"This adds the absolute values of the components. Speed is the magnitude of the velocity vector.", Abs(a) + Abs(b)),
         (num(acc), r"This is the magnitude of the acceleration vector $\mathbf{a}(t) = \mathbf{v}'(t)$, not the speed.", acc),
         (num(a + b), r"This adds the components of the velocity. Speed is the square root of the sum of the squares.", a + b)])
t96_speed_v.max = 99

CALV = [(3 * sin(t), 4 * cos(t), "3\\sin t", "4\\cos t"), (t**2 - 2 * t, 3 + 0 * t, "t^{2} - 2t", "3"), (exp(-t), t, "e^{-t}", "t"), (cos(2 * t) + 1, sin(t) - t / 3, "\\cos 2t + 1", "\\sin t - \\dfrac{t}{3}"),
        (sqrt(t) + 1, cos(t), "\\sqrt{t} + 1", "\\cos t"), (2 * t * cos(t), t - 3, "2t\\cos t", "t - 3"), (sin(t**2), 2 - t, "\\sin\\left(t^{2}\\right)", "2 - t"), (exp(t / 2) - 2, 3 * sin(t), "e^{t/2} - 2", "3\\sin t")]
def t96_calc_dist(r):
    vx, vy, tx, ty = r.choice(CALV); T = r.choice([2, 3, 4, 5])
    key = nint2(sqrt(vx**2 + vy**2), 0, T)
    ix, iy = nint2(vx, 0, T), nint2(vy, 0, T)
    disp = sqrt(ix**2 + iy**2)
    sab = nint2(Abs(vx) + Abs(vy), 0, T)
    nosq = nint2(vx**2 + vy**2, 0, T)
    chs = dd(key, disp, sab, nosq)
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = \left\langle {tx}, {ty} \right\rangle$ for $0 \le t \le {T}$. To three decimal places, what is the total distance the particle travels from $t = 0$ to $t = {T}$?"
    return mk("moderate", "9.6", q, (chs[0], rf"The distance traveled is $\displaystyle\int_0^{{{T}}} \sqrt{{\left({tx}\right)^{{2}} + \left({ty}\right)^{{2}}}}\,dt = {chs[0]}$ by calculator."),
        [(chs[1], r"This is the magnitude of the displacement, $\left\|\displaystyle\int_0^{" + str(T) + r"} \mathbf{v}(t)\,dt\right\|$, the straight-line distance from the start to the end. The distance traveled is the integral of the speed."),
         (chs[2], r"This integrates $\left|v_{x}\right| + \left|v_{y}\right|$. The speed is the square root of the sum of the squares."),
         (chs[3], r"This integrates the sum of the squares without the square root.")], calc=True)
t96_calc_dist.max = 99

def t96_calc_speed(r):
    vx, vy, tx, ty = r.choice(CALV); t0 = r.choice([Rational(1, 2), 1, Rational(3, 2), 2, 3])
    a, b = N(vx.subs(t, t0), 20), N(vy.subs(t, t0), 20)
    if abs(a) < 0.05 or abs(b) < 0.05: raise Skip("small")
    ax, ay = N(diff(vx, t).subs(t, t0), 20), N(diff(vy, t).subs(t, t0), 20)
    key = sqrt(a * a + b * b)
    chs = dd(key, a * a + b * b, abs(a) + abs(b), sqrt(ax * ax + ay * ay))
    tt = Lt(t0)
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = \left\langle {tx}, {ty} \right\rangle$. To three decimal places, what is the speed of the particle at $t = {tt}$?"
    return mk("moderate", "9.6", q, (chs[0], rf"$\mathbf{{v}}({tt}) = \langle {d3(a)}, {d3(b)} \rangle$, so the speed is $\sqrt{{\left({d3(a)}\right)^{{2}} + \left({d3(b)}\right)^{{2}}}} = {chs[0]}$."),
        [(chs[1], "This is the sum of the squares of the components, without the square root."),
         (chs[2], "This adds the absolute values of the components. Speed is the magnitude of the velocity vector."),
         (chs[3], "This is the magnitude of the acceleration vector, not the speed.")], calc=True)
t96_calc_speed.max = 99

def t96_calc_origin(r):
    vx, vy, tx, ty = r.choice(CALV); T = r.choice([1, 2, 3, 4]); p = r.randint(-5, 5); q0 = r.randint(-5, 5)
    ix, iy = nint2(vx, 0, T), nint2(vy, 0, T)
    key = sqrt((p + ix)**2 + (q0 + iy)**2)
    disp = sqrt(ix**2 + iy**2)
    sp = sqrt(float(vx.subs(t, T))**2 + float(vy.subs(t, T))**2)
    sw = sqrt((p + iy)**2 + (q0 + ix)**2)
    chs = dd(key, disp, sp, sw)
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = \left\langle {tx}, {ty} \right\rangle$ for $t \ge 0$. At $t = 0$ the particle is at $({p}, {q0})$. To three decimal places, how far is the particle from the origin at $t = {T}$?"
    return mk("difficult", "9.6", q, (chs[0], rf"The position at $t = {T}$ is $\langle {p} + {d3(ix)}, {q0} + {d3(iy)} \rangle$ (with the integrals found by calculator), so the distance from the origin is ${chs[0]}$."),
        [(chs[1], "This is the magnitude of the displacement. It leaves out the starting point."),
         (chs[2], f"This is the speed at $t = {T}$, not the distance from the origin."),
         (chs[3], "This swaps the integrals between the coordinates.")], calc=True)
t96_calc_origin.max = 99

def t96_avgvel(r):
    X = rpoly(r, r.choice([2, 3]), -3, 5, zero_const=True); Y = rpoly(r, 2, -4, 5, zero_const=True)
    a = r.choice([0, 1, 2]); b = a + r.choice([2, 3, 4])
    n = b - a
    dx = (X.subs(t, b) - X.subs(t, a)); dy = (Y.subs(t, b) - Y.subs(t, a))
    key = (Rational(dx, n), Rational(dy, n))
    vend = ((diff(X, t).subs(t, a) + diff(X, t).subs(t, b)) / 2, (diff(Y, t).subs(t, a) + diff(Y, t).subs(t, b)) / 2)
    nodiv = (dx, dy)
    spd = (sqrt(key[0]**2 + key[1]**2),)
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$. What is the average velocity vector of the particle from $t = {a}$ to $t = {b}$?"
    return mk("moderate", "9.6", q, (V(*key), rf"The average velocity is $\dfrac{{\mathbf{{r}}({b}) - \mathbf{{r}}({a})}}{{{b} - {a}}} = \dfrac{{{V(X.subs(t, b), Y.subs(t, b))} - {V(X.subs(t, a), Y.subs(t, a))}}}{{{n}}} = {V(*key)}$.", key),
        [(V(*nodiv), rf"This is the displacement $\mathbf{{r}}({b}) - \mathbf{{r}}({a})$ without dividing by the elapsed time ${n}$.", nodiv),
         (V(*vend), r"This averages the velocity vectors at the two endpoints. For position functions that are not quadratic this is not the average velocity, which is the displacement divided by the elapsed time.", vend),
         (V(key[1], key[0]), r"This swaps the components of the average velocity.", (key[1], key[0])),
         (num(spd[0]), r"This is the magnitude of the average velocity, a number, not the vector.", None)])
t96_avgvel.max = 99

def t96_decr(r):
    for _ in range(400):
        X = rpoly(r, 3, -3, 3, zero_const=True); Y = rpoly(r, r.choice([2, 3]), -4, 4, zero_const=True)
        ts = sorted(r.sample([1, 2, 3, 4, 5, 6], 4))
        dots = {}
        for t0 in ts:
            v = (diff(X, t).subs(t, t0), diff(Y, t).subs(t, t0)); a = (diff(X, t, 2).subs(t, t0), diff(Y, t, 2).subs(t, t0))
            dots[t0] = (v, a, v[0] * a[0] + v[1] * a[1])
        neg = [t0 for t0 in ts if dots[t0][2] < 0]
        if len(neg) == 1 and all(dots[t0][2] != 0 for t0 in ts):
            break
    else:
        raise Skip("pattern")
    k = neg[0]
    def desc(t0):
        v, a, d = dots[t0]
        return rf"At $t = {t0}$, $\mathbf{{v}} = {V(*v)}$ and $\mathbf{{a}} = {V(*a)}$, so $\mathbf{{v}} \cdot \mathbf{{a}} = {d}$"
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$. At which time is the speed of the particle decreasing?"
    return mk("difficult", "9.6", q, (f"t = {k}", desc(k) + r", which is negative, so the speed is decreasing."),
        [(f"t = {t0}", desc(t0) + r", which is positive, so the speed is increasing.") for t0 in ts if t0 != k])
t96_decr.max = 99

def t96_dsdt(r):
    X = rpoly(r, r.choice([2, 3]), -3, 4, zero_const=True); Y = rpoly(r, 2, -3, 4, zero_const=True); t0 = r.choice([1, 2, 3, -1])
    v = (diff(X, t).subs(t, t0), diff(Y, t).subs(t, t0)); a = (diff(X, t, 2).subs(t, t0), diff(Y, t, 2).subs(t, t0))
    dot = v[0] * a[0] + v[1] * a[1]; sp = sqrt(v[0]**2 + v[1]**2)
    if v == (0, 0) or dot == 0 or a[0] == 0 or a[1] == 0: raise Skip("bad")
    key = dot / sp
    accm = sqrt(a[0]**2 + a[1]**2)
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = {V(X, Y)}$. At what rate is the speed of the particle changing at $t = {t0}$?"
    return mk("difficult", "9.6", q, (num(key), rf"The speed is $s(t) = \sqrt{{x'(t)^{{2}} + y'(t)^{{2}}}}$, so $s'(t) = \dfrac{{x'(t)x''(t) + y'(t)y''(t)}}{{s(t)}}$. At $t = {t0}$, $\mathbf{{v}} = {V(*v)}$ and $\mathbf{{a}} = {V(*a)}$, so $s'({t0}) = \dfrac{{{dot}}}{{{num(sp)}}} = {num(key)}$.", key),
        [(num(dot), r"This is $x'x'' + y'y''$ and is not divided by the speed. The derivative of $\sqrt{u}$ brings in a factor of $\dfrac{1}{2\sqrt{u}}$.", dot),
         (num(accm), r"This is the magnitude of the acceleration, which is not the rate of change of the speed. The two are equal only when the velocity and acceleration point the same way.", accm),
         (num(a[0] + a[1]), r"This adds the components of the acceleration. The rate of change of the speed is the derivative of the speed.", a[0] + a[1]),
         (num(sp), r"This is the speed itself, not its rate of change.", sp)])
t96_dsdt.max = 99

def t96_proj(r):
    b = r.choice([32, 48, 64, 80, 96]); a = r.choice([x_ for x_ in range(10, 75, 5)] + [3 * b // 4])
    kind = r.choice(["land", "range", "height", "apex", "speed"])
    T = Rational(b, 16)
    stem = rf"A ball is thrown so that its position $t$ seconds after it is thrown is $x(t) = {a}t$ and $y(t) = {b}t - 16t^{{2}}$, in feet, for $t \ge 0$. The ground is the line $y = 0$."
    if kind == "land":
        key = T
        return mk("easy", "9.6", stem + " At what time does the ball hit the ground?", (num(key), rf"The ball is at ground level when $y(t) = t\left({b} - 16t\right) = 0$, so $t = {num(key)}$ seconds.", key),
            [(num(Rational(b, 32)), r"This is the time at which the ball reaches its highest point, when $y'(t) = 0$.", Rational(b, 32)),
             (num(Rational(b, 8)), r"This doubles the time of landing. The ball lands when $y(t) = 0$.", Rational(b, 8)),
             (num(Rational(a, 16)), rf"This uses the horizontal speed ${a}$ in place of the vertical speed ${b}$.", Rational(a, 16))])
    if kind == "range":
        key = a * T
        return mk("moderate", "9.6", stem + " How far from the starting point, horizontally, does the ball land?", (num(key), rf"The ball lands at $t = {num(T)}$, where $x = {a}\cdot {num(T)} = {num(key)}$ feet.", key),
            [(num(a * Rational(b, 32)), r"This is the horizontal distance at the highest point, at the halfway time.", a * Rational(b, 32)),
             (num(Rational(b * b, 64)), r"This is the maximum height, not the horizontal distance.", Rational(b * b, 64)),
             (num(a * Rational(b, 8)), r"This uses twice the landing time.", a * Rational(b, 8))])
    if kind == "height":
        key = Rational(b * b, 64)
        return mk("moderate", "9.6", stem + " What is the maximum height of the ball?", (num(key), rf"$y'(t) = {b} - 32t = 0$ at $t = {num(Rational(b, 32))}$, and $y\left({num(Rational(b, 32))}\right) = {num(key)}$ feet.", key),
            [(num(Rational(b, 32)), r"This is the time of the highest point, not the height.", Rational(b, 32)),
             (num(Rational(b * b, 32)), r"This leaves out the $-16t^{2}$ term, using $y = " + str(b) + r"t$ at the time of the highest point.", Rational(b * b, 32)),
             (num(a * Rational(b, 32)), r"This is the $x$-coordinate at the highest point.", a * Rational(b, 32)),
             (num(Rational(b * b, 64) * 2), r"This doubles the maximum height.", Rational(b * b, 32))])
    if kind == "apex":
        key = Rational(b, 32)
        return mk("easy", "9.6", stem + " At what time is the ball at its highest point?", (num(key), rf"The highest point occurs when $y'(t) = {b} - 32t = 0$, so $t = {num(key)}$.", key),
            [(num(Rational(b, 16)), r"This is the time the ball lands, when $y(t) = 0$.", Rational(b, 16)),
             (num(Rational(b, 64)), r"This divides by $64$ instead of $32$. The derivative of $-16t^{2}$ is $-32t$.", Rational(b, 64)),
             (num(Rational(b * b, 64)), r"This is the maximum height, not the time at which it occurs.", Rational(b * b, 64))])
    key = sqrt(a * a + b * b)
    return mk("moderate", "9.6", stem + " What is the speed of the ball at the instant it hits the ground?", (num(key), rf"The ball lands at $t = {num(T)}$. There $x'(t) = {a}$ and $y'(t) = {b} - 32t = {-b}$, so the speed is $\sqrt{{{a}^{{2}} + {b}^{{2}}}} = {num(key)}$ feet per second.", key),
        [(num(a), r"This is the horizontal speed only. The vertical component is not zero at landing.", a),
         (num(b), r"This is the vertical speed only. The horizontal component is not zero.", b),
         (num(a + b), r"This adds the components. Speed is the square root of the sum of the squares.", a + b),
         (num(a * a + b * b), r"This is the sum of the squares, without the square root.", a * a + b * b)])
t96_proj.max = 99

def t96_circ_speed(r):
    R = r.randint(2, 9); w = r.randint(2, 7)
    kind = r.choice(["speed", "acc", "dist"])
    stem = rf"A particle moves on a circle so that its position at time $t$ is $\mathbf{{r}}(t) = \left\langle {R}\cos({w}t), {R}\sin({w}t) \right\rangle$."
    if kind == "speed":
        key = R * w
        return mk("easy", "9.6", stem + " What is the speed of the particle?", (num(key), rf"$\mathbf{{v}}(t) = \langle -{R * w}\sin({w}t), {R * w}\cos({w}t) \rangle$, and $\left\|\mathbf{{v}}\right\| = \sqrt{{{R * w}^{{2}}\left(\sin^{{2}} + \cos^{{2}}\right)}} = {key}$.", key),
            [(num(R), rf"This is the radius. The chain rule factor ${w}$ multiplies each derivative.", R),
             (num(R * w * w), rf"This is the magnitude of the acceleration, ${R}\cdot {w}^{{2}}$, not the speed.", R * w * w),
             (num(w), rf"This is the rate at which the angle ${w}t$ changes. The speed also includes the radius ${R}$.", w),
             (num(R * R * w * w), r"This is the square of the speed. The speed is the square root of the sum of the squares of the components.", R * R * w * w)])
    if kind == "acc":
        key = R * w * w
        return mk("moderate", "9.6", stem + " What is the magnitude of the acceleration of the particle?", (num(key), rf"$\mathbf{{a}}(t) = \langle -{R * w * w}\cos({w}t), -{R * w * w}\sin({w}t) \rangle$, so its magnitude is ${key}$.", key),
            [(num(R * w), rf"This is the speed. The acceleration comes from differentiating the velocity, which brings in another factor of ${w}$.", R * w),
             (num(R * w * w * w), rf"This differentiates one time too many, which brings in a third factor of ${w}$.", R * w**3),
             (num(R * w + R * w), rf"This is twice the speed. Differentiating the velocity again multiplies by ${w}$.", 2 * R * w),
             (num(R), r"This is the radius, not the magnitude of the acceleration.", R)])
    T = pi / r.choice([2, 3, 4, 6]); key = R * w * T
    return mk("moderate", "9.6", stem + rf" What is the distance the particle travels from $t = 0$ to $t = {Lt(T)}$?", (num(key), rf"The speed is ${R * w}$, so the distance is ${R * w}\cdot {Lt(T)} = {num(key)}$.", key),
        [(num(R * T), rf"This uses the radius ${R}$ as the speed. The speed is ${R * w}$.", R * T),
         (num(R * w * w * T), rf"This uses the magnitude of the acceleration, ${R * w * w}$, as the speed.", R * w * w * T),
         (num(w * T), rf"This uses ${w}$ as the speed and leaves out the radius.", w * T),
         (num(R * R * w * w * T), r"This integrates the square of the speed.", R * R * w * w * T)])
t96_circ_speed.max = 99

def t96_curve(r):
    c = r.choice([2, 3, 4, 5, -2, -3]); x0 = r.choice([1, 2, 3, -1])
    kind = r.choice(["sq", "cube", "line"])
    fx = {"sq": x**2, "cube": x**3, "line": 2 * x**2 + x}[kind]
    slope = diff(fx, x).subs(x, x0)
    if slope == 0: raise Skip("flat")
    key = sqrt(c * c + (c * slope)**2)
    ydot = c * slope
    q = rf"A particle moves along the curve $y = {Lt(fx)}$ so that $\dfrac{{dx}}{{dt}} = {c}$ for all $t$. What is the speed of the particle at the instant when $x = {x0}$?"
    return mk("moderate", "9.6", q, (num(key), rf"$\dfrac{{dy}}{{dt}} = \dfrac{{dy}}{{dx}}\cdot \dfrac{{dx}}{{dt}} = {slope}\left({c}\right) = {ydot}$. The speed is $\sqrt{{\left({c}\right)^{{2}} + \left({ydot}\right)^{{2}}}} = {num(key)}$.", key),
        [(num(Abs(ydot)), r"This is $\left|\dfrac{dy}{dt}\right|$ only. The speed also includes $\dfrac{dx}{dt}$.", Abs(ydot)),
         (num(sqrt(1 + slope**2)), r"This is $\sqrt{1 + \left(\dfrac{dy}{dx}\right)^{2}}$ and leaves out the factor $\left|\dfrac{dx}{dt}\right|$.", sqrt(1 + slope**2)),
         (num(Abs(c) + Abs(ydot)), r"This adds the absolute values of the two rates. The speed is the square root of the sum of their squares.", Abs(c) + Abs(ydot)),
         (num(Abs(slope)), r"This is $\left|\dfrac{dy}{dx}\right|$, the slope of the curve, not the speed.", Abs(slope))])
t96_curve.max = 99

def t96_which(r):
    kinds = [(t**2 - 2 * t, 3 * t, "t^{2} - 2t", "3t"), (cos(t), 2 * sin(t), "\\cos t", "2\\sin t"), (exp(t), t, "e^{t}", "t"), (2 * t, t**2 - 1, "2t", "t^{2} - 1"), (sin(t) + 1, cos(2 * t), "\\sin t + 1", "\\cos 2t")]
    ex_, ey_, a, b = r.choice(kinds); T = r.choice([2, 3, 4, 5])
    vx, vy = a, b
    true_ = nint2(sqrt(ex_**2 + ey_**2), 0, T)
    others = [sqrt(nint2(ex_, 0, T)**2 + nint2(ey_, 0, T)**2), nint2(ex_ + ey_, 0, T), float(sqrt(ex_**2 + ey_**2).subs(t, T)), nint2(ex_**2 + ey_**2, 0, T)]
    if any(abs(o - true_) < 1e-2 for o in others): raise Skip("a distractor has the same value")
    key = rf"\int_0^{{{T}}} \sqrt{{\left({vx}\right)^{{2}} + \left({vy}\right)^{{2}}}}\,dt"
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = \left\langle {vx}, {vy} \right\rangle$ for $t \ge 0$. Which expression gives the total distance the particle travels from $t = 0$ to $t = {T}$?"
    return mk("moderate", "9.6", q, (key, r"Distance traveled is the integral of the speed, $\displaystyle\int \sqrt{\left(v_{x}\right)^{2} + \left(v_{y}\right)^{2}}\,dt$."),
        [(rf"\sqrt{{\left(\int_0^{{{T}}} \left({vx}\right)dt\right)^{{2}} + \left(\int_0^{{{T}}} \left({vy}\right)dt\right)^{{2}}}}", r"This is the magnitude of the displacement. It can be much less than the distance traveled if the particle changes direction."),
         (rf"\int_0^{{{T}}} \left({vx} + {vy}\right)dt", r"This is the change in $x$ plus the change in $y$. Distance uses the speed, the magnitude of the velocity vector."),
         (rf"\sqrt{{\left({vx}\right)^{{2}} + \left({vy}\right)^{{2}}}}\Big|_{{t = {T}}}", rf"This is the speed at $t = {T}$ only, not the accumulated distance."),
         (rf"\int_0^{{{T}}} \left({vx}\right)^{{2}} + \left({vy}\right)^{{2}}\,dt", r"This leaves out the square root.")])
t96_which.max = 99

def t96_left(r):
    s = r.randint(1, 5); u = r.randint(s + 1, s + 4); k = r.choice([1, 2, 3]); c = r.randint(-4, 4)
    VX = k * (t - s) * (t - u); VY = c + 0 * t if c != 0 else 2 + 0 * t
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = \left\langle {Lt(expand(VX))}, {Lt(VY)} \right\rangle$ for $t \ge 0$. For which values of $t$ is the particle moving to the left?"
    return mk("moderate", "9.6", q, (rf"{s} < t < {u}", rf"The particle moves left when $x'(t) = {co(k)}(t - {s})(t - {u}) < 0$, which is for ${s} < t < {u}$."),
        [(rf"0 \le t < {s} \text{{ or }} t > {u}", rf"This is where $x'(t) > 0$, so the particle is moving to the right."),
         (rf"t > {s}", rf"This ignores the second zero $t = {u}$. After $t = {u}$ the factor $(t - {u})$ is positive and $x'(t) > 0$."),
         (rf"t < {u}", rf"This ignores the zero at $t = {s}$. For $t < {s}$ both factors are negative and $x'(t) > 0$.")])
t96_left.max = 99

def t96_xmax(r):
    s = r.randint(1, 4); x0 = r.randint(-3, 5); T = s + r.randint(1, 3); y0 = r.randint(-2, 4)
    X = -t**3 + 3 * s * s * t + x0; Y = t**2 + y0
    key = 2 * s**3 + x0; xT = X.subs(t, T)
    q = rf"A particle moves in the plane so that its position at time $t$ for $0 \le t \le {T}$ is $\mathbf{{r}}(t) = {V(X, Y)}$. What is the greatest $x$-coordinate the particle reaches?"
    return mk("difficult", "9.6", q, (num(key), rf"$x'(t) = -3t^{{2}} + {3 * s * s} = -3(t - {s})(t + {s})$ changes from positive to negative at $t = {s}$, so $x$ is greatest there: $x({s}) = {num(key)}$. The endpoint value $x(0) = {x0}$ and $x({T}) = {num(xT)}$ are smaller.", key),
        [(num(xT), rf"This is $x({T})$, the value at the end of the interval. The particle reverses its horizontal direction at $t = {s}$, so $x$ is larger there.", xT),
         (num(s), r"This is the time at which $x$ is greatest, not the greatest value of $x$.", s),
         (num(3 * s * s), r"This is $x'(0)$, the horizontal velocity at the start, not the greatest value of $x$.", 3 * s * s),
         (num(2 * s**3), rf"This leaves out the starting value ${x0}$ in $x(t)$.", 2 * s**3)])
t96_xmax.max = 99

def t96_pathslope(r):
    A = rpoly(r, 2, -4, 5); B = rpoly(r, 2, -4, 5); t0 = r.choice([1, 2, 3, -1, -2])
    a, b = A.subs(t, t0), B.subs(t, t0)
    if a == 0 or b == 0 or a == b: raise Skip("bad")
    key = Rational(b, a)
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = {V(A, B)}$. What is the slope of the path of the particle at $t = {t0}$?"
    return mk("easy", "9.6", q, (num(key), rf"$\mathbf{{v}}({t0}) = {V(a, b)}$, so the slope of the path is $\dfrac{{dy/dt}}{{dx/dt}} = \dfrac{{{b}}}{{{a}}} = {num(key)}$.", key),
        [(num(Rational(a, b)), r"This is the reciprocal. The slope is $\dfrac{y'}{x'}$.", Rational(a, b)),
         (num(sqrt(a * a + b * b)), r"This is the speed, not the slope of the path.", sqrt(a * a + b * b)),
         (num(b - a), r"This subtracts the components of the velocity. The slope is their quotient.", b - a)])
t96_pathslope.max = 99

CALM = [(3 * sin(t) + 1, 2 * cos(2 * t), "3\\sin t + 1", "2\\cos 2t"), (2 + 3 * cos(t), 4 * sin(t), "2 + 3\\cos t", "4\\sin t"), (4 * sin(t), 1 + 3 * cos(2 * t), "4\\sin t", "1 + 3\\cos 2t"),
        (1 + 2 * sin(2 * t), 3 * cos(t), "1 + 2\\sin 2t", "3\\cos t"), (3 * cos(t) - 1, 2 * sin(3 * t), "3\\cos t - 1", "2\\sin 3t")]
def t96_calc_maxspeed(r):
    vx, vy, tx, ty = r.choice(CALM); T = r.choice([3, 4, 5, 6])
    sp = lam(sqrt(vx**2 + vy**2))
    grid = [mpf(T) * i / 600 for i in range(601)]
    vals = [sp(g) for g in grid]
    k = max(range(len(vals)), key=lambda i: vals[i])
    if k < 15 or k > 585: raise Skip("max at an endpoint")
    ds = lam(diff(sqrt(vx**2 + vy**2), t))
    tm = findroot(ds, grid[k])
    best = sp(tm)
    if best < max(sp(0), sp(T)) + 0.05: raise Skip("not interior")
    chs = dd(best, sp(T), tm, best**2)
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = \left\langle {tx}, {ty} \right\rangle$ for $0 \le t \le {T}$. To three decimal places, what is the greatest speed of the particle on this interval?"
    return mk("difficult", "9.6", q, (chs[0], rf"The speed is $s(t) = \sqrt{{\left({tx}\right)^{{2}} + \left({ty}\right)^{{2}}}}$. Solving $s'(t) = 0$ on the interval with a calculator gives $t = {d3(tm)}$, where $s = {chs[0]}$. This is larger than the speed at either endpoint."),
        [(chs[1], f"This is the speed at the endpoint $t = {T}$. The speed is larger at an interior critical point."),
         (chs[2], "This is the time at which the speed is greatest, not the speed itself."),
         (chs[3], "This is the square of the greatest speed, the value of $x'(t)^{2} + y'(t)^{2}$ at its maximum.")], calc=True)
t96_calc_maxspeed.max = 99

CALT = [(t + log(t + 1), 2 * t - 1, "t + \\ln(t + 1)", "2t - 1"), (t**2 + sin(t), 3 * t, "t^{2} + \\sin t", "3t"), (exp(t / 2) + t, t**2 - 2, "e^{t/2} + t", "t^{2} - 2"), (2 * t + cos(t), t + 1, "2t + \\cos t", "t + 1")]
def t96_calc_time(r):
    X, Y, tx, ty = r.choice(CALT); T0 = r.choice([2, 3, 4, 5, 6])
    target = N(X.subs(t, T0) + Rational(r.choice([1, 2, 3]), 4), 20)
    target = Rational(round(float(target) * 2), 2) if False else Rational(int(round(float(target))), 1)
    def root(f, guess):
        try:
            return findroot(lambda s_: f(s_) - target, guess)
        except Exception:
            raise Skip("no root")
    tkey = root(lam(X), T0)
    t1 = root(lam(Y), T0 + 1)
    t2 = root(lam(diff(X, t)), T0)
    t3 = root(lam(sqrt(diff(X, t)**2 + diff(Y, t)**2)), T0)
    for v in (tkey, t1, t2, t3):
        if v <= 0 or abs(v.imag if hasattr(v, "imag") else 0) > 1e-9: raise Skip("bad root")
    chs = dd(tkey.real, t1.real, t2.real, t3.real)
    q = rf"A particle moves in the plane so that its position at time $t \ge 0$ is $\left(x(t), y(t)\right)$, where $x(t) = {tx}$ and $y(t) = {ty}$. To three decimal places, at what time $t > 0$ is the $x$-coordinate of the particle equal to ${target}$?"
    return mk("moderate", "9.6", q, (chs[0], rf"Solve $x(t) = {target}$ with a calculator: $t = {chs[0]}$."),
        [(chs[1], f"This solves $y(t) = {target}$, using the $y$-coordinate instead of the $x$-coordinate."),
         (chs[2], f"This solves $x'(t) = {target}$, using the horizontal velocity instead of the horizontal position."),
         (chs[3], f"This solves speed $= {target}$, using the speed instead of the $x$-coordinate.")], calc=True)
t96_calc_time.max = 99

def t96_calc_avgspeed(r):
    vx, vy, tx, ty = r.choice(CALV); T = r.choice([2, 3, 4, 5])
    dist = nint2(sqrt(vx**2 + vy**2), 0, T)
    key = dist / T
    ix, iy = nint2(vx, 0, T), nint2(vy, 0, T)
    avv = sqrt(ix**2 + iy**2) / T
    mid = sqrt(float(vx.subs(t, 0))**2 + float(vy.subs(t, 0))**2) / 2 + sqrt(float(vx.subs(t, T))**2 + float(vy.subs(t, T))**2) / 2
    chs = dd(key, dist, avv, mid)
    q = rf"A particle moves in the plane with velocity $\mathbf{{v}}(t) = \left\langle {tx}, {ty} \right\rangle$. To three decimal places, what is the average speed of the particle from $t = 0$ to $t = {T}$?"
    return mk("difficult", "9.6", q, (chs[0], rf"The average speed is $\dfrac{{1}}{{{T}}}\displaystyle\int_0^{{{T}}} \sqrt{{\left({tx}\right)^{{2}} + \left({ty}\right)^{{2}}}}\,dt = \dfrac{{{d3(dist)}}}{{{T}}} = {chs[0]}$."),
        [(chs[1], f"This is the total distance traveled. The average speed divides it by the elapsed time ${T}$."),
         (chs[2], "This is the magnitude of the average velocity vector, which is the displacement divided by the elapsed time. The average speed uses the distance traveled."),
         (chs[3], "This averages the speeds at the two endpoints. The average speed comes from the integral of the speed.")], calc=True)
t96_calc_avgspeed.max = 99

# ================================================================== 9.7 polar coordinates and differentiating in polar form
ANG = [pi / 6, pi / 4, pi / 3, 2 * pi / 3, 3 * pi / 4, 5 * pi / 6, 7 * pi / 6, 5 * pi / 4, 4 * pi / 3, 5 * pi / 3, 7 * pi / 4, 11 * pi / 6]
def pt(a, b):
    return rf"\left({Lt(a)}, {Lt(b)}\right)"

def t97_torect(r):
    rr = r.choice([1, 2, 3, 4, 5, 6, 7, 8, -1, -2, -3, -4, -6]); a = r.choice(ANG)
    key = (simplify(rr * cos(a)), simplify(rr * sin(a)))
    swp = (simplify(rr * sin(a)), simplify(rr * cos(a)))
    ab = (simplify(abs(rr) * cos(a)), simplify(abs(rr) * sin(a)))
    neg = (-key[0], -key[1])
    ref = (simplify(rr * Abs(cos(a))), simplify(rr * Abs(sin(a))))
    q = rf"A point has polar coordinates $\left({rr}, {Lt(a)}\right)$. What are its rectangular coordinates $(x, y)$?"
    return mk("easy", "9.7", q, (pt(*key), rf"$x = r\cos\theta = {rr}\cos {Lt(a)} = {Lt(key[0])}$ and $y = r\sin\theta = {rr}\sin {Lt(a)} = {Lt(key[1])}$.", key),
        [(pt(*swp), r"This swaps the formulas, using $x = r\sin\theta$ and $y = r\cos\theta$.", swp),
         (pt(*ab), r"This uses $|r|$. A negative $r$ puts the point on the opposite side of the pole from the direction of $\theta$.", ab),
         (pt(*ref), r"This uses the positive values of the cosine and sine, which are the values at the reference angle. The signs of $\cos\theta$ and $\sin\theta$ depend on the quadrant.", ref),
         (pt(*neg), r"This has the signs of both coordinates reversed.", neg)])
t97_torect.max = 99

BASE97 = [(-1, 1), (-1, -1), (1, -1), (-SQ3, 1), (-SQ3, -1), (SQ3, -1), (-1, SQ3), (-1, -SQ3), (1, -SQ3)]
def t97_topolar(r):
    x0, y0 = r.choice(BASE97); s_ = r.choice([1, 2, 3, 4, 5])
    X0, Y0 = s_ * x0, s_ * y0
    rr = simplify(sqrt(X0**2 + Y0**2))
    ang = simplify(sp.atan2(Y0, X0))
    if ang < 0: ang = ang + 2 * pi
    prin = simplify(atan(sympify(Y0) / X0))
    refa = simplify(abs(prin))
    q = rf"A point has rectangular coordinates $\left({Lt(X0)}, {Lt(Y0)}\right)$. Which polar coordinates $(r, \theta)$ with $r > 0$ and $0 \le \theta < 2\pi$ represent the point?"
    return mk("moderate", "9.7", q, (pt(rr, ang), rf"$r = \sqrt{{x^{{2}} + y^{{2}}}} = {Lt(rr)}$. The point is in quadrant {'II' if X0 < 0 and Y0 > 0 else 'III' if X0 < 0 else 'IV'}, with reference angle ${Lt(refa)}$, so $\theta = {Lt(ang)}$.", (rr, ang)),
        [(pt(rr, prin), (r"This is $\arctan\dfrac{y}{x}$, which is negative here, so it is not in the interval $0 \le \theta < 2\pi$. Adding $2\pi$ gives the correct angle." if X0 > 0 else r"This is $\arctan\dfrac{y}{x}$. The arctangent only returns angles between $-\dfrac{\pi}{2}$ and $\dfrac{\pi}{2}$, which are in quadrants I and IV, and this point is in a different quadrant."), (rr, prin)),
         (pt(X0**2 + Y0**2, ang), r"This uses $r = x^{2} + y^{2}$, leaving out the square root.", (X0**2 + Y0**2, ang)),
         (pt(rr, refa), r"This is the reference angle. The point is not in quadrant I, so $\theta$ is the reference angle placed in the correct quadrant.", (rr, refa)),
         (pt(rr, simplify(ang + pi)), r"This is the angle for the point on the opposite side of the pole. It gives $(-x, -y)$.", (rr, ang + pi))])
t97_topolar.max = 99
import sympy as sp
from sympy import atan

def t97_eq(r):
    a = r.randint(2, 9); kind = r.choice(["cos", "sin", "sec", "lem", "cossin"])
    if kind == "cos":
        q = rf"Which rectangular equation is equivalent to the polar equation $r = {a}\cos\theta$?"
        return mk("moderate", "9.7", q, (f"x^{{2}} + y^{{2}} = {a}x", rf"Multiplying by $r$ gives $r^{{2}} = {a}r\cos\theta$, which is $x^{{2}} + y^{{2}} = {a}x$."),
            [(f"x^{{2}} + y^{{2}} = {a}y", r"This uses $y = r\sin\theta$. The equation has $\cos\theta$, so $r\cos\theta = x$."),
             (f"x^{{2}} + y^{{2}} = {2 * a}x", rf"This is the circle through the origin with diameter ${2 * a}$. The diameter here is ${a}$."),
             (f"x^{{2}} + y^{{2}} = {a * a}", rf"This is $r = {a}$, a circle centered at the origin. The cosine factor makes the circle pass through the origin."),
             (f"x + y = {a}", r"This replaces $r$ by $x + y$. The rectangular form of $r$ is $\sqrt{x^{2} + y^{2}}$.")])
    if kind == "cossin":
        b = r.randint(2, 7)
        q = rf"Which rectangular equation is equivalent to the polar equation $r = {a}\cos\theta + {b}\sin\theta$?"
        return mk("moderate", "9.7", q, (f"x^{{2}} + y^{{2}} = {a}x + {b}y", rf"Multiplying by $r$ gives $r^{{2}} = {a}r\cos\theta + {b}r\sin\theta$, which is $x^{{2}} + y^{{2}} = {a}x + {b}y$."),
            [(f"x^{{2}} + y^{{2}} = {a}y + {b}x", r"This swaps the cosine and sine terms. $r\cos\theta = x$ and $r\sin\theta = y$."),
             (f"x + y = {a}x + {b}y", r"This replaces $r$ by $x + y$ on the left. The rectangular form of $r^{2}$ is $x^{2} + y^{2}$."),
             (f"x^{{2}} + y^{{2}} = {a + b}", r"This adds the coefficients, as if $\cos\theta + \sin\theta$ were replaced by $1$."),
             (f"{a}x + {b}y = 0", r"This sets the right side to zero, losing the $r^{2}$ term.")])
    if kind == "sin":
        q = rf"Which rectangular equation is equivalent to the polar equation $r = {a}\sin\theta$?"
        return mk("moderate", "9.7", q, (f"x^{{2}} + y^{{2}} = {a}y", rf"Multiplying by $r$ gives $r^{{2}} = {a}r\sin\theta$, which is $x^{{2}} + y^{{2}} = {a}y$."),
            [(f"x^{{2}} + y^{{2}} = {a}x", r"This uses $x = r\cos\theta$. The equation has $\sin\theta$, so $r\sin\theta = y$."),
             (f"x^{{2}} + y^{{2}} = {2 * a}y", rf"This is the circle through the origin with diameter ${2 * a}$. The diameter here is ${a}$."),
             (f"x^{{2}} + y^{{2}} = {a * a}", rf"This is $r = {a}$, a circle centered at the origin. The sine factor makes the circle pass through the origin."),
             (f"y = {a}", r"This keeps $r\sin\theta = y$ but drops the factor $r$ from the left side, treating $r$ as $1$.")])
    if kind == "sec":
        q = rf"Which rectangular equation is equivalent to the polar equation $r = {a}\sec\theta$?"
        return mk("moderate", "9.7", q, (f"x = {a}", rf"$r = \dfrac{{{a}}}{{\cos\theta}}$, so $r\cos\theta = {a}$, which is $x = {a}$."),
            [(f"y = {a}", r"This uses $r\sin\theta = y$. The secant is $\dfrac{1}{\cos\theta}$, so $r\cos\theta = x$."),
             (f"x^{{2}} + y^{{2}} = {a * a}", rf"This is $r = {a}$, which drops the secant."),
             (f"x = \\dfrac{{1}}{{{a}}}", rf"This puts the ${a}$ in the denominator. $r\cos\theta = {a}$ gives $x = {a}$.")])
    q = rf"Which rectangular equation is equivalent to the polar equation $r^{{2}} = {a * a}\cos 2\theta$?"
    return mk("difficult", "9.7", q, (rf"\left(x^{{2}} + y^{{2}}\right)^{{2}} = {a * a}\left(x^{{2}} - y^{{2}}\right)", rf"$\cos 2\theta = \cos^{{2}}\theta - \sin^{{2}}\theta$. Multiplying $r^{{2}} = {a * a}\cos 2\theta$ by $r^{{2}}$ gives $r^{{4}} = {a * a}\left(r^{{2}}\cos^{{2}}\theta - r^{{2}}\sin^{{2}}\theta\right)$, which is the equation shown."),
        [(rf"x^{{2}} + y^{{2}} = {a * a}\left(x^{{2}} - y^{{2}}\right)", r"This does not multiply by $r^{2}$ first. The factors $\cos^{2}\theta$ and $\sin^{2}\theta$ are not $x^{2}$ and $y^{2}$ without a factor of $r^{2}$."),
         (rf"\left(x^{{2}} + y^{{2}}\right)^{{2}} = {a * a}\left(y^{{2}} - x^{{2}}\right)", r"This has the difference in the wrong order. $\cos 2\theta = \cos^{2}\theta - \sin^{2}\theta$ gives $x^{2} - y^{2}$."),
         (rf"\left(x^{{2}} + y^{{2}}\right)^{{2}} = {a * a}\left(x^{{2}} + y^{{2}}\right)", r"This replaces $\cos 2\theta$ by $1$ after multiplying by $r^{2}$."),
         (rf"x^{{2}} + y^{{2}} = {a * a}\cos 2\theta", r"This replaces $r^{2}$ by $x^{2} + y^{2}$ and leaves $\cos 2\theta$, which is not a rectangular expression.")])
t97_eq.max = 99

def t97_rect2polar(r):
    kind = r.choice(["circ", "line", "vert", "par"])
    a = r.randint(2, 9)
    if kind == "circ":
        q = rf"Which polar equation is equivalent to $x^{{2}} + y^{{2}} = {a}y$?"
        return mk("moderate", "9.7", q, (f"r = {a}\\sin\\theta", rf"With $x^{{2}} + y^{{2}} = r^{{2}}$ and $y = r\sin\theta$, $r^{{2}} = {a}r\sin\theta$, so $r = {a}\sin\theta$."),
            [(f"r = {a}\\cos\\theta", r"This uses $x = r\cos\theta$ on the right side. The right side has $y$, which is $r\sin\theta$."),
             (f"r^{{2}} = {a}\\sin\\theta", r"This does not divide both sides by $r$. After substituting, $r^{2} = ar\sin\theta$, so one factor of $r$ cancels."),
             (f"r = {a}", r"This sets $r^{2}$ equal to $" + str(a) + r"^{2}$ and ignores the $y$ term on the right."),
             (f"r = {a}\\tan\\theta", r"This replaces $y$ by $r\tan\theta$. The correct substitution is $y = r\sin\theta$.")])
    if kind == "line":
        m_ = r.choice([2, 3, 4, 5, 6, 7]); 
        q = rf"Which polar equation is equivalent to the line $y = {m_}x$?"
        return mk("moderate", "9.7", q, (rf"\theta = \arctan {m_}", rf"$y = {m_}x$ gives $\dfrac{{y}}{{x}} = \tan\theta = {m_}$, so $\theta = \arctan {m_}$."),
            [(rf"\theta = \arctan\dfrac{{1}}{{{m_}}}", r"This uses $\tan\theta = \dfrac{x}{y}$. The tangent is $\dfrac{y}{x}$."),
             (rf"r = {m_}", rf"This is a circle of radius ${m_}$. A line through the origin has a constant angle $\theta$."),
             (rf"\theta = {m_}", rf"This uses the slope ${m_}$ as the angle in radians. The angle is the inverse tangent of the slope."),
             (rf"r = {m_}\cos\theta", r"This is a circle through the origin. A line through the origin has a constant angle $\theta$.")])
    if kind == "vert":
        q = rf"Which polar equation is equivalent to $x = {a}$?"
        return mk("easy", "9.7", q, (f"r = {a}\\sec\\theta", rf"$x = r\cos\theta = {a}$, so $r = \dfrac{{{a}}}{{\cos\theta}} = {a}\sec\theta$."),
            [(f"r = {a}\\cos\\theta", r"This multiplies by $\cos\theta$ instead of dividing. $r\cos\theta = a$ gives $r = \dfrac{a}{\cos\theta}$."),
             (f"r = {a}\\csc\\theta", r"This uses $y = r\sin\theta$, which is the line $y = " + str(a) + r"$."),
             (f"r = {a}", r"This is a circle centered at the origin.")])
    k = r.choice([2, 3, 4, 5])
    q = rf"Which polar equation is equivalent to $y = {k}x^{{2}}$ for $x \ne 0$?"
    return mk("difficult", "9.7", q, (rf"r = \dfrac{{\sin\theta}}{{{k}\cos^{{2}}\theta}}", rf"$r\sin\theta = {k}r^{{2}}\cos^{{2}}\theta$. Dividing by $r$ gives $\sin\theta = {k}r\cos^{{2}}\theta$, so $r = \dfrac{{\sin\theta}}{{{k}\cos^{{2}}\theta}}$."),
        [(rf"r = \dfrac{{{k}\sin\theta}}{{\cos^{{2}}\theta}}", rf"This moves the factor ${k}$ to the numerator. It stays in the denominator."),
         (rf"r = \dfrac{{\sin\theta}}{{{k}\cos\theta}}", r"This has $\cos\theta$ instead of $\cos^{2}\theta$. The $x^{2}$ becomes $r^{2}\cos^{2}\theta$."),
         (rf"r = {k}\sin\theta\cos^{{2}}\theta", r"This multiplies by $\cos^{2}\theta$ instead of dividing by it."),
         (rf"r = \dfrac{{\sin\theta}}{{{k}\cos^{{2}}\theta}} \cdot r", r"This leaves an extra factor of $r$ on the right side.")])
t97_rect2polar.max = 99

def t97_samepoint(r):
    a = r.randint(2, 9); th0 = r.choice([pi / 6, pi / 4, pi / 3, 2 * pi / 3, 3 * pi / 4, 5 * pi / 6, pi / 2, 5 * pi / 4, 4 * pi / 3, 7 * pi / 6])
    def cart(rr, tt): return (simplify(rr * cos(tt)), simplify(rr * sin(tt)))
    key = (-a, simplify(th0 + pi))
    wr = [((-a, th0), r"This keeps the angle and changes only the sign of $r$, which reflects the point through the pole."),
          ((a, simplify(th0 + pi)), r"This adds $\pi$ to the angle and keeps $r$, which reflects the point through the pole."),
          ((-a, simplify(th0 - pi / 2)), r"This subtracts $\dfrac{\pi}{2}$, a quarter turn, which does not return to the same ray or its opposite."),
          ((a, simplify(-th0)), r"This reflects the point across the polar axis.")]
    q = rf"A point has polar coordinates $\left({a}, {Lt(th0)}\right)$. Which polar coordinates represent the same point?"
    return mk("easy", "9.7", q, (pt(*key), rf"A negative $r$ with the angle increased by $\pi$ gives the same point, since $\left(-{a}\right)\cos\left({Lt(th0)} + \pi\right) = {a}\cos {Lt(th0)}$ and $\left(-{a}\right)\sin\left({Lt(th0)} + \pi\right) = {a}\sin {Lt(th0)}$.", cart(*key)),
        [(pt(*w), y_, cart(*w)) for w, y_ in wr])
t97_samepoint.max = 99

FAM97 = [lambda r: (r.randint(1, 5) + r.choice([-4, -3, -2, 2, 3, 4]) * cos(th), "a+bcos"), lambda r: (r.randint(1, 5) + r.choice([-4, -3, -2, 2, 3, 4]) * sin(th), "a+bsin"),
         lambda r: (r.randint(2, 6) * cos(2 * th), "cos2"), lambda r: (r.randint(2, 6) * sin(3 * th), "sin3"), lambda r: (r.randint(1, 4) * th, "spiral"), lambda r: (r.randint(2, 6) * cos(th), "cos")]
def polar_slope(f, a0):
    fp = diff(f, th)
    num_ = simplify((fp * sin(th) + f * cos(th)).subs(th, a0)); den_ = simplify((fp * cos(th) - f * sin(th)).subs(th, a0))
    return fp, num_, den_

def t97_dydx(r):
    f, nm = r.choice(FAM97)(r); a0 = r.choice([pi / 6, pi / 4, pi / 3, pi / 2, 2 * pi / 3, 3 * pi / 4, pi, pi / 2])
    fp, nu, de = polar_slope(f, a0)
    if de == 0 or nu == 0 or not (nu.is_finite and de.is_finite): raise Skip("bad")
    key = simplify(nu / de)
    fpv = simplify(fp.subs(th, a0)); fv = simplify(f.subs(th, a0))
    wr = []
    wr.append((simplify(de / nu), r"This is the reciprocal, $\dfrac{dx/d\theta}{dy/d\theta}$. The slope is $\dfrac{dy/d\theta}{dx/d\theta}$.", None))
    wr.append((fpv, r"This is $\dfrac{dr}{d\theta}$ at $\theta = " + Lt(a0) + r"$. The slope $\dfrac{dy}{dx}$ comes from $\dfrac{dy/d\theta}{dx/d\theta}$.", None))
    if simplify(tan(a0)).is_finite:
        wr.append((simplify(tan(a0)), r"This leaves out the terms from the product rule that contain $r$. The derivatives of $x = r\cos\theta$ and $y = r\sin\theta$ each have two terms.", None))
    wr.append((simplify((fp * sin(th) - f * cos(th)).subs(th, a0) / (fp * cos(th) + f * sin(th)).subs(th, a0)) if (fp * cos(th) + f * sin(th)).subs(th, a0) != 0 else None, r"This has a sign error in both product rules. The derivative of $r\cos\theta$ is $r'\cos\theta - r\sin\theta$, and the derivative of $r\sin\theta$ is $r'\sin\theta + r\cos\theta$.", None))
    wr = [(num(v), w, v) for v, w, _ in wr if v is not None]
    q = rf"For the polar curve $r = {Lt(f)}$, what is $\dfrac{{dy}}{{dx}}$ at $\theta = {Lt(a0)}$?"
    return mk("difficult", "9.7", q, (num(key), rf"$\dfrac{{dy}}{{dx}} = \dfrac{{r'\sin\theta + r\cos\theta}}{{r'\cos\theta - r\sin\theta}}$. At $\theta = {Lt(a0)}$, $r = {Lt(fv)}$ and $r' = {Lt(fpv)}$, so the numerator is ${Lt(nu)}$ and the denominator is ${Lt(de)}$, giving ${num(key)}$.", key), wr)
t97_dydx.max = 99

def t97_dydtheta(r):
    f, nm = r.choice(FAM97[:4] + FAM97[5:])(r)
    fp = diff(f, th)
    key = expand(diff(f * sin(th), th))
    w1 = fp * sin(th); w2 = expand(diff(f * cos(th), th)); w3 = f * cos(th); w4 = fp * cos(th) + f * sin(th)
    q = rf"A polar curve is given by $r = {Lt(f)}$. Which expression equals $\dfrac{{dy}}{{d\theta}}$?"
    return mk("moderate", "9.7", q, (Lt(key), rf"Since $y = r\sin\theta$, the product rule gives $\dfrac{{dy}}{{d\theta}} = \dfrac{{dr}}{{d\theta}}\sin\theta + r\cos\theta = {Lt(key)}$.", key),
        [(Lt(expand(w1)), r"This leaves out the term $r\cos\theta$ from the product rule.", w1),
         (Lt(w2), r"This is $\dfrac{dx}{d\theta}$, the derivative of $r\cos\theta$, not of $r\sin\theta$.", w2),
         (Lt(expand(w3)), r"This differentiates only $\sin\theta$ and treats $r$ as constant.", w3),
         (Lt(expand(w4)), r"This has the wrong sign in the product rule for $r\sin\theta$. The derivative of $\sin\theta$ is $\cos\theta$, so $r\cos\theta$ appears with $r'\sin\theta$.", w4)])
t97_dydtheta.max = 99

def t97_horiz(r):
    sgn = r.choice([1, -1]); a = r.randint(1, 9); hv = r.choice(["h", "v"])
    body = "1 + \\cos\\theta" if sgn == 1 else "1 - \\cos\\theta"
    th_h = pi / 3 if sgn == 1 else 2 * pi / 3; th_v = 2 * pi / 3 if sgn == 1 else pi / 3
    key, other = (th_h, th_v) if hv == "h" else (th_v, th_h)
    pr = "horizontal" if hv == "h" else "vertical"
    wrong_sin = pi / 6 if key == pi / 3 else 5 * pi / 6
    cof = f"{a}" if a != 1 else ""
    eq = rf"r = {cof}\left({body}\right)" if a != 1 else rf"r = {body}"
    q = rf"For the polar curve ${eq}$ with $0 < \theta < \pi$, at what value of $\theta$ does the curve have a {pr} tangent line?"
    if hv == "h":
        fac = r"\cos\theta = \dfrac{1}{2}" if sgn == 1 else r"\cos\theta = -\dfrac{1}{2}"
        whyk = rf"$y = r\sin\theta$, and $\dfrac{{dy}}{{d\theta}} = {a if a != 1 else ''}\left(\cos\theta {'+' if sgn == 1 else '-'} \cos 2\theta\right)$, which factors as ${a if a != 1 else ''}(2\cos\theta {'-' if sgn == 1 else '+'} 1)(\cos\theta {'+' if sgn == 1 else '-'} 1)$ and is zero on the interval when ${fac}$, so $\theta = {Lt(key)}$."
    else:
        fac = r"\cos\theta = -\dfrac{1}{2}" if sgn == 1 else r"\cos\theta = \dfrac{1}{2}"
        whyk = rf"$x = r\cos\theta$, and $\dfrac{{dx}}{{d\theta}} = {'-' if sgn == 1 else ''}{a if a != 1 else ''}\sin\theta\left(2\cos\theta {'+' if sgn == 1 else '-'} 1\right)$ is zero on the interval when ${fac}$, so $\theta = {Lt(key)}$."
    return mk("difficult", "9.7", q, (rf"\theta = {Lt(key)}", whyk),
        [(rf"\theta = {Lt(other)}", rf"This is where the tangent line is {'vertical' if hv == 'h' else 'horizontal'}. A {pr} tangent line needs $\dfrac{{d{'y' if hv == 'h' else 'x'}}}{{d\theta}} = 0$."),
         (r"\theta = \frac{\pi}{2}", r"This is where $\cos\theta = 0$. The factor that makes the derivative zero is not $\cos\theta$."),
         (rf"\theta = {Lt(wrong_sin)}", r"This solves $\sin\theta = \dfrac{1}{2}$. The equation to solve involves $\cos\theta$.")])
t97_horiz.max = 99

def t97_pole(r):
    kind = r.choice(["lim", "c2"])
    if kind == "lim":
        a = r.randint(1, 8)
        eq = f"r = {a} + {2 * a}\\cos\\theta"
        q = rf"For which values of $\theta$ in $0 \le \theta < 2\pi$ does the polar curve ${eq}$ pass through the pole?"
        return mk("moderate", "9.7", q, (rf"\theta = \dfrac{{2\pi}}{{3}} \text{{ and }} \theta = \dfrac{{4\pi}}{{3}}", rf"The curve is at the pole when $r = 0$: ${a} + {2 * a}\cos\theta = 0$ gives $\cos\theta = -\dfrac{{1}}{{2}}$, so $\theta = \dfrac{{2\pi}}{{3}}$ or $\dfrac{{4\pi}}{{3}}$."),
            [(rf"\theta = \dfrac{{\pi}}{{3}} \text{{ and }} \theta = \dfrac{{5\pi}}{{3}}", r"This solves $\cos\theta = \dfrac{1}{2}$, which has the wrong sign. The equation is $\cos\theta = -\dfrac{1}{2}$."),
             (rf"\theta = \dfrac{{\pi}}{{2}} \text{{ and }} \theta = \dfrac{{3\pi}}{{2}}", r"This solves $\cos\theta = 0$, which sets only the cosine factor to zero."),
             (rf"\theta = 0 \text{{ and }} \theta = \pi", r"This solves $\dfrac{dr}{d\theta} = 0$. The curve passes through the pole where $r = 0$.")])
    a = r.randint(2, 9)
    q = rf"For which values of $\theta$ in $0 \le \theta < \pi$ does the polar curve $r = {a}\cos 2\theta$ pass through the pole?"
    return mk("moderate", "9.7", q, (rf"\theta = \dfrac{{\pi}}{{4}} \text{{ and }} \theta = \dfrac{{3\pi}}{{4}}", r"The curve is at the pole when $r = 0$: $\cos 2\theta = 0$ gives $2\theta = \dfrac{\pi}{2}$ or $\dfrac{3\pi}{2}$, so $\theta = \dfrac{\pi}{4}$ or $\dfrac{3\pi}{4}$."),
        [(rf"\theta = \dfrac{{\pi}}{{2}}", r"This solves $\cos\theta = 0$. The equation is $\cos 2\theta = 0$."),
         (rf"\theta = \dfrac{{\pi}}{{8}} \text{{ and }} \theta = \dfrac{{3\pi}}{{8}}", r"This takes $2\theta = \dfrac{\pi}{4}$ or $\dfrac{3\pi}{4}$. The cosine is zero at $\dfrac{\pi}{2}$ and $\dfrac{3\pi}{2}$."),
         (rf"\theta = 0 \text{{ and }} \theta = \dfrac{{\pi}}{{2}}", r"This solves $\sin 2\theta = 0$, which is where $\dfrac{dr}{d\theta} = 0$. The curve is at the pole where $r = 0$.")])
t97_pole.max = 99

CAL97 = [(2 + 3 * sin(2 * th), "2 + 3\\sin 2\\theta"), (1 + 2 * cos(th) + th, "1 + 2\\cos\\theta + \\theta"), (th * exp(-th / 3), "\\theta e^{-\\theta/3}"), (3 + cos(3 * th), "3 + \\cos 3\\theta"), (2 * th + sin(th), "2\\theta + \\sin\\theta"), (4 * cos(th) - th, "4\\cos\\theta - \\theta")]
def t97_calc(r):
    f, tx = r.choice(CAL97); a0 = r.choice([Rational(1, 2), 1, Rational(3, 2), 2, Rational(5, 2)])
    fp = diff(f, th)
    nu = N((fp * sin(th) + f * cos(th)).subs(th, a0), 20); de = N((fp * cos(th) - f * sin(th)).subs(th, a0), 20)
    if abs(de) < 0.05: raise Skip("vertical")
    key = nu / de
    fpv = N(fp.subs(th, a0), 20); tn = N(tan(a0), 20)
    sw = N((fp * sin(th) - f * cos(th)).subs(th, a0) / (fp * cos(th) + f * sin(th)).subs(th, a0), 20)
    chs = dd(key, de / nu, fpv, tn, sw)
    q = rf"For the polar curve $r = {tx}$, what is $\dfrac{{dy}}{{dx}}$ at $\theta = {Lt(a0)}$? Give the answer to three decimal places."
    return mk("difficult", "9.7", q, (chs[0], rf"$\dfrac{{dy}}{{dx}} = \dfrac{{r'\sin\theta + r\cos\theta}}{{r'\cos\theta - r\sin\theta}}$. At $\theta = {Lt(a0)}$ the numerator is ${d3(nu)}$ and the denominator is ${d3(de)}$, so $\dfrac{{dy}}{{dx}} = {chs[0]}$."),
        [(chs[1], r"This is the reciprocal, $\dfrac{dx/d\theta}{dy/d\theta}$."), (chs[2], r"This is $\dfrac{dr}{d\theta}$, not the slope."),
         (chs[3], r"This is $\tan\theta$, which comes from leaving out the terms with $r$ in the product rules."), (chs[4], r"This has a sign error in both product rules.")], calc=True)
t97_calc.max = 99

def t97_circle(r):
    a = r.randint(2, 15); fn = r.choice(["sin", "cos"])
    h = Rational(a, 2)
    if fn == "sin":
        key = f"center $\\left(0, {Lt(h)}\\right)$ and radius ${Lt(h)}$"; wr = [(f"center $\\left({Lt(h)}, 0\\right)$ and radius ${Lt(h)}$", r"This puts the center on the $x$-axis. A sine function gives a circle centered on the $y$-axis."), (f"center $\\left(0, {a}\\right)$ and radius ${a}$", rf"This uses ${a}$ as the radius. The greatest value of $r$ is ${a}$, which is the diameter."), (f"center $\\left(0, {Lt(h)}\\right)$ and radius ${a}$", rf"The radius is half of the greatest value of $r$, which is ${Lt(h)}$.")]
        why = rf"Multiplying by $r$ gives $x^{{2}} + y^{{2}} = {a}y$, which is $x^{{2}} + \left(y - {Lt(h)}\right)^{{2}} = {Lt(h * h)}$."
        wr.append((f"center $\\left(0, 0\\right)$ and radius ${Lt(h)}$", r"The circle passes through the pole, so it is not centered at the pole."))
    else:
        key = f"center $\\left({Lt(h)}, 0\\right)$ and radius ${Lt(h)}$"; wr = [(f"center $\\left(0, {Lt(h)}\\right)$ and radius ${Lt(h)}$", r"This puts the center on the $y$-axis. A cosine function gives a circle centered on the $x$-axis."), (f"center $\\left({a}, 0\\right)$ and radius ${a}$", rf"This uses ${a}$ as the radius. The greatest value of $r$ is ${a}$, which is the diameter."), (f"center $\\left({Lt(h)}, 0\\right)$ and radius ${a}$", rf"The radius is half of the greatest value of $r$, which is ${Lt(h)}$.")]
        why = rf"Multiplying by $r$ gives $x^{{2}} + y^{{2}} = {a}x$, which is $\left(x - {Lt(h)}\right)^{{2}} + y^{{2}} = {Lt(h * h)}$."
        wr.append((f"center $\\left(0, 0\\right)$ and radius ${Lt(h)}$", r"The circle passes through the pole, so it is not centered at the pole."))
    q = rf"The graph of the polar equation $r = {a}\{fn}\theta$ is a circle. Which describes it?"
    return mk("moderate", "9.7", q, (text_choice(key), why), [(text_choice(c), w) for c, w in wr])
t97_circle.max = 99

def t97_behav(r):
    kind = r.choice(["cos", "sin"]); b = r.choice([-4, -3, -2, 1, 2, 3, 4]); a = r.randint(abs(b) + 1, abs(b) + 4)
    if kind == "cos":
        f = a + b * cos(th); lo, hi = 0, pi; sg = -1 if b > 0 else 1
    else:
        f = a + b * sin(th); lo, hi = -pi / 2, pi / 2; sg = 1 if b > 0 else -1
    q = rf"For the polar curve $r = {Lt(f)}$, what happens to the distance from the point on the curve to the pole as $\theta$ increases from ${Lt(lo)}$ to ${Lt(hi)}$?"
    ch = {1: "The distance increases.", -1: "The distance decreases."}
    fp = diff(f, th)
    return mk("easy", "9.7", q, (text_choice(ch[sg]), rf"Here $r = {Lt(f)} > 0$ on the whole interval, so $r$ is the distance. $\dfrac{{dr}}{{d\theta}} = {Lt(fp)}$ is {'positive' if sg > 0 else 'negative'} for ${Lt(lo)} < \theta < {Lt(hi)}$, so the distance {'increases' if sg > 0 else 'decreases'}."),
        [(text_choice(ch[-sg]), rf"The derivative $\dfrac{{dr}}{{d\theta}} = {Lt(fp)}$ is {'positive' if sg > 0 else 'negative'} on the interval, so the distance {'increases' if sg > 0 else 'decreases'}."),
         (text_choice("The distance stays constant."), r"The distance is constant only when $r$ is constant. Here $\dfrac{dr}{d\theta}$ is not zero."),
         (text_choice("The distance decreases and then increases."), rf"The derivative $\dfrac{{dr}}{{d\theta}} = {Lt(fp)}$ does not change sign on the open interval, so $r$ is monotonic.")])
t97_behav.max = 99

def t97_rmax(r):
    a = r.randint(1, 6); b = r.choice([-7, -6, -5, -4, -3, 2, 3, 4, 5, 6, 7]); fn = r.choice(["sin", "cos"])
    key = abs(a) + abs(b)
    f = a + b * (sin(th) if fn == "sin" else cos(th))
    q = rf"For the polar curve $r = {Lt(f)}$, what is the greatest distance from a point on the curve to the pole?"
    return mk("easy", "9.7", q, (num(key), rf"$r$ ranges from ${a - abs(b)}$ to ${a + abs(b)}$, so the distance $|r|$ is greatest at ${key}$.", key),
        [(num(a + b), r"This is the value of $r$ when the sine or cosine equals $1$. When the coefficient is negative, the largest distance occurs when it equals $-1$.", a + b),
         (num(a), r"This is the constant term. The oscillating term changes $r$.", a),
         (num(abs(b)), r"This is the amplitude of the oscillating term, without the constant term.", abs(b)),
         (num(a * abs(b)), r"This multiplies the coefficients. The greatest value of $r$ is found by adding their absolute values.", a * abs(b))])
t97_rmax.max = 99

# ================================================================== 9.8 area of a polar region
def pint(f, a, b):
    return simplify(integrate(f, (th, a, b)))

def half_sq(f, a, b):
    return simplify(Rational(1, 2) * integrate(expand(f**2), (th, a, b)))

def area_expr(f, a, b):
    return rf"\frac{{1}}{{2}}\int_{{{Lt(a)}}}^{{{Lt(b)}}} \left({Lt(f)}\right)^{{2}}\,d\theta"

FAM98 = [lambda r: r.randint(1, 4) + r.randint(1, 4) * cos(th), lambda r: r.randint(1, 4) + r.randint(1, 4) * sin(th), lambda r: r.randint(2, 6) * sin(2 * th), lambda r: r.randint(2, 6) * cos(th),
         lambda r: r.randint(1, 4) * th, lambda r: r.randint(2, 5) + th**2, lambda r: sqrt(th) * r.randint(1, 3)]
def t98_setup(r):
    f = r.choice(FAM98)(r); a, b = r.choice([(0, pi / 2), (0, pi), (0, 2 * pi), (pi / 6, pi / 2), (0, pi / 3), (pi / 2, pi), (0, 1), (1, 2)])
    if f.has(th) and not f.has(sin, cos) and a in (pi / 6, pi / 3, pi / 2, pi): pass
    fp = diff(f, th)
    key = area_expr(f, a, b)
    q = rf"Which integral gives the area of the region bounded by the polar curve $r = {Lt(f)}$ and the rays $\theta = {Lt(a)}$ and $\theta = {Lt(b)}$?"
    lo, hi = Lt(a), Lt(b)
    return mk("easy", "9.8", q, (key, r"The area of a polar region is $\dfrac{1}{2}\displaystyle\int_{\alpha}^{\beta} r^{2}\,d\theta$."),
        [(rf"\int_{{{lo}}}^{{{hi}}} \left({Lt(f)}\right)^{{2}}\,d\theta", r"This leaves out the factor $\dfrac{1}{2}$. The area of a thin sector is $\dfrac{1}{2}r^{2}\,d\theta$."),
         (rf"\frac{{1}}{{2}}\int_{{{lo}}}^{{{hi}}} \left({Lt(f)}\right)d\theta", r"This does not square $r$. The area element is $\dfrac{1}{2}r^{2}\,d\theta$."),
         (rf"\frac{{1}}{{2}}\left(\int_{{{lo}}}^{{{hi}}} \left({Lt(f)}\right)d\theta\right)^{{2}}", r"This squares the integral. The square goes inside the integral, on $r$."),
         (rf"\frac{{1}}{{2}}\int_{{{lo}}}^{{{hi}}} \left({Lt(fp)}\right)^{{2}}\,d\theta", r"This squares $\dfrac{dr}{d\theta}$. The area uses $r$ itself.")])
t98_setup.max = 99

def t98_sector(r):
    a = r.randint(2, 9); lo, hi = r.choice([(0, pi / 3), (0, pi / 2), (pi / 6, pi / 2), (0, 2 * pi / 3), (pi / 4, 3 * pi / 4), (0, pi), (pi / 3, pi), (pi / 6, 5 * pi / 6)])
    d = hi - lo; key = Rational(a * a, 2) * d
    q = rf"What is the area of the region bounded by the polar curve $r = {a}$ and the rays $\theta = {Lt(lo)}$ and $\theta = {Lt(hi)}$?"
    return mk("easy", "9.8", q, (num(key), rf"$\dfrac{{1}}{{2}}\displaystyle\int_{{{Lt(lo)}}}^{{{Lt(hi)}}} {a * a}\,d\theta = \dfrac{{{a * a}}}{{2}}\left({Lt(d)}\right) = {num(key)}$.", key),
        [(num(a * a * d), r"This leaves out the factor $\dfrac{1}{2}$.", a * a * d),
         (num(Rational(a, 2) * d), r"This does not square the radius.", Rational(a, 2) * d),
         (num(a * d), r"This is the arc length of the circle, $r\theta$, not the area of the sector.", a * d),
         (num(pi * a * a), r"This is the area of the whole circle. The region is only a sector.", pi * a * a)])
t98_sector.max = 99

def t98_circle(r):
    a = r.randint(2, 12); fn = r.choice(["sin", "cos"])
    f = a * (sin(th) if fn == "sin" else cos(th))
    lo, hi = (0, pi) if fn == "sin" else (-pi / 2, pi / 2)
    key = half_sq(f, lo, hi)
    q = rf"What is the area of the region enclosed by the polar curve $r = {a}\{fn}\theta$?"
    return mk("moderate", "9.8", q, (num(key), rf"The curve is traced once for ${Lt(lo)} \le \theta \le {Lt(hi)}$, so the area is $\dfrac{{1}}{{2}}\displaystyle\int_{{{Lt(lo)}}}^{{{Lt(hi)}}} {a * a}\{fn}^{{2}}\theta\,d\theta = {num(key)}$.", key),
        [(num(pi * a * a), rf"This is the area of a circle of radius ${a}$. The greatest value of $r$ is ${a}$, which is the diameter, so the radius is ${Lt(Rational(a, 2))}$.", pi * a * a),
         (num(half_sq(f, 0, 2 * pi)), r"This integrates over $0$ to $2\pi$, which traces the circle twice.", half_sq(f, 0, 2 * pi)),
         (num(pint(f / 2, lo, hi)), r"This does not square $r$.", pint(f / 2, lo, hi)),
         (num(pint(f**2, lo, hi)), r"This leaves out the factor $\dfrac{1}{2}$.", pint(f**2, lo, hi))])
t98_circle.max = 99

def t98_quadrant(r):
    a = r.randint(1, 5); b = r.randint(1, 5); fn = r.choice(["sin", "cos"])
    f = a + b * (sin(th) if fn == "sin" else cos(th)); lo, hi = 0, pi / 2
    key = half_sq(f, lo, hi)
    nocross = simplify(Rational(1, 2) * integrate(a * a + b * b * (sin(th) if fn == "sin" else cos(th))**2, (th, lo, hi)))
    nohalf = 2 * key
    const = Rational(1, 2) * f.subs(th, hi)**2 * (hi - lo)
    q = rf"What is the area of the region bounded by the polar curve $r = {Lt(f)}$ and the rays $\theta = 0$ and $\theta = \dfrac{{\pi}}{{2}}$?"
    return mk("difficult", "9.8", q, (num(key), rf"$\dfrac{{1}}{{2}}\displaystyle\int_0^{{\pi/2}} \left({Lt(f)}\right)^{{2}}d\theta = \dfrac{{1}}{{2}}\displaystyle\int_0^{{\pi/2}} \left({a * a} + {2 * a * b}\{fn}\theta + {b * b}\{fn}^{{2}}\theta\right)d\theta = {num(key)}$.", key),
        [(num(nocross), r"This squares the terms of $r$ separately and leaves out the middle term $2ab\sin\theta$ or $2ab\cos\theta$ of the square.", nocross),
         (num(nohalf), r"This leaves out the factor $\dfrac{1}{2}$.", nohalf),
         (num(const), r"This treats $r$ as constant at its value at the end of the interval and finds the area of a circular sector.", const),
         (num(pint(f, lo, hi) / 2), r"This does not square $r$.", pint(f, lo, hi) / 2)])
t98_quadrant.max = 99

def t98_rose(r):
    n = r.choice([2, 3, 4, 5]); a = r.randint(2, 9); fn = r.choice(["sin", "cos"])
    f = a * (sin(n * th) if fn == "sin" else cos(n * th))
    lo, hi = (0, pi / n) if fn == "sin" else (-pi / (2 * n), pi / (2 * n))
    key = half_sq(f, lo, hi)
    assert same(key, pi * a * a / (4 * n))
    q = rf"What is the area of one petal of the rose $r = {a}\{fn}({n}\theta)$?"
    return mk("moderate", "9.8", q, (num(key), rf"One petal is traced for ${Lt(lo)} \le \theta \le {Lt(hi)}$, so its area is $\dfrac{{1}}{{2}}\displaystyle\int_{{{Lt(lo)}}}^{{{Lt(hi)}}} {a * a}\{fn}^{{2}}({n}\theta)\,d\theta = {num(key)}$.", key),
        [(num(n * key), rf"This is the area of ${n}$ petals, not one.", n * key),
         (num(half_sq(f, lo * 2, hi * 2)), r"This integrates over twice the interval, which includes a second petal.", half_sq(f, lo * 2, hi * 2)),
         (num(half_sq(f, lo, hi / 2) if fn == "sin" else half_sq(f, 0, hi)), r"This integrates over half of the interval of one petal.", half_sq(f, lo, hi / 2) if fn == "sin" else half_sq(f, 0, hi)),
         (num(key / n), r"This divides by $n$ a second time. The petal already comes from the interval of length $\dfrac{\pi}{n}$.", key / n)])
t98_rose.max = 99

def t98_rose_all(r):
    n = r.choice([3, 5, 7, 2, 4]); a = r.randint(2, 9); fn = r.choice(["sin", "cos"])
    f = a * (sin(n * th) if fn == "sin" else cos(n * th))
    key = pi * a * a / 4 if n % 2 else pi * a * a / 2
    check = half_sq(f, 0, pi) if n % 2 else half_sq(f, 0, 2 * pi)
    assert same(key, check), (n, key, check)
    other = pi * a * a / 2 if n % 2 else pi * a * a / 4
    petal = pi * a * a / (4 * n)
    petals = (n if n % 2 else 2 * n)
    q = rf"What is the total area enclosed by the rose $r = {a}\{fn}({n}\theta)$?"
    why = (rf"The rose has ${n}$ petals, each of area ${Lt(petal)}$, so the total is ${n}\cdot {Lt(petal)} = {num(key)}$." if n % 2 else
           rf"The rose has ${2 * n}$ petals, each of area ${Lt(petal)}$, so the total is ${2 * n}\cdot {Lt(petal)} = {num(key)}$.")
    return mk("difficult", "9.8", q, (num(key), why, key),
        [(num(other), (r"This integrates over $0$ to $2\pi$, which traces every petal twice." if n % 2 else rf"This counts only ${n}$ petals. A rose $r = a\sin(n\theta)$ with $n$ even has ${2 * n}$ petals."), other),
         (num(petal), r"This is the area of one petal, not the whole rose.", petal),
         (num(pi * a * a), rf"This is the area of a circle of radius ${a}$. The petals are inside that circle but do not fill it.", pi * a * a),
         (num(2 * key), r"This doubles the correct total.", 2 * key)])
t98_rose_all.max = 99

def th_tex(c):
    c = Rational(c)
    if c.q == 1:
        return r"\theta" if c == 1 else f"{c.p}\\theta"
    return (f"{c.p}" if c.p != 1 else "") + f"\\theta/{c.q}"

def e_tex(c):
    c = Rational(c)
    return "e" if c == 1 else f"e^{{{Lt(c)}}}"

def t98_exp(r):
    k = Rational(r.choice([Rational(1, 2), 1, 2, Rational(1, 3)])); b = r.choice([1, 2, 3])
    f = exp(k * th)
    key = (exp(2 * k * b) - 1) / (4 * k)
    assert same(key, half_sq(f, 0, b))
    def form(c):
        c = Rational(c)
        return rf"{'' if c == 1 else Lt(c)}\left({e_tex(2 * k * b)} - 1\right)"
    wr = [(form(Rational(1, 2)), rf"This leaves out the chain rule factor when integrating $e^{{{th_tex(2 * k)}}}$. The antiderivative has the factor $\dfrac{{1}}{{{Lt(2 * k)}}}$.", Rational(1, 2) * (exp(2 * k * b) - 1)),
          (form(1 / (2 * k)), r"This leaves out the factor $\dfrac{1}{2}$ in the area formula.", (exp(2 * k * b) - 1) / (2 * k)),
          (rf"{'' if 1 / (4 * k) == 1 else Lt(1 / (4 * k))}\left({e_tex(k * b)} - 1\right)", r"This does not square $r$, so the exponent is $k\theta$ instead of $2k\theta$.", (exp(k * b) - 1) / (4 * k)),
          (form(1 / (2 * k)), r"x", None),
          (form(1 / (2 * k) * 2 / 2 * 1 + 0), r"x", None)]
    wr = wr[:3] + [(form(Rational(1, 4)), r"This divides by $4$ and leaves out the factor $\dfrac{1}{k}$ from the chain rule.", (exp(2 * k * b) - 1) / 4)]
    q = rf"What is the area of the region bounded by the polar curve $r = e^{{{th_tex(k)}}}$ and the rays $\theta = 0$ and $\theta = {b}$?"
    return mk("moderate", "9.8", q, (form(1 / (4 * k)), rf"$\dfrac{{1}}{{2}}\displaystyle\int_0^{{{b}}} e^{{{th_tex(2 * k)}}}\,d\theta = \dfrac{{1}}{{2}}\cdot \dfrac{{1}}{{{Lt(2 * k)}}}\left({e_tex(2 * k * b)} - 1\right) = {form(1 / (4 * k))}$.", key), wr)
t98_exp.max = 99

def t98_pow(r):
    p = r.choice([Rational(1, 2), 1, Rational(3, 2), 2, 3]); b = r.randint(1, 4)
    f = th**p
    key = Rational(1, 2) * Rational(b)**(2 * p + 1) / (2 * p + 1)
    assert same(key, half_sq(f, 0, b))
    wr = [(Rational(b)**(2 * p + 1) / (2 * p + 1), r"This leaves out the factor $\dfrac{1}{2}$."),
          (Rational(1, 2) * Rational(b)**(p + 1) / (p + 1), r"This does not square $r$."),
          (Rational(1, 2) * Rational(b)**(2 * p + 1) / (2 * p), r"This divides by the old exponent $2p$ instead of the new exponent $2p + 1$ when integrating $\theta^{2p}$.")]
    q = rf"What is the area of the region bounded by the polar curve $r = {Lt(th**p)}$ and the rays $\theta = 0$ and $\theta = {b}$?"
    return mk("moderate", "9.8", q, (num(key), rf"$\dfrac{{1}}{{2}}\displaystyle\int_0^{{{b}}} {Lt(th**(2 * p))}\,d\theta = \dfrac{{1}}{{2}}\cdot \dfrac{{{b}^{{{Lt(2 * p + 1)}}}}}{{{Lt(2 * p + 1)}}} = {num(key)}$.", key),
        [(num(w), y_, w) for w, y_ in wr])
t98_pow.max = 99

CAL98 = [(2 + sin(2 * th), "2 + \\sin 2\\theta"), (sqrt(th) + cos(th), "\\sqrt{\\theta} + \\cos\\theta"), (1 + th * sin(th), "1 + \\theta\\sin\\theta"), (exp(sin(th)), "e^{\\sin\\theta}"), (th + 2 * cos(th), "\\theta + 2\\cos\\theta"), (3 - th**2 / 4, "3 - \\dfrac{\\theta^{2}}{4}")]
def t98_calc(r):
    f, tx = r.choice(CAL98); a = r.choice([0, 0, 1]); b = r.choice([2, 3, 4]) if a == 0 else r.choice([2, 3])
    key = nint2(f**2 / 2, a, b, var=th)
    nohalf = 2 * key; nosq = nint2(f / 2, a, b, var=th)
    sector = float(f.subs(th, b))**2 / 2 * (b - a)
    chs = dd(key, nohalf, nosq, sector)
    q = rf"What is the area of the region bounded by the polar curve $r = {tx}$ and the rays $\theta = {a}$ and $\theta = {b}$? Give the answer to three decimal places."
    return mk("moderate", "9.8", q, (chs[0], rf"The area is $\dfrac{{1}}{{2}}\displaystyle\int_{{{a}}}^{{{b}}} \left({tx}\right)^{{2}}d\theta = {chs[0]}$ by calculator."),
        [(chs[1], r"This leaves out the factor $\dfrac{1}{2}$."), (chs[2], r"This does not square $r$."),
         (chs[3], f"This treats the region as a circular sector with the constant radius $r({b})$.")], calc=True)
t98_calc.max = 99

CAL98B = [(exp(sin(th)), "e^{\\sin\\theta}"), (2 + sin(th) + cos(2 * th), "2 + \\sin\\theta + \\cos 2\\theta"), (3 + 2 * cos(th) * sin(2 * th), "3 + 2\\cos\\theta\\sin 2\\theta"), (sqrt(2 + cos(th)), "\\sqrt{2 + \\cos\\theta}"), (1 + th * (2 * pi - th) / 4, "1 + \\dfrac{\\theta(2\\pi - \\theta)}{4}")]
def t98_calc2(r):
    f, tx = r.choice(CAL98B); lo, hi = r.choice([(0, 2 * pi), (0, pi), (-pi / 2, pi / 2)])
    key = nint2(f**2 / 2, lo, hi, var=th)
    nohalf = 2 * key
    mx = max(float(f.subs(th, lo + (hi - lo) * i / 400)) for i in range(401))
    circ = pi * mx**2 * (hi - lo) / (2 * pi) / 1
    r0 = float(f.subs(th, lo)); sect = r0**2 / 2 * float(hi - lo)
    chs = dd(key, nohalf, circ, sect)
    q = rf"What is the area of the region bounded by the polar curve $r = {tx}$ for ${Lt(lo)} \le \theta \le {Lt(hi)}$ and the rays $\theta = {Lt(lo)}$ and $\theta = {Lt(hi)}$? Give the answer to three decimal places."
    return mk("moderate", "9.8", q, (chs[0], rf"The area is $\dfrac{{1}}{{2}}\displaystyle\int_{{{Lt(lo)}}}^{{{Lt(hi)}}} \left({tx}\right)^{{2}}d\theta = {chs[0]}$ by calculator."),
        [(chs[1], r"This leaves out the factor $\dfrac{1}{2}$."), (chs[2], r"This uses the area of a circular sector with the largest value of $r$ as the radius. The radius changes with $\theta$, so the area needs the integral."),
         (chs[3], f"This uses the area of a circular sector with the constant radius $r({Lt(lo)})$.")], calc=True)
t98_calc2.max = 99

def t98_inner(r):
    a = r.randint(1, 6); fn = r.choice(["cos", "sin"])
    if fn == "cos":
        f = a * (1 + 2 * cos(th)); lo, hi = 2 * pi / 3, 4 * pi / 3; olo, ohi = -2 * pi / 3, 2 * pi / 3
    else:
        f = a * (1 + 2 * sin(th)); lo, hi = 7 * pi / 6, 11 * pi / 6; olo, ohi = -pi / 6, 7 * pi / 6
    key = half_sq(f, lo, hi); outer = half_sq(f, olo, ohi); full = half_sq(f, 0, 2 * pi)
    first = half_sq(f, 0, lo if fn == "cos" else pi / 2)
    body = "1 + 2\\cos\\theta" if fn == "cos" else "1 + 2\\sin\\theta"
    q = rf"The polar curve $r = {a if a != 1 else ''}\left({body}\right)$ has an inner loop. What is the area of the region inside the inner loop?" if a != 1 else rf"The polar curve $r = {body}$ has an inner loop. What is the area of the region inside the inner loop?"
    return mk("difficult", "9.8", q, (num(key), rf"The inner loop is traced while $r < 0$, for ${Lt(lo)} \le \theta \le {Lt(hi)}$. Its area is $\dfrac{{1}}{{2}}\displaystyle\int_{{{Lt(lo)}}}^{{{Lt(hi)}}} \left({Lt(f)}\right)^{{2}}d\theta = {num(key)}$.", key),
        [(num(full), r"This integrates over $0$ to $2\pi$, a full turn, which adds the area of the outer loop and the inner loop.", full),
         (num(outer), r"This is the area of the outer loop, traced while $r > 0$.", outer),
         (num(outer - key), r"This is the area between the loops, the outer loop minus the inner loop.", outer - key),
         (num(key / 2), r"This is half of the inner loop. The inner loop is traced over the whole interval where $r < 0$.", key / 2)])
t98_inner.max = 99

def t98_limits(r):
    n = r.choice([2, 3, 4]); a = r.randint(2, 7)
    f = a * sin(n * th)
    lo_k = rf"0"; hi_k = rf"\frac{{\pi}}{{{n}}}"
    key = rf"\frac{{1}}{{2}}\int_{{0}}^{{\pi/{n}}} \left({a}\sin {n}\theta\right)^{{2}}\,d\theta"
    q = rf"Which integral gives the area of one petal of the rose $r = {a}\sin({n}\theta)$, the petal that begins at $\theta = 0$?"
    return mk("moderate", "9.8", q, (key, rf"The first petal starts at $\theta = 0$ and ends at the next zero of $r$, where ${n}\theta = \pi$, so $\theta = \dfrac{{\pi}}{{{n}}}."[:-1] + "$."),
        [(rf"\frac{{1}}{{2}}\int_{{0}}^{{\pi}} \left({a}\sin {n}\theta\right)^{{2}}\,d\theta", rf"This integrates over $0$ to $\pi$, which covers more than one petal. One petal needs ${n}\theta$ to go from $0$ to $\pi$."),
         (rf"\frac{{1}}{{2}}\int_{{0}}^{{2\pi}} \left({a}\sin {n}\theta\right)^{{2}}\,d\theta", r"This integrates over a full turn, which covers the whole rose, not one petal."),
         (rf"\frac{{1}}{{2}}\int_{{0}}^{{\pi/{2 * n}}} \left({a}\sin {n}\theta\right)^{{2}}\,d\theta", rf"This stops at $\theta = \dfrac{{\pi}}{{{2 * n}}}$, where ${n}\theta = \dfrac{{\pi}}{{2}}$. That is only half of the petal."),
         (rf"\int_{{0}}^{{\pi/{n}}} \left({a}\sin {n}\theta\right)^{{2}}\,d\theta", r"This leaves out the factor $\dfrac{1}{2}$.")])
t98_limits.max = 99

# ================================================================== 9.9 area bounded by two polar curves
def cexpr(c, e):
    return (e if c == 1 else f"{c}{e}")

def t99_cc(r):
    b = r.randint(1, 6); kind = r.choice(["out", "both"])
    f = 3 * b * cos(th); g = b * (1 + cos(th))
    stem = rf"The polar curves $r = {cexpr(3 * b, chr(92) + 'cos' + chr(92) + 'theta')}$ and $r = {b if b != 1 else ''}\left(1 + \cos\theta\right)$ intersect at $\theta = \pm\dfrac{{\pi}}{{3}}$." if b != 1 else rf"The polar curves $r = 3\cos\theta$ and $r = 1 + \cos\theta$ intersect at $\theta = \pm\dfrac{{\pi}}{{3}}$."
    s3 = pi / 3
    if kind == "out":
        key = simplify(Rational(1, 2) * integrate(expand(f**2 - g**2), (th, -s3, s3)))
        assert same(key, pi * b * b)
        half = simplify(Rational(1, 2) * integrate(expand(f**2 - g**2), (th, 0, s3)))
        rev = -key
        diffsq = simplify(Rational(1, 2) * integrate(expand((f - g)**2), (th, -s3, s3)))
        wide = simplify(Rational(1, 2) * integrate(expand(f**2 - g**2), (th, -pi / 2, pi / 2)))
        q = stem + " What is the area of the region inside the circle and outside the cardioid?"
        return mk("difficult", "9.9", q, (num(key), rf"The circle is farther from the pole for $-\dfrac{{\pi}}{{3}} < \theta < \dfrac{{\pi}}{{3}}$, so the area is $\dfrac{{1}}{{2}}\displaystyle\int_{{-\pi/3}}^{{\pi/3}} \left(r_{{\text{{circle}}}}^{{2}} - r_{{\text{{cardioid}}}}^{{2}}\right)d\theta = {num(key)}$.", key),
            [(num(rev), r"This subtracts in the wrong order. The outer curve's $r^{2}$ comes first, so the area cannot be negative.", rev),
             (num(half), r"This integrates only from $0$ to $\dfrac{\pi}{3}$. The region is symmetric about the $x$-axis, so the integral must cover $-\dfrac{\pi}{3}$ to $\dfrac{\pi}{3}$.", half),
             (num(diffsq), r"This squares the difference $r_{1} - r_{2}$. The area uses the difference of the squares, $r_{1}^{2} - r_{2}^{2}$.", diffsq),
             (num(wide), r"This uses the limits $-\dfrac{\pi}{2}$ to $\dfrac{\pi}{2}$, the whole circle. Beyond $\dfrac{\pi}{3}$ the cardioid is the outer curve.", wide)])
    A1 = simplify(integrate(expand(g**2), (th, 0, s3))); A2 = simplify(integrate(expand(f**2), (th, s3, pi / 2)))
    key = simplify(A1 + A2)
    assert same(key, 5 * pi * b * b / 4)
    circle = simplify(Rational(1, 2) * integrate(f**2, (th, -pi / 2, pi / 2))); card = simplify(Rational(1, 2) * integrate(expand(g**2), (th, -pi, pi)))
    onlyg = simplify(2 * A1); onlyf = simplify(2 * A2)
    q = stem + " What is the area of the region that lies inside both curves?"
    return mk("difficult", "9.9", q, (num(key), rf"By symmetry the area is twice the upper half: $2\left[\dfrac{{1}}{{2}}\displaystyle\int_0^{{\pi/3}} r_{{\text{{cardioid}}}}^{{2}}\,d\theta + \dfrac{{1}}{{2}}\displaystyle\int_{{\pi/3}}^{{\pi/2}} r_{{\text{{circle}}}}^{{2}}\,d\theta\right] = {num(key)}$. The cardioid is closer to the pole for $0 < \theta < \dfrac{{\pi}}{{3}}$ and the circle for $\dfrac{{\pi}}{{3}} < \theta < \dfrac{{\pi}}{{2}}$.", key),
        [(num(circle), r"This is the area of the whole circle. Part of the circle lies outside the cardioid.", circle),
         (num(card), r"This is the area of the whole cardioid. Part of the cardioid lies outside the circle.", card),
         (num(onlyg), r"This uses the cardioid for the whole region from $-\dfrac{\pi}{3}$ to $\dfrac{\pi}{3}$ and leaves out the part bounded by the circle.", onlyg),
         (num(pi * b * b), r"This is the area inside the circle and outside the cardioid, a different region.", pi * b * b)])
t99_cc.max = 99

def t99_circles(r):
    a = r.randint(1, 9)
    key = simplify(integrate(a * a * sin(th)**2, (th, 0, pi / 4)))
    half = key / 2; wrongfn = simplify(integrate(a * a * cos(th)**2, (th, 0, pi / 4))); one = pi * a * a / 4
    q = rf"The polar curves $r = {cexpr(a, chr(92) + 'sin' + chr(92) + 'theta')}$ and $r = {cexpr(a, chr(92) + 'cos' + chr(92) + 'theta')}$ intersect at $\theta = \dfrac{{\pi}}{{4}}$ and at the pole. What is the area of the region that lies inside both curves?"
    return mk("difficult", "9.9", q, (num(key), rf"For $0 \le \theta \le \dfrac{{\pi}}{{4}}$ the sine curve is closer to the pole, and by symmetry the other half is the same, so the area is $2\cdot \dfrac{{1}}{{2}}\displaystyle\int_0^{{\pi/4}} {a * a}\sin^{{2}}\theta\,d\theta = {num(key)}$.", key),
        [(num(half), r"This takes only one of the two symmetric halves of the region.", half),
         (num(wrongfn), r"This uses $\cos\theta$ on $0 \le \theta \le \dfrac{\pi}{4}$. On this interval the sine curve is the one closer to the pole.", wrongfn),
         (num(one), r"This is the area of one whole circle. The region inside both circles is smaller.", one)])
t99_circles.max = 99

def t99_cardcirc(r):
    a = r.randint(1, 8); kind = r.choice(["out", "both"])
    f = a * (1 + cos(th)); g = a
    if kind == "out":
        key = simplify(Rational(1, 2) * integrate(expand(f**2 - g**2), (th, -pi / 2, pi / 2)))
        rev = -key; wide = simplify(Rational(1, 2) * integrate(expand(f**2 - g**2), (th, -pi, pi)))
        diffsq = simplify(Rational(1, 2) * integrate(expand((f - g)**2), (th, -pi / 2, pi / 2))); halfv = key / 2
        q = rf"The polar curves $r = {cexpr(a, '(1 + ' + chr(92) + 'cos' + chr(92) + 'theta)') if a != 1 else '1 + ' + chr(92) + 'cos' + chr(92) + 'theta'}$ and $r = {a}$ intersect at $\theta = \pm\dfrac{{\pi}}{{2}}$. What is the area of the region inside the cardioid and outside the circle?"
        return mk("difficult", "9.9", q, (num(key), rf"The cardioid is farther from the pole for $-\dfrac{{\pi}}{{2}} < \theta < \dfrac{{\pi}}{{2}}$, so the area is $\dfrac{{1}}{{2}}\displaystyle\int_{{-\pi/2}}^{{\pi/2}} \left({a * a}\left(1 + \cos\theta\right)^{{2}} - {a * a}\right)d\theta = {num(key)}$.", key),
            [(num(rev), r"This subtracts in the wrong order and gives a negative area.", rev),
             (num(wide), r"This uses the limits $-\pi$ to $\pi$, which covers the whole cardioid. For $|\theta| > \dfrac{\pi}{2}$ the circle is the outer curve.", wide),
             (num(diffsq), r"This squares the difference $r_{1} - r_{2}$. The area uses $r_{1}^{2} - r_{2}^{2}$.", diffsq),
             (num(halfv), r"This integrates only over half of the symmetric region.", halfv)])
    A1 = simplify(integrate(g**2, (th, 0, pi / 2))); A2 = simplify(integrate(expand(f**2), (th, pi / 2, pi)))
    key = simplify(A1 + A2)
    circle = pi * a * a; card = simplify(Rational(1, 2) * integrate(expand(f**2), (th, -pi, pi))); onlyc = simplify(2 * A1)
    q = rf"The polar curves $r = {cexpr(a, '(1 + ' + chr(92) + 'cos' + chr(92) + 'theta)') if a != 1 else '1 + ' + chr(92) + 'cos' + chr(92) + 'theta'}$ and $r = {a}$ intersect at $\theta = \pm\dfrac{{\pi}}{{2}}$. What is the area of the region inside both curves?"
    return mk("difficult", "9.9", q, (num(key), rf"By symmetry the area is twice the upper half: $2\left[\dfrac{{1}}{{2}}\displaystyle\int_0^{{\pi/2}} {a * a}\,d\theta + \dfrac{{1}}{{2}}\displaystyle\int_{{\pi/2}}^{{\pi}} {a * a}\left(1 + \cos\theta\right)^{{2}}d\theta\right] = {num(key)}$. The circle is closer to the pole for $0 < \theta < \dfrac{{\pi}}{{2}}$ and the cardioid for $\dfrac{{\pi}}{{2}} < \theta < \pi$.", key),
        [(num(circle), r"This is the area of the whole circle. Part of the circle lies outside the cardioid.", circle),
         (num(card), r"This is the area of the whole cardioid. Part of the cardioid lies outside the circle.", card),
         (num(onlyc), r"This uses the circle for the whole region and leaves out the part bounded by the cardioid.", onlyc)])
t99_cardcirc.max = 99

def t99_circ_out(r):
    a = r.randint(1, 8)
    f = 2 * a * sin(th); g = a; lo, hi = pi / 6, 5 * pi / 6
    key = simplify(Rational(1, 2) * integrate(expand(f**2 - g**2), (th, lo, hi)))
    rev = -key; wide = simplify(Rational(1, 2) * integrate(expand(f**2 - g**2), (th, 0, pi)))
    diffsq = simplify(Rational(1, 2) * integrate(expand((f - g)**2), (th, lo, hi))); halfv = key / 2
    q = rf"The polar curves $r = {cexpr(2 * a, chr(92) + 'sin' + chr(92) + 'theta')}$ and $r = {a}$ intersect at $\theta = \dfrac{{\pi}}{{6}}$ and $\theta = \dfrac{{5\pi}}{{6}}$. What is the area of the region inside the first curve and outside the second?"
    return mk("difficult", "9.9", q, (num(key), rf"For $\dfrac{{\pi}}{{6}} < \theta < \dfrac{{5\pi}}{{6}}$ the curve $r = {2 * a}\sin\theta$ is farther from the pole, so the area is $\dfrac{{1}}{{2}}\displaystyle\int_{{\pi/6}}^{{5\pi/6}} \left({4 * a * a}\sin^{{2}}\theta - {a * a}\right)d\theta = {num(key)}$.", key),
        [(num(rev), r"This subtracts in the wrong order and gives a negative area.", rev),
         (num(wide), r"This uses the limits $0$ to $\pi$, the whole circle. Outside the intersection angles the circle $r = " + str(2 * a) + r"\sin\theta$ is inside the other curve.", wide),
         (num(diffsq), r"This squares the difference $r_{1} - r_{2}$. The area uses $r_{1}^{2} - r_{2}^{2}$.", diffsq),
         (num(halfv), r"This takes only half of the symmetric region.", halfv)])
t99_circ_out.max = 99

def t99_setup(r):
    kind = r.choice(["cc", "cardcirc", "sin"])
    if kind == "cc":
        b = r.randint(1, 6)
        fo, go, lo, hi = rf"{cexpr(3 * b, chr(92) + 'cos' + chr(92) + 'theta')}", rf"{b if b != 1 else ''}\left(1 + \cos\theta\right)", r"-\frac{\pi}{3}", r"\frac{\pi}{3}"
        q = rf"The polar curves $r = {fo}$ and $r = {go}$ intersect at $\theta = \pm\dfrac{{\pi}}{{3}}$. Which integral gives the area of the region inside the first curve and outside the second?"
        lo2 = r"0"
    elif kind == "cardcirc":
        a = r.randint(1, 6)
        fo, go, lo, hi = rf"{a if a != 1 else ''}\left(1 + \cos\theta\right)", f"{a}", r"-\frac{\pi}{2}", r"\frac{\pi}{2}"
        q = rf"The polar curves $r = {fo}$ and $r = {a}$ intersect at $\theta = \pm\dfrac{{\pi}}{{2}}$. Which integral gives the area of the region inside the first curve and outside the second?"
        lo2 = r"0"
    else:
        a = r.randint(1, 6)
        fo, go, lo, hi = rf"{cexpr(2 * a, chr(92) + 'sin' + chr(92) + 'theta')}", f"{a}", r"\frac{\pi}{6}", r"\frac{5\pi}{6}"
        q = rf"The polar curves $r = {fo}$ and $r = {a}$ intersect at $\theta = \dfrac{{\pi}}{{6}}$ and $\theta = \dfrac{{5\pi}}{{6}}$. Which integral gives the area of the region inside the first curve and outside the second?"
        lo2 = r"0"
    sqs = lambda e_: f"{e_}^{{2}}" if e_.isdigit() else rf"\left({e_}\right)^{{2}}"
    key = rf"\frac{{1}}{{2}}\int_{{{lo}}}^{{{hi}}} \left[{sqs(fo)} - {sqs(go)}\right]d\theta"
    wr = [(rf"\frac{{1}}{{2}}\int_{{{lo}}}^{{{hi}}} \left[{sqs(go)} - {sqs(fo)}\right]d\theta", r"This subtracts in the wrong order. The curve that is farther from the pole on the interval comes first."),
          (rf"\frac{{1}}{{2}}\int_{{{lo}}}^{{{hi}}} \left({fo} - {go}\right)^{{2}}d\theta", r"This squares the difference of the radii. The area uses the difference of the squares."),
          (rf"\int_{{{lo}}}^{{{hi}}} \left[{sqs(fo)} - {sqs(go)}\right]d\theta", r"This leaves out the factor $\dfrac{1}{2}$."),
          (rf"\frac{{1}}{{2}}\int_{{{lo}}}^{{{hi}}} {sqs(fo)}\,d\theta - \frac{{1}}{{2}}\int_{{{lo2}}}^{{{hi}}} {sqs(go)}\,d\theta", r"This uses different limits for the two integrals. Both integrals use the same interval, where the curves bound the region.")]
    return mk("moderate", "9.9", q, (key, rf"On the interval from the first intersection to the second, the first curve is farther from the pole, so the area is $\dfrac{{1}}{{2}}\displaystyle\int \left(r_{{\text{{outer}}}}^{{2}} - r_{{\text{{inner}}}}^{{2}}\right)d\theta$ over that interval."), wr)
t99_setup.max = 99

def crossings_th(f, a, b, n=2000):
    g = lambdify(th, f, "mpmath")
    xs = [mpf(a) + (mpf(b) - mpf(a)) * i / n for i in range(n + 1)]
    out = []
    for i in range(n):
        u, w = g(xs[i]), g(xs[i + 1])
        if u * w < 0:
            out.append(findroot(g, (xs[i], xs[i + 1]), solver="bisect"))
    return out

def t99_calc(r):
    A = r.choice([3, 4, 5, 6]); B, C = r.choice([(2, 1), (3, 1), (3, 2)])
    f = A * cos(th); g = B + C * sin(th)
    rts = crossings_th(f - g, -1.5707963, 1.5707963)
    if len(rts) != 2: raise Skip("roots")
    t1, t2 = rts
    if (f - g).subs(th, (t1 + t2) / 2) <= 0: raise Skip("order")
    key = nint2((f**2 - g**2) / 2, t1, t2, var=th)
    diffsq = nint2((f - g)**2 / 2, t1, t2, var=th)
    nohalf = 2 * key
    wrongl = nint2((f**2 - g**2) / 2, 0, pi / 2, var=th)
    chs = dd(key, diffsq, nohalf, wrongl)
    q = rf"The polar curves $r = {A}\cos\theta$ and $r = {B} + {co(C)}\sin\theta$ intersect at two points with $-\dfrac{{\pi}}{{2}} < \theta < \dfrac{{\pi}}{{2}}$. To three decimal places, what is the area of the region inside the first curve and outside the second?"
    return mk("difficult", "9.9", q, (chs[0], rf"The curves intersect at $\theta = {d3(t1)}$ and $\theta = {d3(t2)}$, and between these the first curve is farther from the pole. The area is $\dfrac{{1}}{{2}}\displaystyle\int_{{{d3(t1)}}}^{{{d3(t2)}}} \left({A}^{{2}}\cos^{{2}}\theta - \left({B} + {co(C)}\sin\theta\right)^{{2}}\right)d\theta = {chs[0]}$."),
        [(chs[1], r"This squares the difference of the radii. The area uses the difference of the squares."), (chs[2], r"This leaves out the factor $\dfrac{1}{2}$."),
         (chs[3], r"This uses the limits $0$ and $\dfrac{\pi}{2}$ instead of the intersection angles.")], calc=True)
t99_calc.max = 99

# ---- more calculator items
CAL91B = [(t**2 - 2 * t, t**3 - 6 * t + 2 * sin(t), "t^{2} - 2t", "t^{3} - 6t + 2\\sin t"), (t + sin(t), t**2 - 3 * cos(t), "t + \\sin t", "t^{2} - 3\\cos t"),
          (3 * t - t**2, 4 * sin(t) - t, "3t - t^{2}", "4\\sin t - t"), (exp(t) - 2 * t, t * cos(t) - t, "e^{t} - 2t", "t\\cos t - t")]
def t91_calc2(r):
    X, Y, tx, ty = r.choice(CAL91B); hv = r.choice(["h", "v"])
    F = Y if hv == "h" else X; G = X if hv == "h" else Y
    rts = []
    g = lam(diff(F, t))
    xs = [mpf(0.01) + mpf(4) * i / 400 for i in range(401)]
    for i in range(400):
        a_, b_ = g(xs[i]), g(xs[i + 1])
        if a_ * b_ < 0:
            rts.append(findroot(g, (xs[i], xs[i + 1]), solver="bisect"))
    if len(rts) != 1: raise Skip("roots")
    key = rts[0]
    if abs(diff(G, t).subs(t, key)) < 0.05: raise Skip("cusp")
    ot = []
    g2 = lam(diff(G, t))
    for i in range(400):
        a_, b_ = g2(xs[i]), g2(xs[i + 1])
        if a_ * b_ < 0:
            ot.append(findroot(g2, (xs[i], xs[i + 1]), solver="bisect"))
    # y = 0 type confusion: root of F itself
    gf = lam(F)
    zr = []
    for i in range(400):
        a_, b_ = gf(xs[i]), gf(xs[i + 1])
        if a_ * b_ < 0:
            zr.append(findroot(gf, (xs[i], xs[i + 1]), solver="bisect"))
    gs = lam(diff(F, t, 2)); sr = []
    for i in range(400):
        a_, b_ = gs(xs[i]), gs(xs[i + 1])
        if a_ * b_ < 0:
            sr.append(findroot(gs, (xs[i], xs[i + 1]), solver="bisect"))
    cand = [key] + [v[0] for v in (ot, zr, sr) if v]
    if len(cand) < 4: raise Skip("not enough wrongs")
    chs = dd(*cand[:4])
    pr = "horizontal" if hv == "h" else "vertical"
    nm = "y" if hv == "h" else "x"; om = "x" if hv == "h" else "y"
    q = rf"A curve is defined by $x = {tx}$ and $y = {ty}$ for $0 < t < 4$. To three decimal places, at what value of $t$ does the curve have a {pr} tangent line?"
    return mk("moderate", "9.1", q, (chs[0], rf"A {pr} tangent needs $\dfrac{{d{nm}}}{{dt}} = 0$ with $\dfrac{{d{om}}}{{dt}} \ne 0$. Solving $\dfrac{{d{nm}}}{{dt}} = {Lt(diff(F, t))} = 0$ with a calculator gives $t = {chs[0]}$."),
        [(chs[1], f"This solves $\\dfrac{{d{om}}}{{dt}} = 0$, which gives a {'vertical' if hv == 'h' else 'horizontal'} tangent."), (chs[2], f"This solves ${nm} = 0$, where the curve crosses an axis."),
         (chs[3], f"This solves $\\dfrac{{d^{{2}}{nm}}}{{dt^{{2}}}} = 0$, where the ${nm}$-coordinate has an inflection, not a critical point.")], calc=True)
t91_calc2.max = 99

def t94_calc2(r):
    X, Y, tx, ty = r.choice(CAL94); t0 = r.choice([Rational(1, 2), 1, Rational(3, 2), 2, 3])
    ax, ay = N(diff(X, t, 2).subs(t, t0), 20), N(diff(Y, t, 2).subs(t, t0), 20)
    vx, vy = N(diff(X, t).subs(t, t0), 20), N(diff(Y, t).subs(t, t0), 20)
    key = sqrt(ax * ax + ay * ay)
    chs = dd(key, sqrt(vx * vx + vy * vy), ax * ax + ay * ay, abs(ax) + abs(ay))
    tt = Lt(t0)
    q = rf"The position of a particle at time $t$ is $\mathbf{{r}}(t) = \left\langle {tx}, {ty} \right\rangle$. To three decimal places, what is the magnitude of the acceleration vector at $t = {tt}$?"
    return mk("moderate", "9.4", q, (chs[0], rf"$\mathbf{{a}}(t) = \left\langle {Lt(simplify(diff(X, t, 2)))}, {Lt(simplify(diff(Y, t, 2)))} \right\rangle$. At $t = {tt}$, $\mathbf{{a}} = \langle {d3(ax)}, {d3(ay)} \rangle$, so its magnitude is $\sqrt{{\left({d3(ax)}\right)^{{2}} + \left({d3(ay)}\right)^{{2}}}} = {chs[0]}$."),
        [(chs[1], "This is the speed, the magnitude of the velocity vector. The question asks for the acceleration."),
         (chs[2], "This is the sum of the squares of the components of the acceleration, without the square root."),
         (chs[3], "This adds the absolute values of the components of the acceleration instead of finding the magnitude.")], calc=True)
t94_calc2.max = 99

CAL97B = [(3 + 2 * sin(th), "3 + 2\\sin\\theta"), (2 + 3 * cos(th), "2 + 3\\cos\\theta"), (4 + th * cos(th), "4 + \\theta\\cos\\theta"), (2 * th + 1 + sin(th), "2\\theta + 1 + \\sin\\theta")]
def t97_calc2(r):
    f, tx = r.choice(CAL97B); hv = r.choice(["h", "v"])
    fp = diff(f, th)
    dy = fp * sin(th) + f * cos(th); dx = fp * cos(th) - f * sin(th)
    F, G = (dy, dx) if hv == "h" else (dx, dy)
    def roots(e_, lo=0.01, hi=3.13):
        g = lam(e_, th); xs = [mpf(lo) + mpf(hi - lo) * i / 600 for i in range(601)]; out = []
        for i in range(600):
            if g(xs[i]) * g(xs[i + 1]) < 0:
                out.append(findroot(g, (xs[i], xs[i + 1]), solver="bisect"))
        return out
    rk = roots(F)
    if len(rk) != 1: raise Skip("roots")
    sgn = fp * sin(th) - f * cos(th) if hv == "h" else fp * cos(th) + f * sin(th)
    cand = [rk[0]]
    for e_ in (G, sgn, fp):
        rr = roots(e_)
        if rr: cand.append(rr[0])
    if len(cand) < 4: raise Skip("wrongs")
    chs = dd(*cand[:4])
    pr = "horizontal" if hv == "h" else "vertical"
    nm = "y" if hv == "h" else "x"; om = "x" if hv == "h" else "y"
    sg = "r'\\sin\\theta - r\\cos\\theta" if hv == "h" else "r'\\cos\\theta + r\\sin\\theta"
    q = rf"For the polar curve $r = {tx}$ with $0 < \theta < \pi$, to three decimal places, at what value of $\theta$ does the curve have a {pr} tangent line?"
    return mk("difficult", "9.7", q, (chs[0], rf"A {pr} tangent needs $\dfrac{{d{nm}}}{{d\theta}} = 0$, where $\dfrac{{dy}}{{d\theta}} = r'\sin\theta + r\cos\theta$ and $\dfrac{{dx}}{{d\theta}} = r'\cos\theta - r\sin\theta$. Solving with a calculator gives $\theta = {chs[0]}$."),
        [(chs[1], f"This solves $\\dfrac{{d{om}}}{{d\\theta}} = 0$, which gives a {'vertical' if hv == 'h' else 'horizontal'} tangent."),
         (chs[2], f"This solves ${sg} = 0$, which has a sign error in the product rule."),
         (chs[3], "This solves $\\dfrac{dr}{d\\theta} = 0$, where the distance from the pole is greatest or least. The tangent line there is not horizontal or vertical in general.")], calc=True)
t97_calc2.max = 99

def t99_calc2(r):
    a, b, c = r.choice([(2, 3, 3), (1, 4, 3), (2, 4, 3), (3, 4, 4), (1, 3, 2)])
    f = a + b * sin(th); g = c
    s0 = Rational(c - a, b)
    if not (0 < s0 < 1): raise Skip("range")
    t1 = asin(s0); t2 = pi - t1
    key = nint2((f**2 - g**2) / 2, t1, t2, var=th)
    nohalf = 2 * key; wide = nint2((f**2 - g**2) / 2, 0, pi, var=th); diffsq = nint2((f - g)**2 / 2, t1, t2, var=th)
    chs = dd(key, nohalf, wide, diffsq)
    q = rf"The polar curves $r = {a} + {b}\sin\theta$ and $r = {c}$ intersect at $\theta = \arcsin\dfrac{{{c - a}}}{{{b}}}$ and $\theta = \pi - \arcsin\dfrac{{{c - a}}}{{{b}}}$ in $0 \le \theta \le \pi$. To three decimal places, what is the area of the region in the upper half-plane that is inside the first curve and outside the second?"
    return mk("difficult", "9.9", q, (chs[0], rf"Between the intersection angles ${d3(t1)}$ and ${d3(t2)}$ the first curve is farther from the pole, so the area is $\dfrac{{1}}{{2}}\displaystyle\int_{{{d3(t1)}}}^{{{d3(t2)}}} \left(\left({a} + {b}\sin\theta\right)^{{2}} - {c}^{{2}}\right)d\theta = {chs[0]}$."),
        [(chs[1], "This leaves out the factor $\\dfrac{1}{2}$."), (chs[2], "This uses the limits $0$ and $\\pi$ instead of the intersection angles. Outside the intersection angles the circle is farther from the pole."),
         (chs[3], "This squares the difference of the radii. The area uses the difference of the squares.")], calc=True)
t99_calc2.max = 99

# ================================================================== registry
TEMPLATES = {
    "9.1": [t91_slope, t91_trig, t91_tangent, t91_hv, t91_elim, t91_ln, t91_given, t91_concept, t91_expr, t91_calc, t91_calc2],
    "9.2": [t92_value, t92_expr, t92_trig, t92_concavity, t92_sign, t92_calc, t92_formula],
    "9.3": [t93_setup_poly, t93_setup_trig, t93_exact_a, t93_exact_b, t93_circle, t93_calc1, t93_calc2, t93_meaning, t93_spiral],
    "9.4": [t94_vel_poly, t94_vel_mixed, t94_speed, t94_acc, t94_accmag, t94_limit, t94_direction, t94_parallel, t94_rest, t94_calc, t94_prod, t94_param, t94_calc2],
    "9.5": [t95_def, t95_trig, t95_exp, t95_position, t95_posformula, t95_acc2, t95_avg, t95_meaning, t95_calc],
    "9.6": [t96_speed_v, t96_calc_dist, t96_calc_speed, t96_calc_origin, t96_avgvel, t96_decr, t96_dsdt, t96_proj, t96_circ_speed, t96_curve, t96_which, t96_left, t96_xmax, t96_pathslope, t96_calc_maxspeed, t96_calc_time, t96_calc_avgspeed],
    "9.7": [t97_torect, t97_topolar, t97_eq, t97_rect2polar, t97_samepoint, t97_dydx, t97_dydtheta, t97_horiz, t97_pole, t97_calc, t97_circle, t97_behav, t97_rmax, t97_calc2],
    "9.8": [t98_setup, t98_sector, t98_circle, t98_quadrant, t98_rose, t98_rose_all, t98_exp, t98_pow, t98_calc, t98_calc2, t98_inner, t98_limits],
    "9.9": [t99_cc, t99_circles, t99_cardcirc, t99_circ_out, t99_setup, t99_calc, t99_calc2],
}
