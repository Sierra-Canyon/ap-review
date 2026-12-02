"""Unit 6 BC topics: 6.11 integration by parts, 6.12 linear partial fractions, 6.13 improper integrals.
Every key and wrong choice is computed; every item carries a difficulty."""
import core
from core import *
from sympy import atan, Integral, Float, oo as INF, Rational as Q
import mpmath

def it(diff, *a, **k):
    d = item(*a, **k)
    d["difficulty"] = diff
    d["question"] = D(d["question"]); d["why"] = [D(w) for w in d["why"]]
    return d

def sumterms(ts):
    """A sum of coefficient times term strings, with signs handled: [(1/2, r'x^2'), (-3, r'\\ln x')]."""
    out = ""
    for c, s in ts:
        c = Q(c)
        if c == 0:
            continue
        a = abs(c)
        term = L(a) if s == "" else ("" if a == 1 else L(a)) + s
        if out == "":
            out = ("-" if c < 0 else "") + term
        else:
            out += (" - " if c < 0 else " + ") + term
    return out or "0"

def pick3(r, key, cands):
    """Three distinct wrong (choice, why) pairs from the candidates, none equal to the key."""
    seen = {re.sub(r"\s+", "", key)}
    out = []
    for c in cands:
        k = re.sub(r"\s+", "", c[0])
        if k not in seen:
            seen.add(k); out.append(c)
    if len(out) < 3:
        raise Skip("few wrongs")
    return r.sample(out, 3)

def lin(mm, n):
    """The linear expression mm x + n as LaTeX."""
    mm, n = Q(mm), Q(n)
    s = ("" if mm == 1 else "-" if mm == -1 else L(mm)) + "x"
    return s + (" " + pm(n) if n != 0 else "")

def fsum(pairs, d="frac"):
    """Signed sum of coefficient over linear factor: [(A, 'x - 2'), (B, '2x + 1')]."""
    out = ""
    for c, f in pairs:
        c = Q(c)
        if c == 0: continue
        a = abs(c)
        body = rf"\{d}{{{a.p}}}{{{f}}}" if a.q == 1 else rf"\{d}{{{a.p}}}{{{a.q}({f})}}"
        out += (("-" if c < 0 else "") + body) if out == "" else (" - " if c < 0 else " + ") + body
    return out

def lnq(v):
    v = Q(v)
    return rf"\ln {v.p}" if v.q == 1 else rf"\ln\left(\frac{{{v.p}}}{{{v.q}}}\right)"

def dec(v):
    return f"{float(v):.3f}"

def nint(f, a, b):
    return Integral(f, (x, a, b)).evalf(30)

# ---------------------------------------------------------------- 6.11 integration by parts
def t611_xexp(r):
    k = r.choice([-4, -3, -2, -1, 2, 3, 4, 5]); c = r.choice([1, 1, 2, 3])
    e = rf"e^{{{k}x}}" if k != 1 else "e^{x}"
    if k == -1: e = "e^{-x}"
    def F(A, B):
        return sumterms([(c * A, rf"x{e}"), (c * B, e)]) + " + C"
    key = F(Q(1, k), -Q(1, k * k))
    stem = rf"What is $\displaystyle\int {'' if c == 1 else c}x{e}\,dx$?"
    cands = [(F(1, -Q(1, k)), rf"This takes $v = {e}$ and leaves out the factor $\dfrac{{1}}{{{k}}}$ in $v$ when integrating $dv = {e}\,dx$."),
             (F(Q(1, k), Q(1, k * k)), r"This adds $\int v\,du$ instead of subtracting it. By parts is $uv - \int v\,du$."),
             (F(Q(1, k), 0), r"This stops after $uv$ and never subtracts the integral $\int v\,du$."),
             (F(Q(1, k), -Q(1, k)), rf"The last integral is $\int \dfrac{{1}}{{{k}}}{e}\,dx = \dfrac{{1}}{{{k * k}}}{e}$. This divides by ${k}$ only once.")]
    w = pick3(r, key, cands)
    return it("moderate", "6.11", stem, (key, rf"Let $u = x$ and $dv = {e}\,dx$, so $du = dx$ and $v = \dfrac{{1}}{{{k}}}{e}$. Then $uv - \int v\,du = \dfrac{{x}}{{{k}}}{e} - \dfrac{{1}}{{{k}}}\int {e}\,dx = {key}$."), w)
t611_xexp.max = 3

def trig_parts(fn, k):
    G = integrate(fn(k * x), x)
    return G
def t611_xtrig(r):
    fn = r.choice([sin, cos]); k = r.choice([2, 3, 4, 5]); c = r.choice([1, 1, 2, 3])
    G = integrate(fn(k * x), x); IG = integrate(G, x)
    f = lambda e: L(expand(c * e)) + " + C"
    key = f(x * G - IG)
    stem = rf"What is $\displaystyle\int {'' if c == 1 else c}x\{fn.__name__}\left({L(k)}x\right)dx$?"
    fnm = fn.__name__; other = "cos" if fn == sin else "sin"; kk = L(k)
    cands = [(f(x * G + IG), r"This adds $\int v\,du$ instead of subtracting it."),
             (f(x * k * G - k * IG), rf"This takes $v$ without the factor $\dfrac{{1}}{{{kk}}}$ that integrating $\{fnm}\left({kk}x\right)$ produces, so every term is off by that factor."),
             (f(x * G - k * IG), rf"The first term is right, but the remaining integral $\int v\,du$ is missing the factor $\dfrac{{1}}{{{kk}}}$ from integrating $\{other}\left({kk}x\right)$."),
             (f(x * G), r"This stops after $uv$ and never subtracts the integral $\int v\,du$.")]
    w = pick3(r, key, cands)
    return it("moderate", "6.11", stem, (key, rf"Let $u = x$ and $dv = \{fn.__name__}\left({L(k)}x\right)dx$, so $du = dx$ and $v = {L(G)}$. Then $uv - \int v\,du$ gives ${key}$."), w)
t611_xtrig.max = 3

def t611_xlnx(r):
    n = r.choice([1, 2, 3, 4, 5]); c = r.choice([1, 1, 2])
    F = lambda A, B: sumterms([(c * A, rf"x^{{{n + 1}}}\ln x"), (c * B, rf"x^{{{n + 1}}}")]) + " + C"
    key = F(Q(1, n + 1), -Q(1, (n + 1) ** 2))
    stem = rf"What is $\displaystyle\int {'' if c == 1 else c}x^{{{n}}}\ln x\,dx$?"
    cands = [(F(Q(1, n + 1), -Q(1, n + 1)), rf"The remaining integral is $\dfrac{{1}}{{{n + 1}}}\int x^{{{n}}}\,dx = \dfrac{{x^{{{n + 1}}}}}{{{(n + 1) ** 2}}}$. This divides by ${n + 1}$ only once."),
             (F(Q(1, n + 1), Q(1, (n + 1) ** 2)), r"This adds $\int v\,du$ instead of subtracting it."),
             (F(Q(1, n + 1), 0), r"This stops after $uv$ and never subtracts the integral $\int v\,du$."),
             (F(1, -Q(1, n + 1)), rf"This takes $v = x^{{{n + 1}}}$ and leaves out the factor $\dfrac{{1}}{{{n + 1}}}$ from integrating $x^{{{n}}}$.")]
    w = pick3(r, key, cands)
    return it("moderate", "6.11", stem, (key, rf"Let $u = \ln x$ and $dv = x^{{{n}}}\,dx$, so $du = \dfrac{{1}}{{x}}dx$ and $v = \dfrac{{x^{{{n + 1}}}}}{{{n + 1}}}$. Then $uv - \int v\,du = \dfrac{{x^{{{n + 1}}}\ln x}}{{{n + 1}}} - \dfrac{{1}}{{{n + 1}}}\int x^{{{n}}}\,dx = {key}$."), w)
t611_xlnx.max = 3

def t611_def_ln(r):
    n = r.choice([1, 2, 3, 4]); bb = r.choice([2, 3, E, E])
    Fk = lambda A, B, xx: A * xx ** (n + 1) * log(xx) + B * xx ** (n + 1)
    def val(A, B, lo=1, hi=bb):
        return simplify(Fk(A, B, hi) - Fk(A, B, lo))
    A0, B0 = Q(1, n + 1), -Q(1, (n + 1) ** 2)
    keyv = val(A0, B0)
    ex = lambda v: L(expand(v)).replace(r"\log", r"\ln")
    stem = rf"What is $\displaystyle\int_1^{{{L(bb)}}} x^{{{n}}}\ln x\,dx$?"
    cands = [(ex(val(A0, -Q(1, n + 1))), rf"The antiderivative's second term should be $-\dfrac{{x^{{{n + 1}}}}}{{{(n + 1) ** 2}}}$. This uses $-\dfrac{{x^{{{n + 1}}}}}{{{n + 1}}}$, dividing by ${n + 1}$ only once."),
             (ex(val(A0, -B0)), r"This adds $\int v\,du$ instead of subtracting it, then evaluates at the limits."),
             (ex(Fk(A0, B0, bb)), r"This evaluates the antiderivative at the upper limit only and never subtracts its value at $x = 1$."),
             (ex(val(A0, 0)), r"This stops after $uv$ and never subtracts the integral $\int v\,du$.")]
    key = ex(keyv)
    w = pick3(r, key, cands)
    return it("difficult", "6.11", stem, (key, rf"With $u = \ln x$ and $dv = x^{{{n}}}\,dx$, an antiderivative is $\dfrac{{x^{{{n + 1}}}\ln x}}{{{n + 1}}} - \dfrac{{x^{{{n + 1}}}}}{{{(n + 1) ** 2}}}$. Evaluating from $1$ to ${L(bb)}$ gives ${key}$."), w)
t611_def_ln.max = 3

def t611_setup(r):
    k = r.choice([-3, -2, 2, 3, 4, 5, -1])
    e = rf"e^{{{k}x}}" if k != -1 else "e^{-x}"
    F = lambda A, B: sumterms([(A, rf"x^{{2}}{e}")]) + (" " if B == 0 else (" + " if B > 0 else " - ")) + (r"" if B == 0 else (("" if abs(B) == 1 else L(abs(B))) + rf"\int x{e}\,dx"))
    key = F(Q(1, k), -Q(2, k))
    cands = [(F(Q(1, k), -2), rf"This takes $v = {e}$ and leaves out the factor $\dfrac{{1}}{{{k}}}$ from $v = \dfrac{{1}}{{{k}}}{e}$ in the first term and in $\int v\,du$... the first term should be $\dfrac{{1}}{{{k}}}x^{{2}}{e}$ and the integral should carry $\dfrac{{2}}{{{k}}}$."),
             (F(Q(1, k), Q(2, k)), r"This adds $\int v\,du$ instead of subtracting it."),
             (F(Q(1, k), -Q(1, k)), r"Here $du = 2x\,dx$ was used as $du = x\,dx$, so the factor $2$ is missing."),
             (F(1, -2), rf"This uses $v = {e}$, leaving out the factor $\dfrac{{1}}{{{k}}}$ that integrating ${e}$ produces.")]
    # a cleaner explanation for the first candidate
    cands[0] = (cands[3][0], cands[3][1]); cands = cands[:3]
    cands.append((F(Q(1, k), -Q(1, k * k) * 2), rf"The integral of ${e}$ is $\dfrac{{1}}{{{k}}}{e}$, so $v\,du$ carries $\dfrac{{2}}{{{k}}}x{e}$. This divides by ${k}$ a second time."))
    w = pick3(r, key, cands)
    stem = rf"Using integration by parts with $u = x^{{2}}$ and $dv = {e}\,dx$, which expression is equal to $\displaystyle\int x^{{2}}{e}\,dx$?"
    return it("moderate", "6.11", stem, (key, rf"With $u = x^{{2}}$ and $dv = {e}\,dx$, $du = 2x\,dx$ and $v = \dfrac{{1}}{{{k}}}{e}$. Then $uv - \int v\,du = \dfrac{{1}}{{{k}}}x^{{2}}{e} - \dfrac{{2}}{{{k}}}\int x{e}\,dx$."), w)
t611_setup.max = 2

def t611_atan(r):
    k = r.choice([2, 3, 4, 5]); c = r.choice([1, 1, 2])
    a = lambda s: s
    F = lambda A, B: sumterms([(c * A, rf"x\arctan({k}x)"), (c * B, rf"\ln\left(1 + {k * k}x^{{2}}\right)")]) + " + C"
    key = F(1, -Q(1, 2 * k))
    stem = rf"What is $\displaystyle\int {'' if c == 1 else c}\arctan({k}x)\,dx$?"
    cands = [(F(1, -Q(1, 2)), rf"The remaining integral is $\int \dfrac{{{k}x}}{{1 + {k * k}x^{{2}}}}dx = \dfrac{{1}}{{{2 * k}}}\ln\left(1 + {k * k}x^{{2}}\right)$. This uses $\dfrac{{1}}{{2}}$ and loses the factor $\dfrac{{1}}{{{k}}}$."),
             (F(1, -Q(1, 2 * k * k)), rf"Here $du$ was taken as $\dfrac{{dx}}{{1 + {k * k}x^{{2}}}}$ without the chain rule factor ${k}$, so the second term is off by a factor of ${k}$."),
             (F(1, Q(1, 2 * k)), r"This adds $\int v\,du$ instead of subtracting it."),
             (F(0, 0) if False else F(1, -Q(k, 2)), rf"The second term should divide by ${2 * k}$. This multiplies by $\dfrac{{{k}}}{{2}}$ instead.")]
    w = pick3(r, key, cands)
    return it("difficult", "6.11", stem, (key, rf"Let $u = \arctan({k}x)$ and $dv = dx$, so $du = \dfrac{{{k}}}{{1 + {k * k}x^{{2}}}}dx$ and $v = x$. Then $uv - \int v\,du = x\arctan({k}x) - \int \dfrac{{{k}x}}{{1 + {k * k}x^{{2}}}}dx$, and the last integral is $\dfrac{{1}}{{{2 * k}}}\ln\left(1 + {k * k}x^{{2}}\right)$."), w)
t611_atan.max = 2

PARTS = [  # (integrand, why it is by parts), then substitution look-alikes
    ("x e^{{{k}x}}", ""), ("x\\sin({k}x)", ""), ("x^{{{n}}}\\ln x", ""), ("x\\cos({k}x)", ""),
]
def t611_which(r):
    k = r.choice([2, 3, 4, 5]); n = r.choice([2, 3, 4])
    keyp = r.choice([rf"x e^{{{k}x}}", rf"x\sin({k}x)", rf"x^{{{n}}}\ln x", rf"x\cos({k}x)", rf"(x + {k})e^{{x}}"])
    subs = [(rf"x e^{{x^{{2}}}}", r"Let $u = x^{2}$, so $du = 2x\,dx$. The factor $x$ is the derivative of the exponent, so substitution works."),
            (rf"x\left(x^{{2}} + {k}\right)^{{{n}}}", rf"Let $u = x^{{2}} + {k}$, so $du = 2x\,dx$. The factor $x$ supplies $du$, so substitution works."),
            (rf"\dfrac{{\ln x}}{{x}}", r"Let $u = \ln x$, so $du = \dfrac{1}{x}dx$. The factor $\dfrac{1}{x}$ supplies $du$, so substitution works."),
            (rf"\sin x\cos x", r"Let $u = \sin x$, so $du = \cos x\,dx$. The factor $\cos x$ supplies $du$, so substitution works."),
            (rf"\dfrac{{x}}{{x^{{2}} + {k}}}", rf"Let $u = x^{{2}} + {k}$, so $du = 2x\,dx$. The numerator is a constant multiple of $du$, so substitution works."),
            (rf"e^{{{k}x}}\cos\left(e^{{{k}x}}\right)", rf"Let $u = e^{{{k}x}}$, so $du = {k}e^{{{k}x}}dx$. Substitution works.")]
    w = r.sample(subs, 3)
    stem = r"Which of the following integrals is best evaluated using integration by parts?"
    return it("easy", "6.11", stem, (rf"\int {keyp}\,dx", r"The integrand is a product of a function that gets simpler when differentiated and a function that is easy to integrate. No substitution removes one factor, so integration by parts is the method."),
              [(rf"\int {s}\,dx", why) for s, why in w])
t611_which.max = 3

def t611_calc(r):
    fn = r.choice([sin, cos]); k = r.choice([2, 3, 4]); b = r.choice([1, 2, 3, Q(3, 2)])
    G = integrate(fn(k * x), x); IG = integrate(G, x)
    def val(F, lo=0, hi=b):
        return float(F.subs(x, hi) - F.subs(x, lo))
    keyF = x * G - IG
    keyv = val(keyF)
    cands = [(dec(val(x * G + IG)), r"This adds $\int v\,du$ instead of subtracting it."),
             (dec(val(x * k * G - k * IG)), rf"This takes $v$ without the factor $\dfrac{{1}}{{{k}}}$ from integrating the trigonometric factor."),
             (dec(val(x * G - k * IG)), rf"The second term is missing a factor of $\dfrac{{1}}{{{k}}}$ from the second integration."),
             (dec(float(keyF.subs(x, b))), r"This evaluates the antiderivative at the upper limit only and does not subtract its value at $x = 0$.")]
    key = dec(keyv)
    w = pick3(r, key, cands)
    stem = rf"What is the value of $\displaystyle\int_0^{{{L(b)}}} x\{fn.__name__}({k}x)\,dx$?"
    return it("moderate", "6.11", stem, (key, rf"With $u = x$ and $dv = \{fn.__name__}({k}x)\,dx$, the antiderivative is ${L(keyF)}$. Evaluating from $0$ to ${L(b)}$ gives ${key}$."), w, calc=True)
t611_calc.max = 3

# ---------------------------------------------------------------- 6.12 partial fractions
def roots_pair(r):
    a = r.randint(-5, 5); bq = r.randint(-5, 5)
    if a == bq: raise Skip("same")
    return a, bq

def numer(p, q):
    return (L(p) if p != 1 else "") + "x" + (" " + pm(q) if q != 0 else "") if p != 0 else L(q)

def t612_int(r):
    a, bq = roots_pair(r); p = r.choice([0, 0, 1, 2, 3]); q = r.choice([1, 2, 3, 4, -1, -2, -3, 5])
    if p == 0 and q == 1: q = r.choice([2, 3, 5, 6])
    N = lambda z: p * z + q
    A = Q(N(a), a - bq); B = Q(N(bq), bq - a)
    fa, fb = lin(1, -a), lin(1, -bq)
    Fm = lambda A_, B_: sumterms([(A_, rf"\ln|{fa}|"), (B_, rf"\ln|{fb}|")]) + " + C"
    key = Fm(A, B)
    stem = rf"What is $\displaystyle\int \dfrac{{{numer(p, q)}}}{{({fa})({fb})}}\,dx$?"
    cands = [(Fm(B, A), rf"The coefficient of $\dfrac{{1}}{{{fa}}}$ is ${L(A)}$, found at $x = {a}$. This puts the coefficients on the wrong logarithms."),
             (Fm(-A, -B), rf"Each coefficient has the wrong sign. The cover-up value at $x = {a}$ divides by ${a} - ({bq}) = {a - bq}$, not by its negative."),
             (Fm(N(a), N(bq)), r"This uses the numerator values $" + L(N(a)) + r"$ and $" + L(N(bq)) + r"$ as the coefficients and skips the division by the other factor."),
             (Fm(A, -B), "The second coefficient has the wrong sign.")]
    w = pick3(r, key, cands)
    return it("moderate", "6.12", stem, (key, rf"Write $\dfrac{{{numer(p, q)}}}{{({fa})({fb})}} = \dfrac{{A}}{{{fa}}} + \dfrac{{B}}{{{fb}}}$. At $x = {a}$, $A = \dfrac{{{N(a)}}}{{{a - bq}}} = {L(A)}$, and at $x = {bq}$, $B = \dfrac{{{N(bq)}}}{{{bq - a}}} = {L(B)}$. Integrating each term gives ${key}$."), w)
t612_int.max = 4

def t612_decomp(r):
    a, bq = roots_pair(r); p = r.choice([1, 2, 3, 4]); q = r.choice([1, 2, 3, -1, -2, -3, 5, 6])
    N = lambda z: p * z + q
    A = Q(N(a), a - bq); B = Q(N(bq), bq - a)
    fa, fb = lin(1, -a), lin(1, -bq)
    fa2, fb2 = lin(1, a), lin(1, bq)
    if A == 0 or B == 0: raise Skip("zero")
    Dc = lambda A_, B_, f1=fa, f2=fb: fsum([(A_, f1), (B_, f2)])
    key = Dc(A, B)
    cands = [(Dc(B, A), rf"The numerators are on the wrong denominators. The constant over ${fa}$ comes from evaluating the rest of the fraction at $x = {a}$."),
             (Dc(-A, -B), r"Both numerators have the wrong sign, which comes from dividing by the difference of the roots in the wrong order."),
             (Dc(A, B, fa2, fb2), rf"The factors are $({fa})$ and $({fb})$. This writes $({fa2})$ and $({fb2})$, which changes the signs of the roots."),
             (Dc(N(a), N(bq)), r"These numerators are the values of the numerator polynomial alone, without dividing by the other factor.")]
    w = pick3(r, key, cands)
    stem = rf"Which of the following is the partial fraction decomposition of $\dfrac{{{numer(p, q)}}}{{({fa})({fb})}}$?"
    return it("moderate", "6.12", stem, (key, rf"Set $\dfrac{{{numer(p, q)}}}{{({fa})({fb})}} = \dfrac{{A}}{{{fa}}} + \dfrac{{B}}{{{fb}}}$. Covering up a factor, $A = \dfrac{{{N(a)}}}{{{a - bq}}}$ and $B = \dfrac{{{N(bq)}}}{{{bq - a}}}$."), w)
t612_decomp.max = 4

def t612_findA(r):
    a, bq = roots_pair(r); p = r.choice([1, 2, 3, 4, 5]); q = r.choice([1, 2, 3, -1, -2, -3, 5, 6, 7])
    N = lambda z: p * z + q
    A = Q(N(a), a - bq); B = Q(N(bq), bq - a)
    fa, fb = lin(1, -a), lin(1, -bq)
    if A == B or A == -B or A == 0: raise Skip("collision")
    which = r.choice(["A", "B"])
    key_v = A if which == "A" else B; oth = B if which == "A" else A
    root, other = (a, bq) if which == "A" else (bq, a)
    cands = [(L(oth), "This is the other constant. Check which factor each constant belongs to."),
             (L(-key_v), rf"This reverses the sign. At $x = {root}$ the denominator difference is ${root} - ({other}) = {root - other}$, not ${other - root}$."),
             (L(N(root)), rf"This is the numerator value at $x = {root}$ and skips the division by the other factor, ${root - other}$."),
             (L(Q(N(other), root - other)), rf"This evaluates the numerator at $x = {other}$, the other root, instead of at $x = {root}$.")]
    key = L(key_v)
    w = pick3(r, key, cands)
    stem = rf"The rational function $\dfrac{{{numer(p, q)}}}{{({fa})({fb})}}$ can be written as $\dfrac{{A}}{{{fa}}} + \dfrac{{B}}{{{fb}}}$. What is the value of ${which}$?"
    return it("easy", "6.12", stem, (key, rf"Multiply by the factor whose constant is wanted and let $x = {root}$. Then ${which} = \dfrac{{{N(root)}}}{{{root - other}}} = {key}$."), w)
t612_findA.max = 4

def t612_def(r, calc=False):
    a, bq = roots_pair(r); p = r.choice([0, 1, 2, 3]); q = r.choice([1, 2, 3, 4, -1, -2, 5])
    if p == 0 and q == 1: q = 4
    N = lambda z: p * z + q
    A = Q(N(a), a - bq); B = Q(N(bq), bq - a)
    lo = max(a, bq) + r.choice([1, 2]); hi = lo + r.choice([1, 2, 3, 5, 6])
    fa, fb = lin(1, -a), lin(1, -bq)
    ra, rb = Q(hi - a, lo - a), Q(hi - bq, lo - bq)
    if A == 0 or B == 0 or ra == 1 or rb == 1: raise Skip("trivial")
    if calc:
        val = lambda A_, B_, up=True: float(A_ * mpmath.log(ra) + B_ * mpmath.log(rb))
        key = dec(val(A, B))
        cands = [(dec(val(B, A)), r"This puts the coefficients on the wrong logarithms."),
                 (dec(val(-A, -B)), r"Both coefficients have the wrong sign."),
                 (dec(float(A * mpmath.log(hi - a) + B * mpmath.log(hi - bq))), rf"This evaluates the antiderivative at the upper limit ${hi}$ only and never subtracts its value at ${lo}$."),
                 (dec(float(A * mpmath.log(ra) - B * mpmath.log(rb))), "This subtracts the second logarithm instead of adding it.")]
    else:
        ex = lambda A_, B_: sumterms([(A_, lnq(ra)), (B_, lnq(rb))])
        key = ex(A, B)
        cands = [(ex(B, A), r"This puts the coefficients on the wrong logarithms."),
                 (ex(-A, -B), r"Both coefficients have the wrong sign."),
                 (sumterms([(A, rf"\ln {hi - a}"), (B, rf"\ln {hi - bq}")]), rf"This evaluates the antiderivative at the upper limit ${hi}$ only and never subtracts its value at ${lo}$."),
                 (ex(A, -B), "This subtracts the second logarithm instead of adding it.")]
    w = pick3(r, key, cands)
    stem = rf"What is the value of $\displaystyle\int_{{{lo}}}^{{{hi}}} \dfrac{{{numer(p, q)}}}{{({fa})({fb})}}\,dx$?"
    return it("difficult" if not calc else "moderate", "6.12", stem,
              (key, rf"Write the integrand as ${fsum([(A, fa), (B, fb)], "dfrac")}$. An antiderivative is ${sumterms([(A, rf'\ln|{fa}|'), (B, rf'\ln|{fb}|')])}$. Evaluating from ${lo}$ to ${hi}$ gives ${key}$."), w, calc=calc)
t612_def.max = 3
def t612_defcalc(r):
    return t612_def(r, True)
t612_defcalc.max = 3

def t612_sq(r):
    c = r.randint(2, 6); p = r.choice([1, 2, 3, 4]); q = r.choice([1, 2, 3, 4, 5, -1, -2, -3])
    N = lambda z: p * z + q
    A = Q(N(c), 2 * c); B = Q(N(-c), -2 * c)
    fa, fb = lin(1, -c), lin(1, c)
    Fm = lambda A_, B_: sumterms([(A_, rf"\ln|{fa}|"), (B_, rf"\ln|{fb}|")]) + " + C"
    key = Fm(A, B)
    cands = [(Fm(B, A), "This puts the coefficients on the wrong logarithms."),
             (Fm(Q(N(c), c), Q(N(-c), -c)), rf"The difference of the roots is ${c} - ({-c}) = {2 * c}$. This divides by ${c}$."),
             (sumterms([(Q(p, 2), rf"\ln\left|x^{{2}} - {c * c}\right|")]) + " + C", r"This treats the whole numerator as the derivative of the denominator, which only works when the constant term is zero (and ignores the constant part of the numerator)."),
             (Fm(-A, -B), "Both coefficients have the wrong sign.")]
    w = pick3(r, key, cands)
    stem = rf"What is $\displaystyle\int \dfrac{{{numer(p, q)}}}{{x^{{2}} - {c * c}}}\,dx$?"
    return it("difficult", "6.12", stem, (key, rf"Factor $x^{{2}} - {c * c} = ({fa})({fb})$ and write the integrand as $\dfrac{{A}}{{{fa}}} + \dfrac{{B}}{{{fb}}}$ with $A = \dfrac{{{N(c)}}}{{{2 * c}}}$ and $B = \dfrac{{{N(-c)}}}{{{-2 * c}}}$. Integrating gives ${key}$."), w)
t612_sq.max = 3

def t612_nonmonic(r):
    a = r.choice([-3, -2, -1, 1, 2, 3]); mm = r.choice([2, 3, 4]); n = r.choice([-5, -3, -1, 1, 2, 3, 5]); c = r.choice([1, 2, 3, 5, 6])
    if mm * a + n == 0: raise Skip("repeat")
    fa, fb = lin(1, -a), lin(mm, n)
    A = Q(c, mm * a + n)
    xr = Q(-n, mm)
    C = Q(c, xr - a)            # numerator over (mm x + n)
    Fm = lambda A_, C_: sumterms([(A_, rf"\ln|{fa}|"), (C_, rf"\ln|{fb}|")]) + " + C"
    key = Fm(A, C / mm)
    cands = [(Fm(A, C), rf"The second term integrates ${fsum([(C, fb)], "dfrac")}$, which needs the factor $\dfrac{{1}}{{{mm}}}$ from the chain rule. This leaves it out."),
             (Fm(C, A), "The coefficients are on the wrong logarithms."),
             (Fm(A, -C / mm), "The second coefficient has the wrong sign."),
             (Fm(A, C * mm), rf"This multiplies by ${mm}$ where the chain rule requires dividing by ${mm}$.")]
    w = pick3(r, key, cands)
    stem = rf"What is $\displaystyle\int \dfrac{{{c}}}{{({fa})({fb})}}\,dx$?"
    return it("difficult", "6.12", stem, (key, rf"Write $\dfrac{{{c}}}{{({fa})({fb})}} = {fsum([(A, fa), (C, fb)], "dfrac")}$. The first term integrates to ${sumterms([(A, rf"\ln|{fa}|")])}$. The second integrates to ${sumterms([(C / mm, rf"\ln|{fb}|")])}$, because the derivative of ${fb}$ is ${mm}$."), w)
t612_nonmonic.max = 3

def t612_logistic(r):
    c = r.choice([2, 3, 4, 5, 6, 8, 10, 12, 20, 50, 100])
    Fm = lambda A_, B_: sumterms([(A_, r"\ln|x|"), (B_, rf"\ln|{c} - x|")]) + " + C"
    key = Fm(Q(1, c), -Q(1, c))
    cands = [(Fm(Q(1, c), Q(1, c)), rf"The integral of $\dfrac{{1}}{{{c} - x}}$ is $-\ln|{c} - x|$, because the derivative of ${c} - x$ is $-1$. This misses the negative sign."),
             (Fm(1, -1), rf"The decomposition is $\dfrac{{1}}{{{c}}}\left(\dfrac{{1}}{{x}} + \dfrac{{1}}{{{c} - x}}\right)$. This leaves out the factor $\dfrac{{1}}{{{c}}}$."),
             (Fm(c, -c), rf"This multiplies by ${c}$ where the decomposition divides by ${c}$."),
             (sumterms([(Q(1, c), r"\ln|x|"), (-Q(1, c), rf"\ln|x - {c}|")]) + " + C", rf"This is close, but the denominator factor is ${c} - x$ and the form of the partial fractions keeps its sign. The antiderivative of $\dfrac{{1}}{{{c} - x}}$ is $-\ln|{c} - x|$, not $\ln|x - {c}|$ with a sign change in front.")]
    cands = cands[:3]
    cands.append((Fm(Q(1, c), 0), "This keeps only the first partial fraction."))
    w = pick3(r, key, cands)
    stem = rf"What is $\displaystyle\int \dfrac{{dx}}{{x({c} - x)}}$ for $0 < x < {c}$?"
    return it("moderate", "6.12", stem, (key, rf"Write $\dfrac{{1}}{{x({c} - x)}} = \dfrac{{1}}{{{c}}}\left(\dfrac{{1}}{{x}} + \dfrac{{1}}{{{c} - x}}\right)$. The integral of $\dfrac{{1}}{{{c} - x}}$ is $-\ln|{c} - x|$, so the result is ${key}$."), w)
t612_logistic.max = 3

# ---------------------------------------------------------------- 6.13 improper integrals
def ex_val(v):
    v = nsimplify(v)
    return L(v)

def powtex(p, lo=None):
    p = Q(p)
    return rf"x^{{{L(p)}}}" if p.q != 1 else (f"x^{{{p.p}}}" if p.p != 1 else "x")

def t613_tail(r):
    p = r.choice([Q(1, 2), Q(2, 3), 1, Q(4, 3), Q(3, 2), 2, 2, 3, 4, Q(5, 2)]); a = r.choice([1, 2, 3, 4, 8, 9, 16, 27])
    p = Q(p)
    integrand = rf"\dfrac{{1}}{{{powtex(p)}}}"
    stem = rf"What is the value of $\displaystyle\int_{{{a}}}^{{\infty}} {integrand}\,dx$, if it converges?"
    stem = stem.replace(", if it converges?", "?") + " Choose the correct statement." if False else rf"Which of the following describes $\displaystyle\int_{{{a}}}^{{\infty}} {integrand}\,dx$?"
    if p > 1:
        v = nsimplify(Q(a) ** (1 - p) / (p - 1))
        if not v.is_Rational: raise Skip("radical")
        key = rf"\text{{Converges to }}{L(v)}"
        wv = lambda e: rf"\text{{Converges to }}{L(nsimplify(e))}"
        cands = [(wv(-v), rf"This reverses the sign. The upper limit contributes $0$ and the lower limit contributes $-\dfrac{{{a}^{{{L(1 - p)}}}}}{{{L(1 - p)}}}$, which is positive when $p > 1$."),
                 (wv(Q(a) ** (1 - p)), rf"This leaves out the division by $p - 1 = {L(p - 1)}$."),
                 ("TEXT:Diverges", "This treats an infinite interval as always giving an infinite area. The integral converges when $p > 1$."),
                 (wv(Q(a) ** (1 - p) / (1 - p)).replace("Converges to ", "Converges to ") if False else wv(1 / ((p - 1) * Q(a) ** p)), rf"This uses ${a}^{{-{L(p)}}}$ over $p - 1$, evaluating $x^{{-p}}$ rather than $x^{{1-p}}$ at the limit.")]
        key_c = "TEXT:" + key.replace(r"\text{Converges to }", "Converges to $") + "$"
        cands = [("TEXT:" + c[0].replace(r"\text{Converges to }", "Converges to $") + "$" if c[0].startswith(r"\text") else c[0], c[1]) for c in cands]
        w = pick3(r, key_c, cands)
        return it("moderate", "6.13", stem, (key_c, rf"Since $p = {L(p)} > 1$, $\displaystyle\int_{{{a}}}^{{\infty}} x^{{-{L(p)}}}\,dx = \lim_{{b \to \infty}} \left[\dfrac{{x^{{{L(1 - p)}}}}}{{{L(1 - p)}}}\right]_{{{a}}}^{{b}} = {L(v)}$."), w)
    else:
        v = nsimplify(Q(a) ** (1 - p) / (1 - p)) if p != 1 else log(a)
        key_c = "TEXT:Diverges"
        if p == 1:
            vals = [("0", r"This reasons that $\dfrac{1}{x} \to 0$, so the integral is $0$."), (L(Q(1, a)), r"This treats the integrand as $\dfrac{1}{x^{2}}$, whose integral from $" + str(a) + r"$ to infinity is $\dfrac{1}{" + str(a) + r"}$."), (L(log(a)), r"This evaluates only the lower limit and ignores that $\ln b \to \infty$.")]
        else:
            vals = [("0", rf"This reasons that $x^{{-{L(p)}}} \to 0$, so the area is $0$."), (L(nsimplify(-v)), r"This drops the infinite upper-limit term and keeps only the value at the lower limit."), (L(nsimplify(v)), r"This drops the infinite upper-limit term, which grows without bound because the exponent $1 - p$ is positive.")]
        cands = [("TEXT:Converges to $" + c + "$", why) for c, why in vals] + [("TEXT:Converges to $1$", "The integral does not settle on a value. The area under the curve is unbounded.")]
        w = pick3(r, key_c, cands)
        return it("moderate", "6.13", stem, (key_c, rf"With $p = {L(p)} \le 1$, $\displaystyle\int_{{{a}}}^{{b}} x^{{-{L(p)}}}\,dx$ grows without bound as $b \to \infty$, so the integral diverges."), w)
t613_tail.max = 4

def t613_exp(r):
    k = Q(r.choice([1, 2, 3, 4, 5, Q(1, 2)])); kind = r.choice(["a", "b", "c", "d"])
    kk = L(k)
    if kind == "a":
        a = r.choice([0, 1, 2, 3])
        v = exp(-k * a) / k; vv = lambda e: L(nsimplify(e))
        stem = rf"What is the value of $\displaystyle\int_{{{a}}}^{{\infty}} e^{{-{kk}x}}\,dx$?"
        key = L(v)
        cands = [(L(-v), r"This reverses the sign. The upper limit contributes $0$ and the lower limit contributes a positive amount."),
                 (L(exp(-k * a)), rf"This leaves out the factor $\dfrac{{1}}{{{kk}}}$ from integrating $e^{{-{kk}x}}$."),
                 ("TEXT:The integral diverges", "The integrand decays exponentially, so the area is finite."),
                 (L(exp(k * a) / k), rf"This evaluates at $x = {a}$ with the wrong sign in the exponent."),
                 ("0", "The upper limit gives $0$, but the lower limit contributes too.")]
        if a == 0: cands = cands[:1] + cands[1:3] + cands[4:]
        w = pick3(r, key, cands)
        return it("easy", "6.13", stem, (key, rf"$\displaystyle\int_{{{a}}}^{{\infty}} e^{{-{kk}x}}\,dx = \lim_{{b \to \infty}} \left[-\dfrac{{1}}{{{kk}}}e^{{-{kk}x}}\right]_{{{a}}}^{{b}} = 0 + \dfrac{{1}}{{{kk}}}e^{{-{kk}\cdot {a}}} = {key}$."), w)
    if kind == "b":
        v = 1 / k ** 2; key = L(v)
        stem = rf"What is the value of $\displaystyle\int_{{0}}^{{\infty}} x e^{{-{kk}x}}\,dx$?"
        cands = [(L(1 / k), rf"This divides by ${kk}$ only once. Integration by parts gives $\dfrac{{1}}{{{kk}}}\int_0^\infty e^{{-{kk}x}}dx$, which has a second factor of $\dfrac{{1}}{{{kk}}}$."),
                 ("0", "This takes the limit of $xe^{-kx}$ as $x \\to \\infty$ to be $0$ and forgets the lower limit contributes."),
                 (L(-v), "This subtracts in the wrong order, giving the negative of the integral."),
                 ("TEXT:The integral diverges", "The factor $x$ grows, but the exponential decays faster, so the area is finite."),
                 (L(k), rf"This multiplies by ${kk}$ where the integration divides by ${kk}$.")]
        w = pick3(r, key, cands)
        return it("moderate", "6.13", stem, (key, rf"By parts, an antiderivative of $xe^{{-{kk}x}}$ is $-\dfrac{{x}}{{{kk}}}e^{{-{kk}x}} - \dfrac{{1}}{{{L(k * k)}}}e^{{-{kk}x}}$. As $b \to \infty$ this tends to $0$, and at $0$ it equals $-\dfrac{{1}}{{{L(k * k)}}}$, so the integral is ${key}$."), w)
    if kind == "c":
        v = 1 / k; key = L(v)
        stem = rf"What is the value of $\displaystyle\int_{{-\infty}}^{{0}} e^{{{kk}x}}\,dx$?"
        cands = [(L(-v), "This reverses the sign. The integrand is positive, so the area is positive."),
                 ("0", "The lower limit contributes $0$, but the upper limit $x = 0$ contributes $\\dfrac{1}{k}$."),
                 ("TEXT:The integral diverges", "As $x \\to -\\infty$ the integrand tends to $0$ exponentially, so the area is finite."),
                 (L(k), rf"This multiplies by ${kk}$ where the integration divides by ${kk}$."),
                 (L(1), rf"This leaves out the factor $\dfrac{{1}}{{{kk}}}$ from integrating $e^{{{kk}x}}$.")]
        w = pick3(r, key, cands)
        return it("easy", "6.13", stem, (key, rf"$\displaystyle\int_{{-\infty}}^{{0}} e^{{{kk}x}}\,dx = \lim_{{a \to -\infty}} \left[\dfrac{{1}}{{{kk}}}e^{{{kk}x}}\right]_a^0 = \dfrac{{1}}{{{kk}}} - 0 = {key}$."), w)
    v = -1 / k
    stem = rf"Which of the following is true about $\displaystyle\int_{{0}}^{{\infty}} e^{{{kk}x}}\,dx$?"
    key = "TEXT:The integral diverges"
    cands = [("TEXT:The integral converges to $" + L(1 / k) + "$", rf"This applies the formula for $e^{{-{kk}x}}$. Here the exponent is positive, so $e^{{{kk}x}} \to \infty$."),
             ("TEXT:The integral converges to $" + L(-1 / k) + "$", r"The integrand is positive, so no value of the integral can be negative. The exponential grows without bound."),
             ("TEXT:The integral converges to $0$", rf"This reasons that $e^{{{kk}x}} \to 0$. For a positive exponent, $e^{{{kk}x}} \to \infty$."),
             ("TEXT:The integral converges to $1$", "The area under a growing exponential is unbounded.")]
    w = pick3(r, key, cands)
    return it("easy", "6.13", stem, (key, rf"$\displaystyle\int_0^b e^{{{kk}x}}\,dx = \dfrac{{1}}{{{kk}}}\left(e^{{{kk}b}} - 1\right) \to \infty$ as $b \to \infty$, so the integral diverges."), w)
t613_exp.max = 4

def t613_sing(r):
    p = r.choice([Q(1, 2), Q(1, 3), Q(2, 3), Q(3, 4), Q(3, 2), 2, Q(5, 3), 3, 1, 1]); a = r.choice([1, 4, 8, 9, 16, 27, 25]); c = r.choice([0, 0, 1, 2, 3])
    base = "x" if c == 0 else lin(1, -c)
    hi = c + a
    pt = rf"\left({base}\right)^{{{L(p)}}}" if (c != 0 and Q(p).q != 1) or (c != 0) else powtex(p)
    if c == 0:
        pt = powtex(p)
    elif Q(p) == 1:
        pt = base
    else:
        pt = rf"\left({base}\right)^{{{L(p)}}}"
    stem = rf"Which of the following describes $\displaystyle\int_{{{c}}}^{{{hi}}} \dfrac{{1}}{{{pt}}}\,dx$?"
    p = Q(p)
    if p < 1:
        v = nsimplify(Q(a) ** (1 - p) / (1 - p))
        if not v.is_Rational: raise Skip("radical")
        key = "TEXT:Converges to $" + L(v) + "$"
        cands = [("TEXT:Diverges", rf"The integrand is unbounded at $x = {c}$, but the improper integral still converges because $p = {L(p)} < 1$."),
                 ("TEXT:Converges to $" + L(-v) + "$", "The integrand is positive on the interval, so the area cannot be negative."),
                 ("TEXT:Converges to $" + L(nsimplify(Q(a) ** (1 - p))) + "$", rf"This leaves out the division by $1 - p = {L(1 - p)}$."),
                 ("TEXT:Converges to $" + L(nsimplify(1 / ((1 - p) * Q(a) ** p))) + "$", r"This evaluates $x^{-p}$ rather than $x^{1-p}$ at the upper limit.")]
        w = pick3(r, key, cands)
        return it("moderate", "6.13", stem, (key, rf"Since $p = {L(p)} < 1$, $\displaystyle\lim_{{s \to {c}^+}} \left[\dfrac{{({base})^{{{L(1 - p)}}}}}{{{L(1 - p)}}}\right]_s^{{{hi}}} = \dfrac{{{a}^{{{L(1 - p)}}}}}{{{L(1 - p)}}} = {L(v)}$."), w)
    key = "TEXT:Diverges"
    if p == 1:
        wv = [(L(log(a)), rf"This evaluates $\ln|{base}|$ at the upper limit and treats the value at the singular endpoint as $0$. As $x \to {c}^+$, $\ln|{base}| \to -\infty$."),
              ("0", "The integrand is positive, so the area is not $0$."), (L(Q(1, a)), "This is not an antiderivative of the integrand.")]
    else:
        v = nsimplify(Q(a) ** (1 - p) / (1 - p))
        wv = [(L(v), rf"This applies the formula $\dfrac{{b^{{1-p}}}}{{1-p}}$ with $p = {L(p)} \ge 1$ and drops the term at the singular endpoint, which is unbounded."),
              (L(-v), r"This applies the power rule and ignores that the term at the singular endpoint grows without bound."),
              (L(nsimplify(Q(a) ** (1 - p))), "This leaves out the division by $1 - p$ and ignores the singular endpoint.")]
    cands = [("TEXT:Converges to $" + c_ + "$", why) for c_, why in wv] + [("TEXT:Converges to $0$", "The integrand is positive, so the area is not $0$.")]
    w = pick3(r, key, cands)
    return it("moderate", "6.13", stem, (key, rf"The integrand is unbounded as $x \to {c}^+$. Since $p = {L(p)} \ge 1$, $\displaystyle\int_{{{c}}}^{{{hi}}} \dfrac{{dx}}{{{pt}}}$ diverges."), w)
t613_sing.max = 4

def t613_atan(r):
    k = r.choice([2, 3, 4, 5, 6]); kind = r.choice(["half", "quarter", "full"])
    if kind == "half":
        stem = rf"What is the value of $\displaystyle\int_0^{{\infty}} \dfrac{{dx}}{{x^{{2}} + {k * k}}}$?"
        key = L(pi / (2 * k))
        cands = [(L(pi / k), r"This takes $\arctan x \to \pi$ as $x \to \infty$. It tends to $\dfrac{\pi}{2}$."),
                 (L(pi / 2), rf"This leaves out the factor $\dfrac{{1}}{{{k}}}$ from $\dfrac{{1}}{{{k}}}\arctan\dfrac{{x}}{{{k}}}$."),
                 (L(pi / (4 * k)), r"This uses $\dfrac{\pi}{4}$ for the limit at infinity, which is the value of $\arctan 1$."),
                 ("TEXT:The integral diverges", "The integrand decays like $\\dfrac{1}{x^2}$, so the area is finite.")]
        why = rf"An antiderivative is $\dfrac{{1}}{{{k}}}\arctan\dfrac{{x}}{{{k}}}$. As $b \to \infty$ it tends to $\dfrac{{1}}{{{k}}}\cdot\dfrac{{\pi}}{{2}}$, and at $0$ it is $0$, so the integral is ${key}$."
        diff = "moderate"
    elif kind == "quarter":
        stem = rf"What is the value of $\displaystyle\int_{{{k}}}^{{\infty}} \dfrac{{dx}}{{x^{{2}} + {k * k}}}$?"
        key = L(pi / (4 * k))
        cands = [(L(pi / (2 * k)), rf"This leaves out the lower limit. At $x = {k}$, $\dfrac{{1}}{{{k}}}\arctan 1 = \dfrac{{\pi}}{{{4 * k}}}$ must be subtracted."),
                 (L(3 * pi / (4 * k)), r"This adds the value at the lower limit instead of subtracting it."),
                 (L(pi / 4), rf"This leaves out the factor $\dfrac{{1}}{{{k}}}$."),
                 (L(pi / (8 * k)), r"This halves the correct value.")]
        why = rf"An antiderivative is $\dfrac{{1}}{{{k}}}\arctan\dfrac{{x}}{{{k}}}$. The limit at infinity is $\dfrac{{\pi}}{{{2 * k}}}$ and the value at ${k}$ is $\dfrac{{\pi}}{{{4 * k}}}$, so the integral is ${key}$."
        diff = "difficult"
    else:
        stem = rf"What is the value of $\displaystyle\int_{{-\infty}}^{{\infty}} \dfrac{{dx}}{{x^{{2}} + {k * k}}}$?"
        key = L(pi / k)
        cands = [(L(pi / (2 * k)), "This is the integral over only one of the two halves of the real line."),
                 ("0", "This treats the integrand as odd. It is even and positive, so the area is not $0$."),
                 (L(pi), rf"This leaves out the factor $\dfrac{{1}}{{{k}}}$."),
                 ("TEXT:The integral diverges", "Each half of the integral converges, so the whole integral converges.")]
        why = rf"By symmetry the integral is twice $\displaystyle\int_0^{{\infty}} \dfrac{{dx}}{{x^{{2}} + {k * k}}} = \dfrac{{\pi}}{{{2 * k}}}$, so it equals ${key}$."
        diff = "moderate"
    w = pick3(r, key, cands)
    return it(diff, "6.13", stem, (key, why), w)
t613_atan.max = 3

def t613_ln(r):
    p = r.choice([Q(3, 2), 2, 3, 4, 5, Q(5, 2)])
    p = Q(p)
    v = 1 / (p - 1) ** 2; key = L(v)
    stem = rf"What is the value of $\displaystyle\int_1^{{\infty}} \dfrac{{\ln x}}{{{powtex(p)}}}\,dx$?"
    cands = [(L(1 / (p - 1)), rf"The second term of the antiderivative is $-\dfrac{{1}}{{{L((p - 1) ** 2)}x^{{{L(p - 1)}}}}}$. This divides by ${L(p - 1)}$ only once."),
             ("0", r"This keeps only the term containing $\ln x$, which is $0$ at both limits, and drops the other term."),
             (L(-v), "This reverses the sign. The integrand is positive on the interval, so the area is positive."),
             ("TEXT:The integral diverges", rf"The integrand decays faster than $\dfrac{{1}}{{x}}$ because $p = {L(p)} > 1$, so the integral converges.")]
    w = pick3(r, key, cands)
    return it("difficult", "6.13", stem, (key, rf"By parts with $u = \ln x$ and $dv = x^{{-{L(p)}}}dx$, an antiderivative is $-\dfrac{{\ln x}}{{{L(p - 1)}x^{{{L(p - 1)}}}}} - \dfrac{{1}}{{{L((p - 1) ** 2)}x^{{{L(p - 1)}}}}}$. It tends to $0$ as $x \to \infty$ and equals $-{L(v)}$ at $x = 1$, so the integral is ${key}$."), w)
t613_ln.max = 3

def t613_conv(r):
    p = Q(r.choice([Q(3, 2), 2, 3, 4, Q(5, 2), Q(4, 3)])); q = Q(r.choice([Q(2, 3), Q(1, 3), Q(3, 4)])); s = Q(r.choice([2, 3, 4, Q(3, 2)]))
    key = rf"\int_1^{{\infty}} \dfrac{{dx}}{{{powtex(p)}}}"
    cands = [(r"\int_1^{\infty} \dfrac{dx}{x}", r"The integrand tends to $0$, but $\displaystyle\int_1^b \dfrac{dx}{x} = \ln b \to \infty$. This diverges."),
             (rf"\int_1^{{\infty}} \dfrac{{dx}}{{{powtex(q)}}}", rf"Here $p = {L(q)} \le 1$, so the integral diverges."),
             (rf"\int_0^1 \dfrac{{dx}}{{{powtex(s)}}}", rf"The $p$-test with $p > 1$ applies to an interval that extends to infinity. On $[0, 1]$ the integrand is unbounded at $0$, and $p = {L(s)} \ge 1$ makes this integral diverge."),
             (rf"\int_1^{{\infty}} \dfrac{{dx}}{{\sqrt{{x}}}}", r"Here $p = \dfrac{1}{2} \le 1$, so the integral diverges.")]
    w = pick3(r, key, cands)
    stem = r"Which of the following improper integrals converges?"
    return it("moderate", "6.13", stem, (key, rf"On $[1, \infty)$, $\displaystyle\int_1^{{\infty}} x^{{-p}}\,dx$ converges when $p > 1$. Here $p = {L(p)}$, and the value is ${L(1 / (p - 1))}$."), w)
t613_conv.max = 3

def t613_div(r):
    p = Q(r.choice([Q(1, 2), Q(2, 3), Q(1, 3), 1, Q(3, 4)])); q = Q(r.choice([Q(3, 2), 2, 3])); s = Q(r.choice([Q(1, 2), Q(1, 3), Q(2, 3)])); k = r.choice([1, 2, 3])
    key = rf"\int_1^{{\infty}} \dfrac{{dx}}{{{powtex(p)}}}"
    cands = [(rf"\int_1^{{\infty}} \dfrac{{dx}}{{{powtex(q)}}}", rf"Here $p = {L(q)} > 1$, so the integral converges."),
             (rf"\int_0^1 \dfrac{{dx}}{{{powtex(s)}}}", rf"The integrand is unbounded at $0$, but $p = {L(s)} < 1$, so the integral converges to ${L(1 / (1 - s))}$."),
             (rf"\int_0^{{\infty}} e^{{-{k}x}}\,dx", rf"This equals $\dfrac{{1}}{{{k}}}$, so it converges."),
             (r"\int_1^{\infty} \dfrac{dx}{x^{2}}", "Here $p = 2 > 1$, so the integral converges to $1$.")]
    w = pick3(r, key, cands)
    stem = r"Which of the following improper integrals diverges?"
    return it("moderate", "6.13", stem, (key, rf"On $[1, \infty)$, $\displaystyle\int_1^{{\infty}} x^{{-p}}\,dx$ diverges when $p \le 1$. Here $p = {L(p)}$."), w)
t613_div.max = 3

def t613_calc(r):
    k = r.choice([Q(1, 2), 1, Q(3, 2), 2, 3]); a = r.choice([1, 2, 3]); kind = r.choice(["xe", "atan"])
    if kind == "xe":
        f = lambda A, B, C: float((A * a + B) * mpmath.e ** (-k * a) * C)
        key = dec(((a / k) + 1 / k ** 2) * mpmath.e ** (-float(k) * a))
        ev = lambda c1, c2: dec((c1 + c2) * mpmath.e ** (-float(k) * a))
        cands = [(ev(a / k, 0), r"This leaves out the second term from the integration by parts, $\dfrac{1}{k^2}e^{-ka}$."),
                 (ev(a / k, -1 / k ** 2), r"This subtracts the second term. Both terms are positive at the lower limit."),
                 (ev(a / k, 1 / k), rf"This divides the second term by ${L(k)}$ only once."),
                 (ev(a, 1 / k ** 2), rf"This multiplies by ${L(k)}$ where integrating $e^{{-{L(k)}x}}$ divides by ${L(k)}$ in the first term.")]
        stem = rf"What is the value of $\displaystyle\int_{{{a}}}^{{\infty}} x e^{{-{L(k)}x}}\,dx$?"
        why = rf"By parts, an antiderivative is $-\left(\dfrac{{x}}{{{L(k)}}} + \dfrac{{1}}{{{L(k * k)}}}\right)e^{{-{L(k)}x}}$. It tends to $0$ at infinity, so the integral is $\left(\dfrac{{{a}}}{{{L(k)}}} + \dfrac{{1}}{{{L(k * k)}}}\right)e^{{-{L(k * a)}}} = {key}$."
        diff = "moderate"
    else:
        k = r.choice([1, 2, 3, 4])
        key = dec((mpmath.pi / 2 - mpmath.atan(a / k)) / k)
        cands = [(dec(mpmath.pi / 2 - mpmath.atan(a / k)), rf"This leaves out the factor $\dfrac{{1}}{{{k}}}$ from the antiderivative $\dfrac{{1}}{{{k}}}\arctan\dfrac{{x}}{{{k}}}$."),
                 (dec((mpmath.pi - mpmath.atan(a / k)) / k), r"This takes $\arctan x \to \pi$ as $x \to \infty$. It tends to $\dfrac{\pi}{2}$."),
                 (dec(mpmath.atan(a / k) / k), "This evaluates the lower limit only and does not subtract it from the limit at infinity."),
                 (dec((mpmath.pi / 2 + mpmath.atan(a / k)) / k), "This adds the value at the lower limit instead of subtracting it.")]
        stem = rf"What is the value of $\displaystyle\int_{{{a}}}^{{\infty}} \dfrac{{dx}}{{x^{{2}} + {k * k}}}$?"
        why = rf"An antiderivative is $\dfrac{{1}}{{{k}}}\arctan\dfrac{{x}}{{{k}}}$, so the integral is $\dfrac{{1}}{{{k}}}\left(\dfrac{{\pi}}{{2}} - \arctan\dfrac{{{a}}}{{{k}}}\right) = {key}$."
        diff = "moderate"
    w = pick3(r, key, cands)
    return it(diff, "6.13", stem, (key, why), w, calc=True)
t613_calc.max = 4

TEMPLATES = {
    "6.11": [t611_xexp, t611_xtrig, t611_xlnx, t611_def_ln, t611_setup, t611_atan, t611_which, t611_calc],
    "6.12": [t612_int, t612_decomp, t612_findA, t612_def, t612_defcalc, t612_sq, t612_nonmonic, t612_logistic],
    "6.13": [t613_tail, t613_exp, t613_sing, t613_atan, t613_ln, t613_conv, t613_div, t613_calc],
}
