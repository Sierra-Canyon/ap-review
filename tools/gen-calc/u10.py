"""Unit 10, Infinite Sequences and Series (AP Calculus BC). Every key and wrong choice is computed; every item carries a difficulty.

Each wrong choice comes from a named student mistake (an index off by one, the wrong test, a dropped factorial, a missing
chain-rule constant, and so on). Calculator templates give decimals to three places and set calc: true.
"""
import math
import core
from core import *
from sympy import factorial, atan, harmonic, Integer, floor, ceiling, series as sseries, Float, binomial, Sum
import sympy
import mpmath
from mpmath import mp, mpf
mp.dps = 30

_coreL, _coreD = core.L, core.D

def L(e):
    s = _coreL(e)
    s = re.sub(r"\\operatorname\{atan\}\{\\left\((.+?) \\right\)\}", r"\\arctan\\left(\1\\right)", s)
    s = re.sub(r"\\ln (\d+)\^", r"\\left(\\ln \1\\right)^", s)
    return s

def D(s):
    """\\dfrac in running text, but plain \\frac inside exponents and subscripts."""
    s = _coreD(s)
    out, i = [], 0
    while i < len(s):
        if s.startswith("^{", i) or s.startswith("_{", i):
            depth, j = 0, i + 1
            while j < len(s):
                depth += (s[j] == "{") - (s[j] == "}")
                if depth == 0: break
                j += 1
            out.append(s[i:j + 1].replace(r"\dfrac", r"\frac")); i = j + 1
        else:
            out.append(s[i]); i += 1
    return "".join(out)

n = Symbol("n", integer=True, positive=True)

TEMPLATES = {}

def T(topic, max=None):
    """Register a template under a topic; max caps how many items one template may add to a pool when it has few variants."""
    def deco(fn):
        TEMPLATES.setdefault(topic, []).append(fn)
        if max:
            fn.max = max
        return fn
    return deco

def it(diff, *a, **k):
    d = item(*a, **k)
    d["question"] = D(d["question"]); d["why"] = [D(w) for w in d["why"]]
    d["difficulty"] = diff
    return d

def same(a, b):
    if isinstance(a, str) or isinstance(b, str):
        return re.sub(r"\s+", "", str(a)) == re.sub(r"\s+", "", str(b))
    try:
        return simplify(sympify(a) - sympify(b)) == 0
    except Exception:
        return a == b

def pick(r, kv, cands, k=3):
    """cands: (value, choice, why). Drops any equal to the key value or to each other, then samples k."""
    out = []
    for c in cands:
        if same(c[0], kv) or any(same(c[0], o[0]) for o in out):
            continue
        if isinstance(kv, str) and isinstance(c[0], str) and "." in kv:
            try:
                if abs(float(kv.strip("$")) - float(c[0].strip("$"))) < 0.0105:
                    continue
            except ValueError:
                pass
        out.append(c)
    if len(out) < k:
        raise Skip("too few distinct wrong choices")
    return [(c[1], c[2]) for c in r.sample(out, k)]

def fr(v):
    return L(Rational(v))

def dfr(v):
    return D(L(Rational(v)))

def SUM(term, s=1, var="n"):
    return rf"\sum_{{{var}={s}}}^{{\infty}} {term}"

def SD(term, s=1, var="n"):
    return r"\displaystyle" + SUM(term, s, var)

def ordinal(v):
    return {1: "first", 2: "second", 3: "third", 4: "fourth", 5: "fifth", 6: "sixth", 7: "seventh", 8: "eighth"}[v]

def ltx(e):
    """LaTeX with terms in ascending order of power (for polynomials and series)."""
    s = latex(e, order="rev-lex").replace(r"\log", r"\ln")
    return s

def rat_sum_tex(parts):
    return " + ".join(parts)

def sgn(v):
    return "+" if v >= 0 else "-"

def dec(v, p=3):
    return f"{float(v):.{p}f}"

def exp_tex(a):
    """a in e^{a}, as LaTeX of e raised to a (a sympy Rational or int)."""
    a = sympify(a)
    if a == 0:
        return "1"
    if a == 1:
        return "e"
    return rf"e^{{{L(a)}}}"


def sj(ts):
    """Join signed LaTeX terms: a negative term (starting with a minus sign) is joined with minus, not plus-minus."""
    s = ts[0]
    for t in ts[1:]:
        s += (" - " + t[1:].strip()) if t.startswith("-") else (" + " + t)
    return s

def xs(h):
    """x minus the center h, as LaTeX."""
    return "x" if h == 0 else rf"x {pm(-h)}"

# ---------------------------------------------------------------- 10.1 convergent and divergent series
@T("10.1")
def t101_telescope(r):
    k = r.choice([2, 3, 4, 5]); a = r.choice([1, 2, 3, 4, 6])
    H = sum(Rational(1, j) for j in range(1, k + 1))
    key = a * H / k
    lst = " + ".join(rf"\dfrac{{1}}{{{j}}}" if j > 1 else "1" for j in range(1, k + 1))
    q = rf"What is the sum of the series ${SD(rf'\dfrac{{{a}}}{{n(n+{k})}}')}$?"
    why = (rf"Partial fractions give $\dfrac{{{a}}}{{n(n+{k})}} = \dfrac{{{a}}}{{{k}}}\left(\dfrac{{1}}{{n}} - \dfrac{{1}}{{n+{k}}}\right)$. In $S_N$ all but the first ${k}$ terms of $\dfrac{{1}}{{n}}$ and the last ${k}$ terms of $\dfrac{{1}}{{n+{k}}}$ cancel, "
           rf"and the last ${k}$ terms tend to $0$. The sum is $\dfrac{{{a}}}{{{k}}}\left({lst}\right) = {dfr(key)}$.")
    cands = [(Rational(a, k), fr(Rational(a, k)), rf"This keeps only the first term, $\dfrac{{{a}}}{{{k}}}\cdot 1$. The first ${k}$ terms of $\dfrac{{1}}{{n}}$ all survive the cancellation."),
             (a * H, fr(a * H), rf"This leaves out the factor $\dfrac{{1}}{{{k}}}$ from the partial fraction decomposition."),
             (a * (H + Rational(1, k + 1)) / k, fr(a * (H + Rational(1, k + 1)) / k), rf"This keeps ${k + 1}$ terms of $\dfrac{{1}}{{n}}$. Only the first ${k}$ terms are left uncanceled."),
             (a * (H - Rational(1, k)) / k, fr(a * (H - Rational(1, k)) / k), rf"This keeps only ${k - 1}$ terms of $\dfrac{{1}}{{n}}$. The first ${k}$ terms are left uncanceled.")]
    return it("moderate", "10.1", q, (fr(key), why), pick(r, key, cands))

@T("10.1")
def t101_Sn_sum(r):
    a, c = r.choice([1, 2, 3, 4, 5, 6]), r.choice([1, 2, 3, 4, 5])
    b, d = r.choice([1, 2, 3, -1, -2, 4]), r.choice([1, 2, 3, 5])
    if a * d == b * c:
        raise Skip("constant")
    Sf = lambda mm: Rational(a * mm + b, c * mm + d)
    q = rf"The $n$th partial sum of a series $\sum_{{n=1}}^{{\infty}} a_n$ is $S_n = \dfrac{{{L(a*n+b)}}}{{{L(c*n+d)}}}$. What is $\sum_{{n=1}}^{{\infty}} a_n$?"
    key = Rational(a, c)
    why = rf"The sum of a series is $\lim_{{n \to \infty}} S_n = \dfrac{{{a}}}{{{c}}} = {dfr(key)}$."
    cands = [(Sf(1), fr(Sf(1)), rf"This is $S_1 = a_1$, the first partial sum, not the limit of the partial sums."),
             (Rational(b, d), fr(Rational(b, d)), rf"This is $S_0$, the value at $n = 0$, not the limit as $n \to \infty$."),
             (0, "0", rf"This is $\lim a_n$, which is $0$ for a convergent series. The sum is the limit of $S_n$."),
             (Rational(a, d), fr(Rational(a, d)), rf"The limit divides the leading coefficients, ${a}$ and ${c}$, not ${a}$ and ${d}$."),
             (Rational(b, c), fr(Rational(b, c)), rf"The limit uses the coefficients of $n$ in the numerator and denominator, not ${b}$ and ${c}$.")]
    return it("easy", "10.1", q, (fr(key), why), pick(r, key, cands))

@T("10.1")
def t101_term_from_S(r):
    a, c = r.choice([2, 3, 4, 5, 6]), r.choice([1, 2, 3, 4])
    m = r.choice([3, 4, 5, 6])
    Sf = lambda mm: Rational(a * mm, mm + c)
    key = Sf(m) - Sf(m - 1)
    q = rf"The $n$th partial sum of a series $\sum_{{n=1}}^{{\infty}} a_n$ is $S_n = \dfrac{{{a}n}}{{n + {c}}}$. What is $a_{{{m}}}$?"
    why = rf"$a_{{{m}}} = S_{{{m}}} - S_{{{m - 1}}} = {dfr(Sf(m))} - {dfr(Sf(m - 1))} = {dfr(key)}$."
    cands = [(Sf(m), fr(Sf(m)), rf"This is $S_{{{m}}}$, the sum of the first ${m}$ terms. The term $a_{{{m}}}$ is $S_{{{m}}} - S_{{{m - 1}}}$."),
             (Sf(m - 1) - Sf(m), fr(Sf(m - 1) - Sf(m)), rf"This subtracts in the wrong order and has the wrong sign."),
             (Sf(m + 1) - Sf(m), fr(Sf(m + 1) - Sf(m)), rf"This is $a_{{{m + 1}}}$, one term too late."),
             (Sf(m) / m, fr(Sf(m) / m), rf"This divides $S_{{{m}}}$ by ${m}$, an average of the terms, not the {ordinal(m)} term.")]
    return it("moderate", "10.1", q, (fr(key), why), pick(r, key, cands))

TERMS101 = [(r"\dfrac{1}{n^{2}+1}", lambda k: Rational(1, k * k + 1)),
            (r"\dfrac{(-1)^{n}}{n+1}", lambda k: Rational((-1) ** k, k + 1)),
            (r"\dfrac{n}{2^{n}}", lambda k: Rational(k, 2 ** k)),
            (r"\dfrac{1}{(n+1)!}", lambda k: Rational(1, math.factorial(k + 1))),
            (r"\dfrac{2^{n}}{n+1}", lambda k: Rational(2 ** k, k + 1)),
            (r"\dfrac{n+1}{n+2}", lambda k: Rational(k + 1, k + 2))]

@T("10.1")
def t101_partial_value(r):
    tx, f = r.choice(TERMS101); s = r.choice([0, 2, 3]); N = r.choice([3, 4, 5])
    key = sum(f(k) for k in range(s, s + N))
    q = rf"What is the sum of the first ${N}$ terms of the series ${SD(tx, s)}$?"
    ex = sj([dfr(f(k)) for k in range(s, s + N)])
    why = rf"The first ${N}$ terms are the terms for $n = {s}$ through $n = {s + N - 1}$, so the sum is ${ex} = {dfr(key)}$."
    cands = [(sum(f(k) for k in range(s, s + N - 1)), fr(sum(f(k) for k in range(s, s + N - 1))), rf"This adds only ${N - 1}$ terms, stopping at $n = {s + N - 2}$."),
             (sum(f(k) for k in range(s, s + N + 1)), fr(sum(f(k) for k in range(s, s + N + 1))), rf"This adds ${N + 1}$ terms, going one term too far."),
             (sum(f(k) for k in range(1, N + 1)), fr(sum(f(k) for k in range(1, N + 1))), rf"This adds the terms for $n = 1$ through $n = {N}$, ignoring that the series starts at $n = {s}$."),
             (f(s + N - 1), fr(f(s + N - 1)), rf"This is only the last of the ${N}$ terms, the term for $n = {s + N - 1}$, not their sum.")]
    return it("easy", "10.1", q, (fr(key), why), pick(r, key, cands))

TERMS101C = [(r"\dfrac{1}{\sqrt{n^{3}+1}}", lambda k: 1 / math.sqrt(k ** 3 + 1)),
             (r"\dfrac{n}{n^{3}+2}", lambda k: k / (k ** 3 + 2)),
             (r"\dfrac{1}{n^{2}+\ln n}", lambda k: 1 / (k * k + math.log(k))),
             (r"\dfrac{\ln(n+1)}{n^{2}}", lambda k: math.log(k + 1) / k ** 2),
             (r"\dfrac{\cos n + 2}{n^{3}}", lambda k: (math.cos(k) + 2) / k ** 3),
             (r"\dfrac{1}{n\sqrt{n+1}}", lambda k: 1 / (k * math.sqrt(k + 1)))]

@T("10.1")
def t101_calc_partial(r):
    tx, f = r.choice(TERMS101C); N = r.choice([5, 6, 7, 8])
    Sn = lambda M: sum(f(k) for k in range(1, M + 1))
    q = rf"Let $S_N$ be the sum of the first $N$ terms of ${SD(tx)}$. What is $S_{{{N}}}$? Give the value to three decimal places."
    why = rf"Add the terms for $n = 1$ through $n = {N}$ on a calculator: $S_{{{N}}} \approx {dec(Sn(N))}$."
    cands = [(dec(Sn(N - 1)), dec(Sn(N - 1)), rf"This is $S_{{{N - 1}}}$, one term short."),
             (dec(Sn(N + 1)), dec(Sn(N + 1)), rf"This is $S_{{{N + 1}}}$, one term too many."),
             (dec(f(N)), dec(f(N)), rf"This is the single term $a_{{{N}}}$, not the sum of the first ${N}$ terms."),
             (dec(Sn(N) - f(1)), dec(Sn(N) - f(1)), rf"This leaves out the first term, $a_1$.")]
    return it("easy", "10.1", q, (dec(Sn(N)), why), pick(r, dec(Sn(N)), cands), calc=True)

@T("10.1")
def t101_Sn_limit(r):
    A = r.choice([2, 3, 4, 5, 6, 8, 10]); B = r.choice([1, 2, 3, 4, 5])
    kind = r.choice(["geo", "inv"])
    if kind == "geo":
        rho = r.choice([Rational(1, 2), Rational(1, 3), Rational(2, 3), Rational(-1, 2), Rational(1, 4)])
        Sn = lambda k: A - B * rho ** k
        form = rf"{A} - {B}\left({fr(rho)}\right)^{{n}}"
    else:
        Sn = lambda k: A - Rational(B, k + 1)
        form = rf"{A} - \dfrac{{{B}}}{{n+1}}"
    key = Integer(A)
    q = rf"The $n$th partial sum of a series is $S_n = {form}$. Which statement describes the series $\sum_{{n=1}}^{{\infty}} a_n$?"
    why = rf"The series converges to $\lim_{{n \to \infty}} S_n = {A}$, because the last term of $S_n$ tends to $0$."
    c = lambda s: text_choice(s)
    cands = [(f"s1", c(rf"The series converges to ${fr(Sn(1))}$."), rf"This is $S_1$, the first partial sum. The sum is the limit of $S_n$ as $n \to \infty$."),
             (f"s0", c(rf"The series converges to ${fr(Sn(0))}$."), rf"This is $S_0$, the value at $n = 0$, not the limit as $n \to \infty$."),
             (f"d", c("The series diverges."), rf"The partial sums depend on $n$, but they approach ${A}$. A series diverges only when its partial sums have no finite limit."),
             (f"b", c(rf"The series converges to ${B}$."), rf"The number ${B}$ is the size of the term that vanishes. The limit is the constant ${A}$.")]
    return it("easy", "10.1", q, (c(rf"The series converges to ${A}$."), why), pick(r, "key", cands))

@T("10.1", max=3)
def t101_statement(r):
    Lv = r.choice([2, 3, 5, 7, Rational(5, 2), Rational(3, 4), 10])
    nm = r.choice(["S_n", "s_n"])
    q = rf"For a series $\sum_{{n=1}}^{{\infty}} a_n$, the sequence of partial sums satisfies $\lim_{{n \to \infty}} {nm} = {L(sympify(Lv))}$. Which statement must be true?"
    Ls = L(sympify(Lv))
    q = D(q)
    why = rf"By definition, a series converges to the limit of its partial sums, so the series converges and its sum is ${Ls}$."
    cands = [("a", text_choice(rf"$\lim_{{n \to \infty}} a_n = {Ls}$"), rf"The limit of the terms of a convergent series is $0$. The limit ${Ls}$ belongs to the partial sums."),
             ("b", text_choice(rf"$a_n = {Ls}$ for every $n$"), rf"If every term were ${Ls}$, the partial sums would grow without bound."),
             ("c", text_choice("The series diverges, because the partial sums keep changing."), rf"The partial sums approach ${Ls}$, a finite limit, so the series converges."),
             ("d", text_choice(rf"The series converges, but the sum cannot be found from $S_n$."), rf"The sum is exactly $\lim S_n = {Ls}$.")]
    return it("easy", "10.1", q, (text_choice(rf"The series converges and its sum is ${Ls}$."), why), pick(r, "key", cands))


# ---------------------------------------------------------------- 10.2 geometric series
def ineq(lo, hi, closed=False):
    op = r"\le" if closed else "<"
    return rf"{L(lo)} {op} x {op} {L(hi)}"

@T("10.2")
def t102_sum(r):
    a = r.choice([2, 3, 4, 5, 6, 8, 10, 12])
    q = r.choice([Rational(1, 2), Rational(-1, 2), Rational(1, 3), Rational(-1, 3), Rational(2, 3), Rational(-2, 3), Rational(3, 4), Rational(-3, 4), Rational(1, 4), Rational(3, 5), Rational(1, 5)])
    s = r.choice([1, 2, 3])
    key = a * q ** s / (1 - q)
    term = rf"{a}\left({fr(q)}\right)^{{n}}"
    stem = rf"What is the sum of the series ${SD(term, s)}$?"
    why = rf"This is a geometric series with first term ${a}\left({fr(q)}\right)^{{{s}}} = {dfr(a * q ** s)}$ and common ratio ${dfr(q)}$. Since $|r| < 1$, the sum is $\dfrac{{{dfr(a * q ** s)}}}{{1 - \left({dfr(q)}\right)}} = {dfr(key)}$."
    cands = [(a / (1 - q), fr(a / (1 - q)), rf"This uses ${a}$ as the first term, which is the value at $n = 0$. The series starts at $n = {s}$, so the first term is ${dfr(a * q ** s)}$."),
             (a * q ** s / (q - 1), fr(a * q ** s / (q - 1)), rf"This uses $r - 1$ in the denominator. The sum is the first term divided by $1 - r$."),
             (a * q ** (s - 1) / (1 - q), fr(a * q ** (s - 1) / (1 - q)), rf"This takes the first term to be ${a}\left({dfr(q)}\right)^{{{s - 1}}}$, the term before the series starts."),
             (a * q ** s / (1 + q), fr(a * q ** s / (1 + q)), rf"This divides by $1 + r$. The formula for the sum uses $1 - r$.")]
    return it("moderate" if s > 1 else "easy", "10.2", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.2")
def t102_sum_shift(r):
    a = r.choice([2, 3, 4, 5, 6, 7, 9, 12])
    q = r.choice([Rational(1, 2), Rational(-1, 2), Rational(1, 3), Rational(2, 3), Rational(-2, 3), Rational(3, 4), Rational(1, 4), Rational(-1, 3), Rational(4, 5)])
    s = r.choice([1, 2, 3])
    first = a * q ** (s - 1)
    key = first / (1 - q)
    stem = rf"What is the sum of the series ${SD(rf'{a}\left({fr(q)}\right)^{{n-1}}', s)}$?"
    why = rf"The first term is ${a}\left({fr(q)}\right)^{{{s - 1}}} = {dfr(first)}$ and the common ratio is ${dfr(q)}$, so the sum is $\dfrac{{{dfr(first)}}}{{1 - \left({dfr(q)}\right)}} = {dfr(key)}$."
    cands = [(a * q ** s / (1 - q), fr(a * q ** s / (1 - q)), rf"This takes the first term to be ${a}\left({dfr(q)}\right)^{{{s}}}$. The exponent of the first term is $n - 1 = {s - 1}$."),
             (first / (1 + q), fr(first / (1 + q)), rf"This divides by $1 + r$. The formula uses $1 - r$."),
             (a / (1 - q), fr(a / (1 - q)), rf"This uses ${a}$ as the first term, which is the first term only when the series starts at $n = 1$."),
             (first * q / (1 - q), fr(first * q / (1 - q)), rf"This multiplies the first term by the ratio once more, which skips the first term.")]
    return it("easy", "10.2", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.2")
def t102_interval(r):
    c = r.choice([2, 3, 4, 5, 6]); h = r.choice([-3, -2, -1, 1, 2, 3, 4])
    ratio = rf"\dfrac{{x {pm(-h)}}}{{{c}}}"
    stem = rf"For which values of $x$ does the series ${SD(rf'\left({ratio}\right)^{{n}}', 0)}$ converge?"
    lo, hi = h - c, h + c
    why = rf"A geometric series converges when $|r| < 1$. Here $\left|\dfrac{{x {pm(-h)}}}{{{c}}}\right| < 1$, so $|x {pm(-h)}| < {c}$ and ${ineq(lo, hi)}$. The series diverges at both endpoints because $|r| = 1$ there."
    cands = [(ineq(lo, hi, True), ineq(lo, hi, True), r"This includes the endpoints. At each endpoint $|r| = 1$, so the series diverges there."),
             (ineq(-c, c), ineq(-c, c), rf"This ignores the center. The ratio involves $x {pm(-h)}$, so the interval is centered at ${h}$, not $0$."),
             (ineq(h - 1, h + 1), ineq(h - 1, h + 1), rf"This ignores the denominator ${c}$. The condition is $|x {pm(-h)}| < {c}$."),
             (rf"x < {hi}", rf"x < {hi}", rf"This keeps only the upper bound. The condition $|r| < 1$ also gives a lower bound, $x > {lo}$.")]
    return it("moderate", "10.2", D(stem), (ineq(lo, hi), why), pick(r, ineq(lo, hi), cands))

@T("10.2")
def t102_kx(r):
    k = r.choice([2, 3, 4, 5, 6, Rational(3, 2), Rational(5, 2), Rational(2, 3), Rational(3, 4)])
    k = sympify(k)
    stem = rf"For which values of $x$ does the series ${SD(rf'\left({L(k*x)}\right)^{{n}}', 0)}$ converge?"
    lo, hi = -1 / k, 1 / k
    why = rf"The series is geometric with ratio ${L(k*x)}$, so it converges when $|{L(k*x)}| < 1$, that is, ${ineq(lo, hi)}$."
    cands = [(ineq(-k, k), ineq(-k, k), rf"This solves $|x| < {L(k)}$. The condition is ${L(abs(k))}|x| < 1$, so $|x| < {dfr(1 / abs(k))}$."),
             (ineq(lo, hi, True), ineq(lo, hi, True), r"This includes the endpoints. At each endpoint $|r| = 1$, so the series diverges there."),
             (rf"x < {L(hi)}", rf"x < {L(hi)}", rf"This keeps only the upper bound. The condition $|r| < 1$ also requires $x > {L(lo)}$."),
             (ineq(-1, 1), ineq(-1, 1), rf"This ignores the coefficient ${L(k)}$ of $x$ in the ratio.")]
    return it("easy", "10.2", D(stem), (ineq(lo, hi), why), pick(r, ineq(lo, hi), cands))

@T("10.2")
def t102_x2(r):
    k = r.choice([2, 3, 4, 5, 8, 9, 16])
    stem = rf"For which values of $x$ does the series ${SD(rf'\left({k}x^{{2}}\right)^{{n}}', 0)}$ converge?"
    lo, hi = -1 / sqrt(k), 1 / sqrt(k)
    why = rf"The ratio is ${k}x^{{2}}$, and the series converges when ${k}x^{{2}} < 1$, so $|x| < \dfrac{{1}}{{\sqrt{{{k}}}}}$. That is ${ineq(lo, hi)}$."
    cands = [(ineq(-Rational(1, k), Rational(1, k)), ineq(-Rational(1, k), Rational(1, k)), rf"This solves ${k}|x| < 1$. The ratio has $x^{{2}}$, so the condition is ${k}x^{{2}} < 1$, and a square root is needed."),
             (ineq(lo, hi, True), ineq(lo, hi, True), r"This includes the endpoints. At each endpoint $|r| = 1$, so the series diverges there."),
             (ineq(-sqrt(k), sqrt(k)), ineq(-sqrt(k), sqrt(k)), rf"This solves $x^{{2}} < {k}$, which inverts the condition. The condition is ${k}x^{{2}} < 1$."),
             (rf"x < {L(hi)}", rf"x < {L(hi)}", rf"This keeps only the upper bound. Since $x^{{2}}$ is symmetric, $x > {L(lo)}$ is also required.")]
    return it("moderate", "10.2", D(stem), (ineq(lo, hi), why), pick(r, ineq(lo, hi), cands))

@T("10.2")
def t102_repeat(r):
    Lb = r.choice([2, 3])
    blk = r.choice([x_ for x_ in range(1, 10 ** Lb) if x_ % 9 != 0 and x_ % 11 != 0 and x_ % 3 != 0])
    ds = str(blk).zfill(Lb)
    key = Rational(blk, 10 ** Lb - 1)
    stem = rf"Which fraction is equal to the repeating decimal $0.\overline{{{ds}}}$?"
    why = rf"Write $0.\overline{{{ds}}} = \dfrac{{{blk}}}{{{10 ** Lb}}} + \dfrac{{{blk}}}{{{10 ** (2 * Lb)}}} + \cdots$, a geometric series with first term $\dfrac{{{blk}}}{{{10 ** Lb}}}$ and ratio $\dfrac{{1}}{{{10 ** Lb}}}$. Its sum is $\dfrac{{{blk}/{10 ** Lb}}}{{1 - 1/{10 ** Lb}}} = {dfr(key)}$."
    cands = [(Rational(blk, 10 ** Lb), fr(Rational(blk, 10 ** Lb)), r"This is only the first term of the geometric series. The remaining terms add more."),
             (Rational(blk, 10 ** Lb + 1), fr(Rational(blk, 10 ** Lb + 1)), r"This divides by $1 + r$ instead of $1 - r$."),
             (Rational(blk, 9 * 10 ** (Lb - 1)), fr(Rational(blk, 9 * 10 ** (Lb - 1))), rf"This uses the ratio $\dfrac{{1}}{{10}}$. Each repetition shifts the digits by ${Lb}$ places, so the ratio is $\dfrac{{1}}{{{10 ** Lb}}}$."),
             (Rational(blk, 10 ** Lb - 2), fr(Rational(blk, 10 ** Lb - 2)), r"This subtracts $2$ from the power of ten. The denominator is $10^{k} - 1$.")]
    return it("moderate", "10.2", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.2")
def t102_repeat2(r):
    a = r.choice([1, 2, 3, 4, 5, 6, 7, 8]); bc = r.choice([12, 13, 17, 21, 23, 27, 31, 41, 43, 47, 51, 53, 57, 61, 71, 83, 91, 97])
    key = Rational(a, 10) + Rational(bc, 1000) / (1 - Rational(1, 100))
    stem = rf"Which fraction is equal to the repeating decimal $0.{a}\overline{{{bc}}}$?"
    why = rf"Split the decimal as $\dfrac{{{a}}}{{10}} + \left(\dfrac{{{bc}}}{{1000}} + \dfrac{{{bc}}}{{100000}} + \cdots\right)$. The geometric part has first term $\dfrac{{{bc}}}{{1000}}$ and ratio $\dfrac{{1}}{{100}}$, so it sums to $\dfrac{{{bc}}}{{990}}$. The total is {dfr(key).join(['$', '$'])}."
    cands = [(Rational(100 * a + bc, 999), fr(Rational(100 * a + bc, 999)), rf"This treats all three digits ${a}{bc}$ as repeating, which is $0.\overline{{{a}{bc}}}$."),
             (Rational(bc, 99), fr(Rational(bc, 99)), rf"This is $0.\overline{{{bc}}}$. It leaves out the digit ${a}$ that does not repeat."),
             (Rational(a, 10) + Rational(bc, 99), fr(Rational(a, 10) + Rational(bc, 99)), rf"This adds $\dfrac{{{bc}}}{{99}}$, the value of $0.\overline{{{bc}}}$, to $\dfrac{{{a}}}{{10}}$. The repeating block starts one place later, so it is $\dfrac{{{bc}}}{{990}}$."),
             (Rational(a, 10) + Rational(bc, 1000), fr(Rational(a, 10) + Rational(bc, 1000)), rf"This keeps only the first block, $\dfrac{{{bc}}}{{1000}}$, and drops the rest of the geometric series.")]
    return it("difficult", "10.2", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.2")
def t102_ball(r):
    hh = r.choice([6, 8, 10, 12, 15, 20]); q = r.choice([Rational(1, 2), Rational(2, 3), Rational(3, 4), Rational(3, 5), Rational(4, 5), Rational(1, 3)])
    key = hh + 2 * hh * q / (1 - q)
    stem = (rf"A ball is dropped from a height of ${hh}$ feet. Each time it hits the ground, it rebounds to ${dfr(q)}$ of the height from which it fell. "
            r"What is the total distance, in feet, the ball travels before it comes to rest?")
    why = rf"The ball falls ${hh}$ feet, then makes a rise and a fall of ${hh}\cdot{dfr(q)}$ feet each, then ${hh}\cdot\left({dfr(q)}\right)^{{2}}$ feet each, and so on. The total is ${hh} + 2\left({hh}\cdot{dfr(q)}\right)\cdot\dfrac{{1}}{{1 - {dfr(q)}}} = {dfr(key)}$ feet."
    cands = [(hh / (1 - q), fr(hh / (1 - q)), r"This counts only the downward trips. The ball also travels upward after each bounce."),
             (2 * hh * q / (1 - q), fr(2 * hh * q / (1 - q)), rf"This leaves out the first drop of ${hh}$ feet, which is not followed by a rise."),
             (2 * hh / (1 - q), fr(2 * hh / (1 - q)), r"This counts the first drop twice, as if the ball had also risen to its starting height before the first fall."),
             (hh * q / (1 - q), fr(hh * q / (1 - q)), r"This counts only the rebound heights once. Each rebound is both a rise and a fall.")]
    return it("difficult", "10.2", stem, (fr(key), why), pick(r, key, cands))

@T("10.2")
def t102_two(r):
    a, b = r.choice([1, 2, 3, 4, 5]), r.choice([1, 2, 3, 6, 7])
    p, qq = r.sample([2, 3, 4, 5], 2)
    key = Rational(a, p - 1) + Rational(b, qq - 1)
    stem = rf"What is the sum of the series ${SD(rf'\left(\dfrac{{{a}}}{{{p}^{{n}}}} + \dfrac{{{b}}}{{{qq}^{{n}}}}\right)')}$?"
    why = rf"Each part is geometric with first term at $n = 1$. The first part sums to $\dfrac{{{a}/{p}}}{{1 - 1/{p}}} = {dfr(Rational(a, p - 1))}$ and the second to $\dfrac{{{b}/{qq}}}{{1 - 1/{qq}}} = {dfr(Rational(b, qq - 1))}$. The total is ${dfr(key)}$."
    cands = [(Rational(a * p, p - 1) + Rational(b * qq, qq - 1), fr(Rational(a * p, p - 1) + Rational(b * qq, qq - 1)), r"This starts each geometric series at $n = 0$. The first term is the $n = 1$ term."),
             (Rational(a, p + 1) + Rational(b, qq + 1), fr(Rational(a, p + 1) + Rational(b, qq + 1)), r"This divides by $1 + r$ in each part. The sum is the first term divided by $1 - r$."),
             (Rational(a, 1 - p) + Rational(b, 1 - qq), fr(Rational(a, 1 - p) + Rational(b, 1 - qq)), rf"This uses the base of each denominator, ${p}$ and ${qq}$, as the ratio. Each ratio is the reciprocal of its base, $\dfrac{{1}}{{{p}}}$ and $\dfrac{{1}}{{{qq}}}$."),
             (Rational(a, p - 1) * Rational(b, qq - 1), fr(Rational(a, p - 1) * Rational(b, qq - 1)), r"This multiplies the two sums. The sum of two series adds their sums.")]
    return it("moderate", "10.2", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.2")
def t102_shifted(r):
    p = r.choice([2, 3]); q = r.choice([4, 5, 6, 7, 9]); j = r.choice([1, 2])
    key = Rational(p ** (1 + j), q - p)
    stem = rf"What is the sum of the series ${SD(rf'\dfrac{{{p}^{{n+{j}}}}}{{{q}^{{n}}}}')}$?"
    why = rf"Rewrite the term as ${p}^{{{j}}}\left(\dfrac{{{p}}}{{{q}}}\right)^{{n}}$. The first term is $\dfrac{{{p ** (1 + j)}}}{{{q}}}$ and the ratio is $\dfrac{{{p}}}{{{q}}}$, so the sum is $\dfrac{{{p ** (1 + j)}/{q}}}{{1 - {p}/{q}}} = {dfr(key)}$."
    cands = [(Rational(p ** j, q - p), fr(Rational(p ** j, q - p)), rf"This has only ${p}^{{{j}}}$ in the numerator. The first term is ${p}^{{{1 + j}}}/{q}$, which has one more factor of ${p}$."),
             (Rational(p ** j * q, q - p), fr(Rational(p ** j * q, q - p)), r"This starts the sum at $n = 0$. The series starts at $n = 1$."),
             (Rational(p ** (1 + j), q + p), fr(Rational(p ** (1 + j), q + p)), r"This divides by $1 + r$ instead of $1 - r$."),
             (Rational(p ** (1 + j), q), fr(Rational(p ** (1 + j), q)), r"This is only the first term, with no division by $1 - r$.")]
    return it("moderate", "10.2", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.2")
def t102_find_x(r):
    k = r.choice([1, 2, 3, 4]); S = r.choice([Rational(3, 2), 2, 3, Rational(5, 2), 4, 5, 6, Rational(7, 3)])
    S = sympify(S)
    key = (1 - 1 / S) / k
    kx = "x" if k == 1 else f"{k}x"
    stem = rf"The sum of the series ${SD(rf'x^{{n}}' if k == 1 else rf'({kx})^{{n}}', 0)}$ is ${L(S)}$. What is the value of $x$?"
    why = rf"The sum is $\dfrac{{1}}{{1 - {kx}}} = {dfr(S)}$, so $1 - {kx} = {dfr(1 / S)}$ and ${kx} = {dfr(1 - 1 / S)}$" + ("." if k == 1 else rf", and $x = {dfr(key)}$.")
    cands = [(1 / (k * S), fr(1 / (k * S)), rf"This sets the ratio ${kx}$ equal to $\dfrac{{1}}{{{L(S)}}}$. The sum is $\dfrac{{1}}{{1 - r}}$, not $r$."),
             ((1 + 1 / S) / k, fr((1 + 1 / S) / k), r"This has a sign error. From $1 - r = \dfrac{1}{S}$, the ratio is $r = 1 - \dfrac{1}{S}$."),
             ((S - 1) / k, fr((S - 1) / k), rf"This takes $r = S - 1$. The sum is $\dfrac{{1}}{{1 - r}}$, so $r = 1 - \dfrac{{1}}{{S}}$."),
             ((1 - S) / k, fr((1 - S) / k), r"This solves $1 - r = S$. The sum is $\dfrac{1}{1 - r}$, so $1 - r = \dfrac{1}{S}$.")]
    return it("moderate", "10.2", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.2")
def t102_find_a(r):
    S = r.choice([6, 8, 10, 12, 15, 18, 20, 24]); q = r.choice([Rational(1, 2), Rational(1, 3), Rational(2, 3), Rational(-1, 2), Rational(1, 4), Rational(3, 4), Rational(-1, 3)])
    key = S * (1 - q)
    stem = rf"A geometric series has common ratio ${dfr(q)}$ and sum ${S}$. What is its first term?"
    why = rf"The sum is $\dfrac{{a}}{{1 - r}}$, so $a = {S}\left(1 - \left({dfr(q)}\right)\right) = {dfr(key)}$."
    cands = [(S / (1 - q), fr(S / (1 - q)), r"This divides the sum by $1 - r$. Since $S = \dfrac{a}{1 - r}$, the first term is $S(1 - r)$."),
             (S * (1 + q), fr(S * (1 + q)), r"This uses $1 + r$ instead of $1 - r$."),
             (S * q, fr(S * q), rf"This multiplies the sum by the ratio. The first term is $S(1 - r)$."),
             (S - q, fr(S - q), r"This subtracts the ratio from the sum, which has no basis in the sum formula.")]
    return it("easy", "10.2", D(stem), (fr(key), why), pick(r, key, cands))

# ---------------------------------------------------------------- 10.3 nth term test
def nz_term(r):
    a, b, c, d = r.choice([1, 2, 3, 4, 5]), r.choice([1, 2, 3, 4, 5]), r.choice([1, 2, 3, 4, 5, 6]), r.choice([1, 2, 3, 5, 7])
    kind = r.randrange(9)
    if kind == 0: e = (a * n ** 2 + b) / (c * n ** 2 + d)
    elif kind == 1: e = (a * n + b) / (c * n + d)
    elif kind == 2: e = (a * n ** 2 + b) / (c * n + d)
    elif kind == 3: e = (1 + a / n) ** n
    elif kind == 4: e = cos(a / n)
    elif kind == 5: e = n * sin(a / n)
    elif kind == 6: e = n ** (1 / n)
    elif kind == 7: e = atan(c * n)
    else: e = (n / (n + a)) ** n
    lim = limit(e, n, oo)
    if lim == 0 or lim.has(nan):
        raise Skip("zero")
    return e, 1, lim

def z_term(r):
    a, b, c = r.choice([1, 2, 3, 4, 5]), r.choice([1, 2, 3, 4, 5]), r.choice([1, 2, 3, 5, 7])
    kind = r.randrange(11); s = 1
    if kind == 0: e = 1 / (n + a)
    elif kind == 1: e = n / (n ** 2 + c)
    elif kind == 2: e = (a * n + b) / (n ** 2 + c)
    elif kind == 3: e = log(n) / n
    elif kind == 4: e = n / 2 ** n
    elif kind == 5: e = 1 / sqrt(n)
    elif kind == 6: e = 1 / (n * log(n)); s = 2
    elif kind == 7: e = a / n ** 2
    elif kind == 8: e = sin(a / n)
    elif kind == 9: e = n * exp(-n)
    else: e = (a * n ** 2 + b) / (n ** 3 + c)
    if limit(e, n, oo) != 0:
        raise Skip("nonzero")
    return e, s, 0

def serie(e, s=1):
    return SUM(L(e), s)

@T("10.3")
def t103_which_div(r):
    e, s, lim = nz_term(r)
    ws = []
    for _ in range(12):
        z = z_term(r)
        if all(not same(z[0], w[0]) for w in ws):
            ws.append(z)
        if len(ws) == 3:
            break
    if len(ws) < 3: raise Skip("few")
    stem = "Which of the following series can be shown to diverge by the $n$th term test?"
    lt = L(lim) if lim != oo else r"\infty"
    why = rf"For ${serie(e, s)}$, $\lim_{{n \to \infty}} a_n = {lt} \neq 0$, so the series diverges by the $n$th term test."
    wr = [(serie(z[0], z[1]), rf"For this series the terms ${L(z[0])}$ approach $0$, so the $n$th term test does not show divergence. When the terms approach $0$, the test cannot show that a series converges or diverges.") for z in ws]
    return it("easy", "10.3", stem, (serie(e, s), why), wr)

@T("10.3")
def t103_conclusion(r):
    kind = r.choice(["nz", "z"])
    if kind == "nz":
        e, s, lim = nz_term(r)
    else:
        e, s, lim = z_term(r)
    stem = rf"What does the $n$th term test conclude about the series ${SD(L(e), s)}$?"
    stem = D(stem)
    if kind == "nz":
        lt = L(lim) if lim != oo else r"\infty"
        why = rf"$\lim_{{n \to \infty}} {D(L(e))} = {D(lt)} \neq 0$, so the series diverges."
        key = text_choice("The series diverges.")
        w3 = rf"The series converges to ${D(lt)}$." if lim != oo else "The series converges to $0$."
        wr = [(text_choice("The series converges."), rf"The terms do not approach $0$. A series with $\lim a_n \neq 0$ diverges."),
              (text_choice("The test is inconclusive."), rf"The test is inconclusive only when $\lim a_n = 0$. Here the limit is not $0$, so the series diverges."),
              (text_choice(w3), r"A limit of the terms is not the sum of the series. The terms do not approach $0$, so the series diverges.")]
    else:
        why = rf"$\lim_{{n \to \infty}} {D(L(e))} = 0$, so the $n$th term test is inconclusive. The series may converge or diverge."
        key = text_choice("The test is inconclusive.")
        wr = [(text_choice("The series converges."), r"Terms that approach $0$ do not guarantee convergence. For example, $\sum \dfrac{1}{n}$ diverges."),
              (text_choice("The series diverges."), r"The $n$th term test shows divergence only when the limit of the terms is not $0$. Here the limit is $0$."),
              (text_choice("The series converges to $0$."), r"The limit of the terms is not the sum of the series, and the test does not show convergence.")]
    return it("easy", "10.3", stem, (key, why), wr)

@T("10.3")
def t103_lim_e(r):
    kind = r.choice([1, 2, 3])
    a, b = r.choice([1, 2, 3, 4, 5]), r.choice([1, 2, 3, 4])
    if kind == 1:
        e = (1 + a / n) ** (b * n); ex = a * b
        cands = [(1, "1", r"This takes the base $1 + \dfrac{a}{n}$ to tend to $1$ and so the power to be $1$. The exponent grows, which gives a number other than $1$."),
                 (a, L(E ** a), rf"This ignores the factor ${b}$ in the exponent."),
                 (b, L(E ** b), rf"This uses the exponent's factor ${b}$ and ignores ${a}$ in the base."),
                 (Rational(a, b), L(E ** Rational(a, b)), r"This divides the two constants. The limit uses their product.")]
        cands = [(E ** v if v != 1 else 1, t, w) if t != "1" else (1, t, w) for v, t, w in [(c[0], c[1], c[2]) for c in cands]]
    elif kind == 2:
        if a == b: raise Skip("same")
        e = ((n + a) / (n + b)) ** n; ex = a - b
        cands = [(1, "1", r"The base tends to $1$, but the exponent grows without bound, so the limit is not simply $1$."),
                 (E ** (b - a), L(E ** (b - a)), r"This reverses the signs. The exponent in the limit is $a - b$."),
                 (E ** a, L(E ** a), rf"This ignores ${b}$ in the denominator."),
                 (E ** (a + b), L(E ** (a + b)), r"This adds the constants. The exponent in the limit is their difference.")]
    else:
        e = (1 - a / n) ** (b * n); ex = -a * b
        cands = [(E ** (a * b), L(E ** (a * b)), r"This has the wrong sign in the exponent."),
                 (1, "1", r"The base tends to $1$, but the exponent grows without bound, so the limit is not simply $1$."),
                 (E ** (-a), L(E ** (-a)), rf"This ignores the factor ${b}$ in the exponent."),
                 (E ** (-b), L(E ** (-b)), rf"This uses ${b}$ and ignores ${a}$ in the base.")]
    key = E ** ex
    if kind == 1: pass
    stem = rf"The $n$th term test is applied to $\sum a_n$, where $a_n = {L(e)}$. What is $\lim_{{n \to \infty}} a_n$?"
    why = {1: rf"Write $\left(1 + \dfrac{{{a}}}{{n}}\right)^{{{b}n}} = \left[\left(1 + \dfrac{{{a}}}{{n}}\right)^{{n}}\right]^{{{b}}} \to \left(e^{{{a}}}\right)^{{{b}}} = {L(key)}$.",
           2: rf"Write $\dfrac{{n+{a}}}{{n+{b}}} = 1 + \dfrac{{{a - b}}}{{n+{b}}}$. Then $\left(1 + \dfrac{{{a - b}}}{{n+{b}}}\right)^{{n}} \to e^{{{a - b}}}$.",
           3: rf"Write $\left(1 - \dfrac{{{a}}}{{n}}\right)^{{{b}n}} = \left[\left(1 - \dfrac{{{a}}}{{n}}\right)^{{n}}\right]^{{{b}}} \to \left(e^{{-{a}}}\right)^{{{b}}} = {L(key)}$."}[kind] + " The limit is not $0$, so the series diverges by the $n$th term test."
    # normalise candidates to (value, tex, why)
    cs = []
    for c in cands:
        v = c[0]; t = c[1]
        cs.append((v, t if t != "1" else "1", c[2]))
    return it("moderate", "10.3", D(stem), (L(key), why), pick(r, key, cs))

@T("10.3", max=6)
def t103_concept(r):
    form = r.choice([1, 2, 3])
    if form == 1:
        stem = r"A series $\sum a_n$ has $\lim_{n \to \infty} a_n = 0$. Which statement must be true?"
        key = text_choice("The $n$th term test does not determine whether the series converges.")
        why = r"Terms that approach $0$ are necessary for convergence but not sufficient. Both $\sum \dfrac{1}{n}$ and $\sum \dfrac{1}{n^{2}}$ have terms that approach $0$, and one diverges while the other converges."
        wr = [(text_choice("The series converges."), r"The harmonic series $\sum \dfrac{1}{n}$ has terms that approach $0$ and still diverges."),
              (text_choice("The series diverges."), r"The series $\sum \dfrac{1}{n^{2}}$ has terms that approach $0$ and converges."),
              (text_choice("The series converges to $0$."), r"The limit of the terms is not the sum of the series.")]
    elif form == 2:
        stem = r"The series $\sum_{n=1}^{\infty} a_n$ converges. Which statement must be true?"
        key = text_choice(r"$\lim_{n \to \infty} a_n = 0$")
        why = r"If a series converges, its terms must approach $0$. This is the $n$th term test written as its contrapositive."
        wr = [(text_choice(r"$\sum_{n=1}^{\infty} |a_n|$ converges."), r"A conditionally convergent series such as $\sum \dfrac{(-1)^{n}}{n}$ converges while $\sum |a_n|$ diverges."),
              (text_choice(r"$a_n$ is a decreasing sequence."), r"A convergent series need not have decreasing terms. The terms of $\sum \dfrac{(-1)^{n}}{n^{2}}$ alternate in sign."),
              (text_choice(r"$\sum_{n=1}^{\infty} a_n = 0$"), r"A convergent series can have any finite sum. Only its terms must approach $0$.")]
    else:
        Lv = r.choice([1, 2, 3, 5, Rational(1, 2), Rational(3, 4), 10, -2])
        Ls = L(sympify(Lv))
        stem = rf"A sequence $a_n$ satisfies $\lim_{{n \to \infty}} a_n = {Ls}$. Which statement about $\sum_{{n=1}}^{{\infty}} a_n$ must be true?"
        key = text_choice("The series diverges.")
        why = rf"The terms approach ${Ls}$, not $0$, so the series diverges by the $n$th term test."
        wr = [(text_choice(rf"The series converges to ${Ls}$."), r"The limit of the terms is not the sum of the series, and the terms must approach $0$ for convergence."),
              (text_choice("The series converges, because the terms have a limit."), r"Having a limit is not enough. The terms of a convergent series must have limit $0$."),
              (text_choice("The $n$th term test is inconclusive."), rf"The test is inconclusive only when the limit is $0$. Here the limit is ${Ls}$.")]
    return it("easy", "10.3", D(stem), (key, why), wr)

@T("10.3")
def t103_param(r):
    m = r.choice([2, 3, 4]); c = r.choice([1, 2, 3, 5]); d = r.choice([1, 2, 3, 5])
    stem = rf"For which real values of $p$ does the $n$th term test show that the series ${SD(rf'\dfrac{{n^{{p}}}}{{{c if c > 1 else ""}n^{{{m}}} + {d}}}')}$ diverges?"
    key = rf"p \ge {m}"
    why = rf"If $p = {m}$, the terms approach $\dfrac{{1}}{{{c}}}$. If $p > {m}$, the terms grow without bound. Either way the limit is not $0$. If $p < {m}$, the terms approach $0$ and the test shows nothing. So $p \ge {m}$."
    cands = [(f"p>{m}", rf"p > {m}", rf"This leaves out $p = {m}$. For $p = {m}$ the limit is $\dfrac{{1}}{{{c}}}$, which is not $0$, so the test shows divergence."),
             (f"p<{m}", rf"p < {m}", r"For these values the terms approach $0$, so the test does not show divergence. The inequality is reversed."),
             (f"p>={m - 1}", rf"p \ge {m - 1}", rf"For $p = {m - 1}$ the terms behave like $\dfrac{{1}}{{n}}$ and approach $0$, so the test does not show divergence."),
             (f"p>=1", r"p \ge 1", rf"For $1 \le p < {m}$ the terms approach $0$, so the test does not show divergence.")]
    return it("moderate", "10.3", D(stem), (key, why), pick(r, f"p>={m}", cands))


# ---------------------------------------------------------------- 10.4 integral test
def ptex(q, v="n"):
    """Denominator LaTeX for v^q."""
    q = sympify(q)
    if q == 1:
        return v
    if q.q == 2:
        return rf"\sqrt{{{v}}}" if q.p == 1 else rf"\sqrt{{{v}^{{{q.p}}}}}"
    if q.q == 3:
        return rf"\sqrt[3]{{{v}}}" if q.p == 1 else rf"\sqrt[3]{{{v}^{{{q.p}}}}}"
    return rf"{v}^{{{L(q)}}}"

def fam104(r, conv):
    """A positive, decreasing, continuous term for the integral test: (term in n, term in x, start, converges, integral value or None)."""
    for _ in range(40):
        k = r.choice("AABCDEFI")
        if k == "A":
            a = r.choice([0, 1, 2, 3])
            q = r.choice([Rational(3, 2), 2, 3, Rational(5, 2), Rational(4, 3)] if conv else [1, Rational(1, 2), Rational(2, 3), Rational(3, 4), Rational(1, 3)])
            q = sympify(q)
            f = lambda v: rf"\dfrac{{1}}{{{ptex(q, v) if a == 0 else (rf'{v}+{a}' if q == 1 else rf'({v}+{a})^{{{L(q)}}}')}}}"
            return f("n"), f("x"), 1, conv, (Integer(1 + a) ** (1 - q) / (q - 1)) if conv else None
        if k == "B":
            a = r.choice([1, 2, 3, 4, 5]); q = r.choice([Rational(3, 2), 2, 3] if conv else [1, Rational(1, 2)]); q = sympify(q)
            f = lambda v: rf"\dfrac{{{v}}}{{({v}^{{2}}+{a})^{{{L(q)}}}}}" if q != 1 else rf"\dfrac{{{v}}}{{{v}^{{2}}+{a}}}"
            return f("n"), f("x"), 1, conv, (Integer(1 + a) ** (1 - q) / (2 * (q - 1))) if conv else None
        if k == "C":
            q = r.choice([2, 3, Rational(3, 2)] if conv else [1, Rational(1, 2), Rational(2, 3)]); q = sympify(q)
            f = lambda v: rf"\dfrac{{1}}{{{v}\ln {v}}}" if q == 1 else rf"\dfrac{{1}}{{{v}(\ln {v})^{{{L(q)}}}}}"
            return f("n"), f("x"), 2, conv, (log(2) ** (1 - q) / (q - 1)) if conv else None
        if k == "D" and conv:
            a = r.choice([1, 2, 3]); f = lambda v: rf"e^{{-{a}{v}}}" if a > 1 else rf"e^{{-{v}}}"
            return f("n"), f("x"), 1, True, exp(-a) / a
        if k == "E" and conv:
            f = r.choice([(lambda v: rf"{v}e^{{-{v}}}", 2 / E), (lambda v: rf"{v}e^{{-{v}^{{2}}}}", 1 / (2 * E))])
            return f[0]("n"), f[0]("x"), 1, True, f[1]
        if k == "F" and conv:
            b = r.choice([1, 2, 3]); f = lambda v: rf"\dfrac{{1}}{{{v}^{{2}}+{b * b}}}"
            return f("n"), f("x"), 1, True, (pi / 2 - atan(Rational(1, b))) / b
        if k == "I":
            q = r.choice([2] if conv else [1]); f = lambda v: rf"\dfrac{{\ln {v}}}{{{v}^{{2}}}}" if q == 2 else rf"\dfrac{{\ln {v}}}{{{v}}}"
            return f("n"), f("x"), 3, conv, ((log(3) + 1) / 3) if conv else None
    raise Skip("no family")

def why104(fm):
    tn, fx, s, conv, val = fm
    if conv:
        return rf"The terms are positive, continuous and decreasing from $n = {s}$ on, and $\displaystyle\int_{{{s}}}^{{\infty}} {fx}\,dx = {L(val)}$ is finite, so the series converges by the integral test."
    return rf"The terms are positive, continuous and decreasing from $n = {s}$ on, and $\displaystyle\int_{{{s}}}^{{\infty}} {fx}\,dx$ diverges, so the series diverges by the integral test."

def why104_wrong(fm, conv_claim):
    tn, fx, s, conv, val = fm
    if conv:
        return rf"The integral $\displaystyle\int_{{{s}}}^{{\infty}} {fx}\,dx = {L(val)}$ is finite, so by the integral test this series converges."
    return rf"The integral $\displaystyle\int_{{{s}}}^{{\infty}} {fx}\,dx$ diverges, so by the integral test this series diverges."

@T("10.4")
def t104_which_conv(r):
    k = fam104(r, True); ws = []
    for _ in range(15):
        w = fam104(r, False)
        if all(w[0] != v[0] for v in ws): ws.append(w)
        if len(ws) == 3: break
    if len(ws) < 3: raise Skip("few")
    stem = "Which of the following series converges by the integral test?"
    return it("moderate", "10.4", stem, (SUM(k[0], k[2]), why104(k)), [(SUM(w[0], w[2]), why104_wrong(w, False)) for w in ws])

@T("10.4")
def t104_which_div(r):
    k = fam104(r, False); ws = []
    for _ in range(15):
        w = fam104(r, True)
        if all(w[0] != v[0] for v in ws): ws.append(w)
        if len(ws) == 3: break
    if len(ws) < 3: raise Skip("few")
    stem = "Which of the following series diverges by the integral test?"
    return it("moderate", "10.4", stem, (SUM(k[0], k[2]), why104(k)), [(SUM(w[0], w[2]), why104_wrong(w, True)) for w in ws])

@T("10.4")
def t104_setup(r):
    fm = fam104(r, r.choice([True, False])); tn, fx, s, conv, val = fm
    stem = rf"The integral test is applied to the series ${SD(tn, s)}$. Which improper integral is used?"
    key = rf"\int_{{{s}}}^{{\infty}} {fx}\,dx"
    lows = [v for v in [s + 1, s + 2, s - 1, 0, 1] if v != s and v >= 0]
    lows = list(dict.fromkeys(lows))
    wr = []
    for v in r.sample(lows, 3):
        wr.append((rf"\int_{{{v}}}^{{\infty}} {fx}\,dx", rf"The series starts at $n = {s}$, so the integral starts at $x = {s}$, not $x = {v}$."))
    return it("easy", "10.4", stem, (key, rf"The integral test compares the series with $\int_{{{s}}}^{{\infty}} f(x)\,dx$, where $f(n)$ is the general term and ${s}$ is the first index. Here $f(x) = {fx}$."), wr)

@T("10.4")
def t104_val_exp(r):
    a = r.choice([1, 2, 3, 4, 5]); s = r.choice([0, 1, 2])
    f = rf"e^{{-{a}x}}" if a > 1 else r"e^{-x}"
    key = exp(-a * s) / a
    stem = rf"What is the value of $\displaystyle\int_{{{s}}}^{{\infty}} {f}\,dx$?"
    why = rf"$\displaystyle\int_{{{s}}}^{{\infty}} {f}\,dx = \lim_{{b \to \infty}} \left[-\dfrac{{1}}{{{a}}}e^{{-{a}x}}\right]_{{{s}}}^{{b}} = {L(key)}$."
    cands = [(exp(-a * s), L(exp(-a * s)), rf"This leaves out the factor $\dfrac{{1}}{{{a}}}$ in the antiderivative."),
             (-exp(-a * s) / a, L(-exp(-a * s) / a), r"This has the wrong sign. The upper limit contributes $0$, so the value is $0$ minus the antiderivative at the lower limit, which is positive."),
             (a * exp(-a * s), L(a * exp(-a * s)), rf"This multiplies by ${a}$ instead of dividing."),
             (exp(-a * (s + 1)) / a, L(exp(-a * (s + 1)) / a), rf"This uses the lower limit ${s + 1}$ instead of ${s}$.")]
    return it("easy", "10.4", stem, (L(key), why), pick(r, key, cands))

@T("10.4")
def t104_val_pow(r):
    a = r.choice([1, 2, 3, 4, 5]); q = sympify(r.choice([Rational(3, 2), 2, 3, Rational(5, 2)]))
    key = Integer(1 + a) ** (1 - q) / (2 * (q - 1))
    stem = rf"What is the value of $\displaystyle\int_{{1}}^{{\infty}} \dfrac{{x}}{{(x^{{2}}+{a})^{{{L(q)}}}}}\,dx$?"
    why = rf"Let $u = x^{{2}}+{a}$. Then $\displaystyle\int_{{1}}^{{\infty}} \dfrac{{x}}{{(x^{{2}}+{a})^{{{L(q)}}}}}\,dx = \dfrac{{1}}{{2}}\int_{{{1 + a}}}^{{\infty}} u^{{-{L(q)}}}\,du = \dfrac{{1}}{{2}}\cdot\dfrac{{{1 + a}^{{{L(1 - q)}}}}}{{{L(q - 1)}}} = {L(key)}$."
    cands = [(Integer(1 + a) ** (1 - q) / (q - 1), L(Integer(1 + a) ** (1 - q) / (q - 1)), r"This leaves out the factor $\dfrac{1}{2}$ from $du = 2x\,dx$."),
             (Integer(a) ** (1 - q) / (2 * (q - 1)), L(Integer(a) ** (1 - q) / (2 * (q - 1))), rf"This uses the lower limit $x = 0$, which gives $u = {a}$. The lower limit is $x = 1$, which gives $u = {1 + a}$."),
             (Integer(1 + a) ** (1 - q) / 2, L(Integer(1 + a) ** (1 - q) / 2), rf"This leaves out the division by the new exponent ${L(1 - q)}$ in the antiderivative."),
             (-Integer(1 + a) ** (1 - q) / (2 * (q - 1)), L(-Integer(1 + a) ** (1 - q) / (2 * (q - 1))), r"This has the wrong sign. The upper limit contributes $0$, so the value is the negative of the antiderivative at the lower limit, which is positive here."),
             (Integer(1 + a) ** (-q) / (2 * q), L(Integer(1 + a) ** (-q) / (2 * q)), rf"This uses the exponent ${L(-q - 1)}$ in the antiderivative instead of ${L(1 - q)}$.")]
    return it("difficult", "10.4", D(stem), (L(key), why), pick(r, key, cands))

@T("10.4")
def t104_val_ln(r):
    q = sympify(r.choice([2, 3, Rational(3, 2), 4])); s = r.choice([2, 3])
    key = log(s) ** (1 - q) / (q - 1)
    stem = rf"What is the value of $\displaystyle\int_{{{s}}}^{{\infty}} \dfrac{{1}}{{x(\ln x)^{{{L(q)}}}}}\,dx$?"
    why = rf"Let $u = \ln x$. Then the integral is $\displaystyle\int_{{\ln {s}}}^{{\infty}} u^{{-{L(q)}}}\,du = \dfrac{{(\ln {s})^{{{L(1 - q)}}}}}{{{L(q - 1)}}} = {L(key)}$."
    cands = [(log(s) ** (1 - q), L(log(s) ** (1 - q)), rf"This leaves out the division by ${L(q - 1)}$ in the antiderivative."),
             (log(s) ** (-q) / q, L(log(s) ** (-q) / q), r"This lowers the exponent instead of raising it when integrating."),
             (-log(s) ** (1 - q) / (q - 1), L(-log(s) ** (1 - q) / (q - 1)), r"This has the wrong sign. The upper limit contributes $0$, so the value is the negative of the antiderivative at the lower limit."),
             (s ** (1 - q) / (q - 1), L(Integer(s) ** (1 - q) / (q - 1)), rf"This substitutes $x = {s}$ instead of $u = \ln {s}$ into the antiderivative.")]
    return it("difficult", "10.4", D(stem), (L(key), why), pick(r, key, cands))

@T("10.4", max=3)
def t104_val_atan(r):
    b = r.choice([1, 2, 3, 4]); s = r.choice([1, 2])
    key = (pi / 2 - atan(Rational(s, b))) / b
    stem = rf"What is the value of $\displaystyle\int_{{{s}}}^{{\infty}} \dfrac{{1}}{{x^{{2}}+{b * b}}}\,dx$?"
    why = rf"An antiderivative is $\dfrac{{1}}{{{b}}}\arctan\dfrac{{x}}{{{b}}}$, so the value is $\dfrac{{1}}{{{b}}}\left(\dfrac{{\pi}}{{2}} - \arctan{dfr(Rational(s, b))}\right) = {L(key)}$."
    cands = [(pi / (2 * b), L(pi / (2 * b)), r"This is the integral from $x = 0$, not from the given lower limit."),
             (pi / 2 - atan(Rational(s, b)), L(pi / 2 - atan(Rational(s, b))), rf"This leaves out the factor $\dfrac{{1}}{{{b}}}$ in the antiderivative."),
             (atan(Rational(s, b)) / b, L(atan(Rational(s, b)) / b), r"This is the integral from $0$ to the lower limit, not from the lower limit to $\infty$."),
             ((pi / 2 - atan(Rational(s, b))) * b, L((pi / 2 - atan(Rational(s, b))) * b), rf"This multiplies by ${b}$ instead of dividing by it.")]
    return it("moderate", "10.4", D(stem), (L(key), why), pick(r, key, cands))

NA104 = [(r"\sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}}{\sqrt{n}}", r"its terms alternate in sign, so they are not positive"),
         (r"\sum_{n=1}^{\infty} \dfrac{\sin n}{n}", r"its terms change sign, so they are not all positive"),
         (r"\sum_{n=1}^{\infty} \dfrac{3 + \sin n}{n^{2}}", r"its terms are positive but not decreasing, because $3 + \sin x$ oscillates"),
         (r"\sum_{n=1}^{\infty} \dfrac{\cos(n\pi)}{n^{2}}", r"its terms alternate in sign, so they are not positive"),
         (r"\sum_{n=1}^{\infty} \dfrac{1 + \cos n}{n^{2}}", r"its terms are not all decreasing, because $1 + \cos x$ oscillates"),
         (r"\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{n}", r"its terms alternate in sign, so they are not positive"),
         (r"\sum_{n=1}^{\infty} \dfrac{\cos n}{n^{2}}", r"its terms change sign, so they are not all positive"),
         (r"\sum_{n=1}^{\infty} \dfrac{2 + \sin n}{n^{2}}", r"its terms are positive but not decreasing, because $2 + \sin x$ oscillates"),
         (r"\sum_{n=1}^{\infty} \dfrac{(-1)^{n}}{n^{2}+1}", r"its terms alternate in sign, so they are not positive"),
         (r"\sum_{n=1}^{\infty} \dfrac{2 + \cos n}{n}", r"its terms are positive but not decreasing, because $2 + \cos x$ oscillates"),
         (r"\sum_{n=1}^{\infty} \dfrac{\sin n}{n^{3}}", r"its terms change sign, so they are not all positive")]

@T("10.4")
def t104_not_applicable(r):
    na = r.choice(NA104); ws = []
    for _ in range(15):
        w = fam104(r, r.choice([True, False]))
        if all(w[0] != v[0] for v in ws): ws.append(w)
        if len(ws) == 3: break
    if len(ws) < 3: raise Skip("few")
    stem = "For which of the following series is the integral test not applicable?"
    why = rf"The integral test requires terms that are positive, continuous and decreasing. This series fails because {na[1]}."
    wr = [(SUM(w[0], w[2]), rf"The terms are positive, continuous and decreasing from $n = {w[2]}$ on, so the integral test applies to this series.") for w in ws]
    return it("moderate", "10.4", stem, (na[0], why), wr)

@T("10.4")
def t104_inequality(r):
    a = r.choice([1, 2, 3, 4, 5, 6])
    f = r"f(x)"
    I = lambda lo: rf"\int_{{{lo}}}^{{\infty}} f(x)\,dx"
    Sg = rf"\sum_{{n={a}}}^{{\infty}} f(n)"
    key = rf"{I(a)} \le {Sg} \le {I(a - 1 if a > 1 else 0)}"
    lo2 = a - 1 if a > 1 else 0
    stem = rf"Let $f$ be positive, continuous and decreasing on $[{lo2}, \infty)$, and suppose $\displaystyle\int_{{{lo2}}}^{{\infty}} f(x)\,dx$ converges. Which inequality must be true?"
    why = rf"Rectangles with right edges at integers lie under the curve, so $\sum_{{n={a + 1}}}^{{\infty}} f(n) \le {I(a)}$. Rectangles with left edges at integers lie above the curve, so $\sum_{{n={a}}}^{{\infty}} f(n) \ge {I(a)}$. Also $\sum_{{n={a}}}^{{\infty}} f(n) \le {I(lo2)}$ because $f$ is decreasing."
    cands = [(rf"{I(lo2)} \le {Sg} \le {I(a)}", rf"{I(lo2)} \le {Sg} \le {I(a)}", rf"This reverses the bounds. The integral from ${a}$ is the smaller one, since $f$ is positive."),
             (rf"{I(a + 1)} \le {Sg} \le {I(a)}", rf"{I(a + 1)} \le {Sg} \le {I(a)}", rf"The sum is at least ${I(a)}$, so it cannot be at most that integral. The upper bound should start at ${lo2}$."),
             (rf"{I(a)} \le {Sg} \le {I(a + 1)}", rf"{I(a)} \le {Sg} \le {I(a + 1)}", rf"The integral from ${a + 1}$ is smaller than the integral from ${a}$, so this upper bound is less than the lower bound."),
             (rf"{Sg} \le {I(a)}", rf"{Sg} \le {I(a)}", rf"The sum starting at $n = {a}$ includes the term $f({a})$, so it is at least ${I(a)}$, not at most it.")]
    return it("difficult", "10.4", D(stem), (key, why), pick(r, key, cands))

@T("10.4")
def t104_upper(r):
    p = sympify(r.choice([2, 3, Rational(3, 2), 4, Rational(5, 2)])); N = r.choice([2, 3, 4])
    key = Integer(N - 1) ** (1 - p) / (p - 1)
    stem = rf"Which of the following is greater than or equal to $\displaystyle\sum_{{n={N}}}^{{\infty}} \dfrac{{1}}{{n^{{{L(p)}}}}}$?"
    stem = D(stem)
    why = rf"Since $\dfrac{{1}}{{x^{{{L(p)}}}}}$ is positive and decreasing, $\displaystyle\sum_{{n={N}}}^{{\infty}} \dfrac{{1}}{{n^{{{L(p)}}}}} \le \int_{{{N - 1}}}^{{\infty}} \dfrac{{1}}{{x^{{{L(p)}}}}}\,dx = {L(key)}$."
    I = lambda lo: Integer(lo) ** (1 - p) / (p - 1)
    cands = [(I(N), L(I(N)), rf"This is $\displaystyle\int_{{{N}}}^{{\infty}} \dfrac{{1}}{{x^{{{L(p)}}}}}\,dx$, which is less than the sum, because the first term ${L(Integer(N) ** (-p))}$ lies above the curve."),
             (I(N + 1), L(I(N + 1)), rf"This is $\displaystyle\int_{{{N + 1}}}^{{\infty}} \dfrac{{1}}{{x^{{{L(p)}}}}}\,dx$, which is less than the sum."),
             (Integer(N) ** (-p), L(Integer(N) ** (-p)), r"This is only the first term of the series, which is less than the whole sum."),
             (I(N + 2), L(I(N + 2)), rf"This is $\displaystyle\int_{{{N + 2}}}^{{\infty}} \dfrac{{1}}{{x^{{{L(p)}}}}}\,dx$, which is less than the sum.")]
    return it("difficult", "10.4", stem, (L(key), why), pick(r, key, cands))

@T("10.4", max=6)
def t104_conclude(r):
    kind = r.choice(["conv", "div"])
    ft = r.choice([(r"\dfrac{1}{x^{2}}", 1), (r"\dfrac{1}{x\ln x}", 2), (r"\dfrac{1}{\sqrt{x+1}}", 1), (r"\dfrac{x}{x^{2}+1}", 1)])
    if kind == "conv":
        V = r.choice([Rational(3, 2), 2, 4, Rational(5, 3), pi / 4, 1 / E, log(5), Rational(7, 2)])
        Vs = L(V)
        stem = rf"Let $f$ be positive, continuous and decreasing on $[1, \infty)$, and suppose $\displaystyle\int_{{1}}^{{\infty}} f(x)\,dx = {Vs}$. Which statement about $\displaystyle\sum_{{n=1}}^{{\infty}} f(n)$ must be true?"
        key = text_choice("The series converges, but its sum is not necessarily $" + Vs + "$.")
        why = rf"The integral is finite, so the series converges by the integral test. The sum of the series is generally not equal to the value of the integral. It is at least $\displaystyle\int_{{1}}^{{\infty}} f(x)\,dx$ and at most the integral plus $f(1)$."
        wr = [(text_choice(rf"The series converges to ${Vs}$."), r"The integral test shows convergence only. The integral and the sum are different numbers in general."),
              (text_choice("The series diverges."), r"A finite value of the improper integral means the series converges."),
              (text_choice("The integral test is inconclusive."), r"The integral test is conclusive here. A convergent integral for a positive, decreasing $f$ means the series converges.")]
    else:
        stem = r"Let $f$ be positive, continuous and decreasing on $[1, \infty)$, and suppose $\displaystyle\int_{1}^{\infty} f(x)\,dx$ diverges. Which statement about $\displaystyle\sum_{n=1}^{\infty} f(n)$ must be true?"
        key = text_choice("The series diverges.")
        why = r"For a positive, decreasing function, the series and the integral converge or diverge together. The integral diverges, so the series diverges."
        wr = [(text_choice("The series converges, because $f(n) \\to 0$ for a decreasing $f$."), r"A decreasing function need not give a convergent series. The series and the integral behave alike."),
              (text_choice("The series converges, because the terms are positive."), r"Positive terms do not guarantee convergence. The series and the integral behave alike."),
              (text_choice("The integral test is inconclusive."), r"The integral test is conclusive here. A divergent integral for a positive, decreasing $f$ means the series diverges.")]
    return it("easy", "10.4", D(stem), (key, why), wr)

@T("10.4")
def t104_calc(r):
    a = r.choice([2, 3, 5, 6, 7, 10]); s = r.choice([1, 2])
    sa = math.sqrt(a)
    key = (math.pi / 2 - math.atan(s / sa)) / sa
    stem = rf"What is the value of $\displaystyle\int_{{{s}}}^{{\infty}} \dfrac{{1}}{{x^{{2}}+{a}}}\,dx$? Give the value to three decimal places."
    why = rf"$\displaystyle\int_{{{s}}}^{{\infty}} \dfrac{{1}}{{x^{{2}}+{a}}}\,dx = \dfrac{{1}}{{\sqrt{{{a}}}}}\left(\dfrac{{\pi}}{{2}} - \arctan\dfrac{{{s}}}{{\sqrt{{{a}}}}}\right) \approx {dec(key)}$."
    cands = [(dec(math.pi / (2 * sa)), dec(math.pi / (2 * sa)), r"This is the integral from $0$ to $\infty$."),
             (dec(math.pi / 2 - math.atan(s / sa)), dec(math.pi / 2 - math.atan(s / sa)), rf"This leaves out the factor $\dfrac{{1}}{{\sqrt{{{a}}}}}$ in the antiderivative."),
             (dec(math.atan(s / sa) / sa), dec(math.atan(s / sa) / sa), r"This is the integral from $0$ to the lower limit, not from the lower limit to $\infty$."),
             (dec((math.pi / 2 - math.atan(s / a)) / a), dec((math.pi / 2 - math.atan(s / a)) / a), rf"This uses ${a}$ in place of $\sqrt{{{a}}}$ in the antiderivative.")]
    return it("moderate", "10.4", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

# ---------------------------------------------------------------- 10.5 harmonic series and p-series
pp = Symbol("p", real=True)

@T("10.5")
def t105_param(r):
    a = r.choice([1, 2, 3, 4]); b = r.choice([0, 1, 2, 3])
    ex = L(a * pp - b)
    stem = rf"For which values of $p$ does the series ${SD(rf'\dfrac{{1}}{{n^{{{ex}}}}}')}$ converge?"
    thr = Rational(b + 1, a)
    key = rf"p > {fr(thr)}"
    why = rf"This is a $p$-series with exponent ${ex}$, which converges when ${ex} > 1$. That gives ${a if a > 1 else ""}p > {b + 1}$, so $p > {dfr(thr)}$."
    cands = [(f"ge{thr}", rf"p \ge {fr(thr)}", rf"This includes $p = {fr(thr)}$, where the exponent is $1$ and the series is the harmonic series, which diverges."),
             (f"f{Rational(1, a)}", rf"p > {fr(Rational(1, a))}", rf"This leaves out the subtraction of ${b}$ in the exponent. The condition is ${ex} > 1$."),
             (f"r{thr}", rf"p < {fr(thr)}", r"This reverses the inequality. A $p$-series converges for exponents greater than $1$."),
             (f"s{Rational(b - 1, a)}", rf"p > {fr(Rational(b - 1, a))}", rf"This solves ${ex} > -1$ instead of ${ex} > 1$."),
             (f"t{Rational(-b + 1, a)}", rf"p > {fr(Rational(1 - b, a))}", rf"This adds ${b}$ to the exponent instead of subtracting it.")]
    return it("moderate", "10.5", D(stem), (key, why), pick(r, f"p>{thr}", [(c[0], c[1], c[2]) for c in cands]))

def pterm(q, c=1):
    den = ptex(q)
    return rf"\dfrac{{{c}}}{{{den}}}"

@T("10.5")
def t105_which_conv(r):
    convq = [Rational(3, 2), 2, Rational(5, 3), Rational(5, 2), 3, 4, Rational(4, 3), Rational(7, 4), Rational(9, 2)]
    divq = [1, Rational(1, 2), Rational(1, 3), Rational(2, 3), Rational(3, 4), Rational(4, 5), Rational(1, 4)]
    want_conv = r.choice([True, False])
    cs = [r.choice([1, 1, 2, 3, 5]) for _ in range(4)]
    if want_conv:
        k = r.choice(convq); ws = r.sample(divq, 3)
        stem = "Which of the following series converges?"
    else:
        k = r.choice(divq); ws = r.sample(convq, 3)
        stem = "Which of the following series diverges?"
    qs = [k] + ws
    if len(set(qs)) < 4: raise Skip("same")
    tex = [SUM(pterm(q, c)) for q, c in zip(qs, cs)]
    if len(set(tex)) < 4: raise Skip("same")
    def why(q, c, kc):
        base = rf"This is a constant multiple of the $p$-series with $p = {fr(q)}$." if c != 1 else rf"This is a $p$-series with $p = {fr(q)}$."
        return base + (r" Since $p > 1$, it converges." if q > 1 else r" Since $p \le 1$, it diverges.")
    key = (tex[0], why(qs[0], cs[0], True))
    wr = [(tex[i], why(qs[i], cs[i], False)) for i in (1, 2, 3)]
    return it("easy", "10.5", stem, key, wr)

@T("10.5")
def t105_verdict(r):
    q = r.choice([Rational(1, 2), 1, Rational(2, 3), Rational(3, 4), Rational(1, 3), Rational(5, 4), Rational(3, 2), 2, Rational(5, 3), 3, Rational(7, 3)])
    q = sympify(q); s = r.choice([1, 1, 2, 3])
    stem = rf"Which statement about the series ${SD(pterm(q), s)}$ is true?"
    pq = fr(q)
    if q > 1:
        key = text_choice(rf"The series converges, because it is a $p$-series with $p = {pq} > 1$.")
        why = rf"A $p$-series converges when $p > 1$. Here $p = {dfr(q)}$. Changing the starting index does not change convergence."
        wr = [(text_choice(rf"The series diverges, because it is a $p$-series with $p = {pq}$."), r"A $p$-series diverges only when $p \le 1$."),
              (text_choice(r"The test is inconclusive, because $\lim_{n \to \infty} a_n = 0$."), r"The $p$-series test is conclusive for every $p$. The $n$th term test is the one that is inconclusive here."),
              (text_choice(rf"The series converges to $0$, because $\lim_{{n \to \infty}} a_n = 0$."), r"The limit of the terms is not the sum of the series.")]
    else:
        key = text_choice(rf"The series diverges, because it is a $p$-series with $p = {pq} \le 1$.")
        why = rf"A $p$-series diverges when $p \le 1$. Here $p = {dfr(q)}$, even though the terms approach $0$."
        wr = [(text_choice(rf"The series converges, because $\lim_{{n \to \infty}} a_n = 0$."), r"Terms that approach $0$ do not guarantee convergence. The harmonic series is the standard example."),
              (text_choice(rf"The series converges, because $p = {pq} > 0$."), r"A $p$-series needs $p > 1$ to converge, not just $p > 0$."),
              (text_choice(rf"The series converges to $0$."), r"The limit of the terms is not the sum of the series.")]
    return it("easy", "10.5", D(stem), (key, why), wr)

@T("10.5")
def t105_k(r):
    m = sympify(r.choice([1, 2, 3, Rational(1, 2), Rational(3, 2), 4]))
    num_t = rf"n^{{{L(m)}}}" if m != 1 else "n"
    if m == Rational(1, 2): num_t = r"\sqrt{n}"
    stem = rf"For which values of $k$ does the series ${SD(rf'\dfrac{{{num_t}}}{{n^{{k}}}}')}$ converge?"
    thr = m + 1
    key = rf"k > {L(thr)}"
    why = rf"The term simplifies to $\dfrac{{1}}{{n^{{k - {L(m)}}}}}$, a $p$-series with $p = k - {L(m)}$. It converges when $k - {L(m)} > 1$, that is, $k > {L(thr)}$."
    cands = [(f"a{m}", rf"k > {L(m)}", rf"This requires only $k > {L(m)}$, which makes the exponent $k - {L(m)}$ positive. A $p$-series needs $p > 1$."),
             (f"b{thr}", rf"k \ge {L(thr)}", rf"This includes $k = {L(thr)}$, where the exponent is $1$ and the series is harmonic, which diverges."),
             (f"c{m - 1}", rf"k > {L(m - 1)}", rf"This subtracts ${L(1)}$ instead of adding it. The exponent $k - {L(m)}$ must exceed $1$."),
             (f"d1", r"k > 1", rf"This ignores the factor $n^{{{L(m)}}}$ in the numerator, which changes the exponent to $k - {L(m)}$.")]
    return it("moderate", "10.5", D(stem), (key, why), pick(r, key, [(c[1], c[1], c[2]) for c in cands]))

@T("10.5")
def t105_two(r):
    p1, p2 = r.sample([Rational(1, 2), 1, Rational(3, 2), 2, 3, Rational(5, 2), Rational(4, 3), Rational(2, 3)], 2)
    op = r.choice(["+", "-"])
    both = p1 > 1 and p2 > 1
    t = lambda q: rf"\dfrac{{1}}{{{ptex(q)}}}"
    # build four series with different pairs; exactly one has both exponents above 1
    good = r.sample([Rational(3, 2), 2, 3, Rational(5, 2), Rational(4, 3)], 2)
    bad = [[1, r.choice([2, 3])], [Rational(1, 2), 2], [Rational(2, 3), r.choice([Rational(3, 2), 3])]]
    op = r.choice(["+", "-"])
    pairs = [good] + bad
    tex = [SUM(rf"\left({t(a)} {op} {t(b)}\right)") for a, b in pairs]
    if len(set(tex)) < 4: raise Skip("same")
    stem = "Which of the following series converges?"
    def w(a, b):
        lo = [q for q in (a, b) if q <= 1][0]
        return rf"This is the sum of two $p$-series, and the one with $p = {fr(lo)}$ diverges. A series made from a convergent series and a divergent one diverges."
    key = (tex[0], rf"Both $p$-series, with $p = {fr(good[0])}$ and $p = {fr(good[1])}$, converge, so their {'sum' if op == '+' else 'difference'} converges.")
    return it("moderate", "10.5", stem, key, [(tex[i], w(*pairs[i])) for i in (1, 2, 3)])

@T("10.5")
def t105_calc_H(r):
    M = r.choice([2, 2.5, 3, 3.5, 4])
    Hs = 0; N = 0
    while Hs <= M:
        N += 1; Hs += 1 / N
    stem = rf"Let $H_N = 1 + \dfrac{{1}}{{2}} + \dfrac{{1}}{{3}} + \cdots + \dfrac{{1}}{{N}}$ be the $N$th partial sum of the harmonic series. What is the least positive integer $N$ for which $H_N > {M:g}$?"
    why = rf"On a calculator, $H_{{{N - 1}}} \approx {dec(Hs - 1 / N)}$ and $H_{{{N}}} \approx {dec(Hs)}$. The first partial sum greater than ${M:g}$ is $H_{{{N}}}$."
    cands = [(N - 1, str(N - 1), rf"$H_{{{N - 1}}} \approx {dec(Hs - 1 / N)}$, which is not greater than ${M:g}$."),
             (N + 1, str(N + 1), rf"$H_{{{N}}}$ already exceeds ${M:g}$, so ${N + 1}$ terms are more than needed."),
             (math.ceil(math.exp(M)), str(math.ceil(math.exp(M))), rf"This solves $\ln N = {M:g}$, which ignores the constant $\gamma \approx 0.577$ in $H_N \approx \ln N + \gamma$."),
             (2 ** int(2 * M - 2), str(2 ** int(2 * M - 2)), rf"This uses the bound $H_{{2^{{k}}}} \ge 1 + \dfrac{{k}}{{2}}$, which guarantees $H_N > {M:g}$ for $N = {2 ** int(2 * M - 2)}$ but does not give the least such $N$.")]
    return it("difficult", "10.5", D(stem), (str(N), why), pick(r, N, cands), calc=True)


# ---------------------------------------------------------------- 10.6 comparison tests
def check_cmp(a, b, s, larger=True, n0=None):
    """True when b(n) >= a(n) for n from s to 60 (larger) or b(n) <= a(n) (not larger)."""
    for k in range(s, 61):
        if larger and b(k) < a(k) - 1e-12: return False
        if (not larger) and b(k) > a(k) + 1e-12: return False
    return True

def fam106(r, conv):
    """(a tex, start, a func, key b tex, key b func, [(wrong b tex, b func, 'bigdiv'|'smallconv')])"""
    if conv:
        k = r.choice(range(6))
        c = r.choice([1, 2, 3, 4, 5, 7, 9])
        if k == 0:
            return rf"\dfrac{{1}}{{n^{{2}}+{c}}}", 1, lambda m: 1 / (m * m + c), r"\dfrac{1}{n^{2}}", lambda m: 1 / m ** 2, [(r"\dfrac{1}{n}", lambda m: 1 / m, "big"), (rf"\dfrac{{1}}{{n^{{2}}+{2 * c}}}", lambda m: 1 / (m * m + 2 * c), "small"), (r"\dfrac{1}{n^{3}}", lambda m: 1 / m ** 3, "small"), (r"\dfrac{1}{\sqrt{n}}", lambda m: 1 / math.sqrt(m), "big")]
        if k == 1:
            return rf"\dfrac{{n}}{{n^{{3}}+{c}}}", 1, lambda m: m / (m ** 3 + c), r"\dfrac{1}{n^{2}}", lambda m: 1 / m ** 2, [(r"\dfrac{1}{n}", lambda m: 1 / m, "big"), (rf"\dfrac{{n}}{{n^{{3}}+{2 * c}}}", lambda m: m / (m ** 3 + 2 * c), "small"), (r"\dfrac{1}{n^{3}}", lambda m: 1 / m ** 3, "small"), (r"\dfrac{1}{\sqrt{n}}", lambda m: 1 / math.sqrt(m), "big")]
        if k == 2:
            b = r.choice([2, 3, 4, 5])
            return rf"\dfrac{{1}}{{{b}^{{n}}+{c}}}", 1, lambda m: 1 / (b ** m + c), rf"\dfrac{{1}}{{{b}^{{n}}}}", lambda m: 1 / b ** m, [(r"\dfrac{1}{n}", lambda m: 1 / m, "big"), (rf"\dfrac{{1}}{{{b}^{{n}}+{2 * c}}}", lambda m: 1 / (b ** m + 2 * c), "small"), (rf"\dfrac{{1}}{{{2 * b}^{{n}}}}", lambda m: 1 / (2 * b) ** m, "small"), (r"\dfrac{1}{n^{2}}", lambda m: 1 / m ** 2, "big?")]
        if k == 3:
            return r"\dfrac{2+\sin n}{n^{2}}", 1, lambda m: (2 + math.sin(m)) / m ** 2, r"\dfrac{3}{n^{2}}", lambda m: 3 / m ** 2, [(r"\dfrac{1}{n^{2}}", lambda m: 1 / m ** 2, "small"), (r"\dfrac{3}{n}", lambda m: 3 / m, "big"), (r"\dfrac{1}{n^{3}}", lambda m: 1 / m ** 3, "small"), (r"\dfrac{2}{n}", lambda m: 2 / m, "big")]
        if k == 4:
            return r"\dfrac{\ln n}{n^{3}}", 1, lambda m: math.log(m) / m ** 3, r"\dfrac{1}{n^{2}}", lambda m: 1 / m ** 2, [(r"\dfrac{1}{n}", lambda m: 1 / m, "big"), (r"\dfrac{1}{n^{3}}", lambda m: 1 / m ** 3, "small"), (r"\dfrac{1}{n^{4}}", lambda m: 1 / m ** 4, "small"), (r"\dfrac{1}{\sqrt{n}}", lambda m: 1 / math.sqrt(m), "big")]
        return rf"\dfrac{{\cos^{{2}} n}}{{n^{{2}}+{c}}}", 1, lambda m: math.cos(m) ** 2 / (m * m + c), r"\dfrac{1}{n^{2}}", lambda m: 1 / m ** 2, [(r"\dfrac{1}{n}", lambda m: 1 / m, "big"), (r"\dfrac{\cos^{2} n}{n^{4}}", lambda m: math.cos(m) ** 2 / m ** 4, "small"), (r"\dfrac{1}{n^{3}}", lambda m: 1 / m ** 3, "small"), (r"\dfrac{1}{\sqrt{n}}", lambda m: 1 / math.sqrt(m), "big")]
    k = r.choice(range(3))
    c = r.choice([1, 2, 3, 4, 5])
    if k == 0:
        return rf"\dfrac{{n+{c}}}{{n^{{2}}}}", 1, lambda m: (m + c) / m ** 2, r"\dfrac{1}{n}", lambda m: 1 / m, [(r"\dfrac{1}{n^{2}}", lambda m: 1 / m ** 2, "small"), (r"\dfrac{1}{\sqrt{n}}", lambda m: 1 / math.sqrt(m), "big"), (r"\dfrac{1}{n^{3/2}}", lambda m: 1 / m ** 1.5, "small"), (rf"\dfrac{{1}}{{n^{{2}}+{c}}}", lambda m: 1 / (m * m + c), "small")]
    if k == 1:
        return r"\dfrac{\ln n}{n}", 3, lambda m: math.log(m) / m, r"\dfrac{1}{n}", lambda m: 1 / m, [(r"\dfrac{1}{n^{2}}", lambda m: 1 / m ** 2, "small"), (r"\dfrac{1}{\sqrt{n}}", lambda m: 1 / math.sqrt(m), "big"), (r"\dfrac{\ln n}{n^{2}}", lambda m: math.log(m) / m ** 2, "small"), (r"\dfrac{1}{n^{3/2}}", lambda m: 1 / m ** 1.5, "small")]
    return rf"\dfrac{{1}}{{n+{c}}}", 1, lambda m: 1 / (m + c), rf"\dfrac{{1}}{{2n+{c}}}", lambda m: 1 / (2 * m + c), [(r"\dfrac{1}{n}", lambda m: 1 / m, "big"), (r"\dfrac{1}{n^{2}}", lambda m: 1 / m ** 2, "small"), (rf"\dfrac{{1}}{{n^{{2}}+{c}}}", lambda m: 1 / (m * m + c), "small"), (rf"\dfrac{{1}}{{n+{2 * c}}}", lambda m: 1 / (m + 2 * c), "small")]

@T("10.6")
def t106_direct(r):
    conv = r.choice([True, False])
    at, s, af, bt, bf, ws = fam106(r, conv)
    if conv:
        if not check_cmp(af, bf, s, True): raise Skip("bad key")
        good = [w for w in ws if (w[2] == "big" and not check_cmp(af, w[1], s, True)) or (w[2] == "small" and not check_cmp(af, w[1], s, True))]
        stem = rf"To show that ${SD(at, s)}$ converges by the direct comparison test, with which series should it be compared?"
        kw = rf"Each term satisfies $0 < {at} \le {bt}$, and ${SUM(bt, s)}$ converges, so the series converges by direct comparison."
        out = []
        for w in ws:
            if w[2] == "big":
                if not check_cmp(af, w[1], s, True): continue
                out.append((SUM(w[0], s), rf"Each term of this series is larger than $a_n$, but ${SUM(w[0], s)}$ diverges. A larger divergent series gives no information."))
            elif w[2] == "small":
                if check_cmp(af, w[1], s, True): continue
                out.append((SUM(w[0], s), rf"This series converges, but its terms are smaller than $a_n$ for large $n$. A smaller convergent series gives no information."))
    else:
        if not check_cmp(af, bf, s, False): raise Skip("bad key")
        stem = rf"To show that ${SD(at, s)}$ diverges by the direct comparison test, with which series should it be compared?"
        kw = rf"Each term satisfies ${at} \ge {bt} > 0$, and ${SUM(bt, s)}$ diverges, so the series diverges by direct comparison."
        out = []
        for w in ws:
            if w[2] == "small":
                if not check_cmp(af, w[1], s, False): continue
                out.append((SUM(w[0], s), rf"This series is smaller than $a_n$, but ${SUM(w[0], s)}$ converges. A smaller convergent series gives no information."))
            elif w[2] == "big":
                out.append((SUM(w[0], s), rf"This series diverges, but its terms are larger than $a_n$ for large $n$. A larger divergent series gives no information."))
    if len(out) < 3: raise Skip("few")
    return it("moderate", "10.6", D(stem), (SUM(bt, s), kw), r.sample(out, 3))

@T("10.6")
def t106_lct_limit(r):
    a = r.choice([0, 1, 2]); d = r.choice([1, 2, 3]); b = a + d
    if b < 2: b = 2; d = b - a
    p, q = r.choice([1, 2, 3, 4, 5]), r.choice([1, 2, 3, 4, 5, 7]); s_, t_ = r.choice([1, 2, 3, 5]), r.choice([1, 2, 3, 4])
    if p == q: raise Skip("same")
    num_t = f"{p if p > 1 else ''}n^{{{a}}}" if a > 1 else (f"{p if p > 1 else ''}n" if a == 1 else f"{p}")
    if a > 0: num_t += f" + {s_}"
    den_t = f"{q if q > 1 else ''}n^{{{b}}} + {t_}"
    stem = rf"Let $a_n = \dfrac{{{num_t}}}{{{den_t}}}$. To apply the limit comparison test to $\sum a_n$ with $\sum b_n$, where $b_n = \dfrac{{1}}{{n^{{{d}}}}}$, what is $\displaystyle\lim_{{n \to \infty}} \dfrac{{a_n}}{{b_n}}$?"
    key = Rational(p, q)
    why = rf"$\dfrac{{a_n}}{{b_n}} = \dfrac{{{num_t}}}{{{den_t}}}\cdot n^{{{d}}}$, and the leading terms give $\dfrac{{{p}n^{{{b}}}}}{{{q}n^{{{b}}}}} = {dfr(key)}$ in the limit."
    cands = [(Rational(q, p), fr(Rational(q, p)), r"This is the reciprocal. The limit is $\dfrac{a_n}{b_n}$, so the coefficients of $a_n$ go on top."),
             (p, str(p), rf"This ignores the coefficient ${q}$ in the denominator."),
             (0, "0", rf"This is $\lim a_n$, not the limit of the ratio $\dfrac{{a_n}}{{b_n}}$."),
             (1, "1", r"This assumes the two series behave alike without comparing coefficients. The ratio of the leading coefficients is the limit."),
             (Rational(1, q), fr(Rational(1, q)), rf"This ignores the coefficient ${p}$ in the numerator.")]
    return it("moderate", "10.6", D(stem), (fr(key), why), pick(r, key, cands))

def cn(c):
    c = Rational(c)
    return rf"\dfrac{{{c.p}}}{{{'' if c.q == 1 else c.q}n}}"

@T("10.6")
def t106_lct_trig(r):
    c = r.choice([2, 3, 4, 5, Rational(1, 2), Rational(3, 2)]); c = sympify(c)
    kind = r.choice(["sin", "tan", "ln", "cos"])
    if kind == "cos":
        a = rf"1 - \cos\left({cn(c)}\right)"; cmp_ = "n^{2}"; key = c ** 2 / 2
        cands = [(c, L(c), rf"This is the limit of $n\sin\left({cn(c)}\right)$, a comparison with $\dfrac{{1}}{{n}}$. Here the comparison series is $\dfrac{{1}}{{n^{{2}}}}$ and $1 - \cos u \approx \dfrac{{u^{{2}}}}{{2}}$."),
                 (c ** 2, L(c ** 2), r"This leaves out the factor $\dfrac{1}{2}$ in $1 - \cos u \approx \dfrac{u^{2}}{2}$."),
                 (Rational(1, 2), L(Rational(1, 2)), rf"This leaves out the constant ${L(c ** 2)}$, which comes from squaring ${cn(c)}$."),
                 (0, "0", r"This is the limit of $a_n$ itself, not the limit of $\dfrac{a_n}{b_n}$.")]
        why = rf"With $u = {cn(c)}$, $1 - \cos u \approx \dfrac{{u^{{2}}}}{{2}}$, so $\dfrac{{a_n}}{{b_n}} \to \dfrac{{{L(c)}^{{2}}}}{{2}} = {L(key)}$."
    else:
        a = {"sin": rf"\sin\left({cn(c)}\right)", "tan": rf"\tan\left({cn(c)}\right)", "ln": rf"\ln\left(1 + {cn(c)}\right)"}[kind]
        cmp_ = "n"; key = c
        cands = [(1, "1", rf"This takes $\dfrac{{\sin u}}{{u}} \to 1$ without the factor ${L(c)}$. Here $u = {cn(c)}$, so the ratio with $\dfrac{{1}}{{n}}$ tends to ${L(c)}$."),
                 (1 / c, L(1 / c), r"This is the reciprocal. The ratio is $\dfrac{a_n}{b_n}$."),
                 (c ** 2, L(c ** 2), r"This squares the constant. The ratio tends to the constant itself."),
                 (0, "0", r"This is the limit of $a_n$ itself, not the limit of $\dfrac{a_n}{b_n}$.")]
        why = rf"$\dfrac{{a_n}}{{b_n}} = n\,{a}$, and with $u = {cn(c)}$ this equals ${L(c)}\cdot\dfrac{{\text{{(function of }}u\text{{)}}}}{{u}}$, which tends to ${L(c)}$."
        why = rf"With $u = {cn(c)}$, $n\,{a} = {L(c)}\cdot\dfrac{{{ {'sin': r'\sin u', 'tan': r'\tan u', 'ln': r'\ln(1+u)'}[kind] }}}{{u}} \to {L(c)}\cdot 1 = {L(key)}$."
    stem = rf"Let $a_n = {a}$ and $b_n = \dfrac{{1}}{{{cmp_}}}$. What is $\displaystyle\lim_{{n \to \infty}} \dfrac{{a_n}}{{b_n}}$, used in the limit comparison test?"
    return it("difficult", "10.6", D(stem), (L(key), why), pick(r, key, cands))

@T("10.6")
def t106_lct_series(r):
    a = r.choice([0, 1, 2]); d = r.choice([Rational(1), Rational(3, 2), Rational(2), Rational(5, 2), Rational(1, 2), Rational(3)]); 
    b = a + d
    if b != int(b) and (2 * b) != int(2 * b): raise Skip("odd")
    p, q = r.choice([1, 2, 3, 5]), r.choice([1, 2, 3, 4]); s_, t_ = r.choice([1, 2, 3, 5]), r.choice([1, 2, 3])
    nm = (f"{p if p > 1 else ''}n^{{{a}}}" if a > 1 else (f"{p if p > 1 else ''}n" if a == 1 else f"{p}")) + (f" + {s_}" if a > 0 else "")
    if b == int(b):
        dn = f"{q if q > 1 else ''}n^{{{int(b)}}} + {t_}" if b > 1 else f"{q if q > 1 else ''}n + {t_}"
    else:
        dn = rf"\sqrt{{{q if q > 1 else ''}n^{{{int(2 * b)}}} + {t_}}}" if int(2 * b) > 1 else rf"\sqrt{{{q if q > 1 else ''}n + {t_}}}"
    if b <= 0: raise Skip("b")
    stem = rf"Which series should be used in the limit comparison test to determine whether ${SD(rf'\dfrac{{{nm}}}{{{dn}}}')}$ converges?"
    cs = [d, b, d + 1, d / 2 if d != 1 else Rational(1, 2)]
    cs = list(dict.fromkeys(cs))
    def lim_text(c):
        e = c - d
        if e > 0: return "tends to $\\infty$"
        if e < 0: return "tends to $0$"
        return "tends to a positive constant"
    key = SUM(rf"\dfrac{{1}}{{{ptex(d)}}}")
    why = rf"For large $n$ the terms behave like $\dfrac{{1}}{{{ptex(d)}}}$, so the ratio with $\dfrac{{1}}{{{ptex(d)}}}$ tends to a positive constant. That is what the limit comparison test needs."
    wr = []
    for c in cs:
        if c == d or c <= 0: continue
        wr.append((SUM(rf"\dfrac{{1}}{{{ptex(c)}}}"), rf"The ratio of $a_n$ to $\dfrac{{1}}{{{ptex(c)}}}$ {lim_text(c)}, so the test cannot be used with this series."))
    if len(wr) < 3: raise Skip("few")
    return it("moderate", "10.6", D(stem), (key, why), wr[:3])

@T("10.6")
def t106_which_conv(r):
    def mk(dv):
        a = r.choice([0, 1, 2]); b = a + dv
        if b <= 0: raise Skip("b")
        p, q = r.choice([1, 2, 3, 5]), r.choice([1, 2, 3, 4]); s_, t_ = r.choice([1, 2, 3, 5]), r.choice([1, 2, 3])
        nm = (f"{p if p > 1 else ''}n^{{{a}}}" if a > 1 else (f"{p if p > 1 else ''}n" if a == 1 else f"{p}")) + (f" + {s_}" if a > 0 else "")
        if b == int(b):
            dn = (f"{q if q > 1 else ''}n^{{{int(b)}}}" if b > 1 else f"{q if q > 1 else ''}n") + f" + {t_}"
        else:
            dn = rf"\sqrt{{{q if q > 1 else ''}n^{{{int(2 * b)}}} + {t_}}}" if int(2 * b) > 1 else rf"\sqrt{{{q if q > 1 else ''}n + {t_}}}"
        return rf"\dfrac{{{nm}}}{{{dn}}}", a
    conv = r.choice([True, False])
    good = [Rational(2), Rational(3), Rational(3, 2), Rational(5, 2)]
    bad = [Rational(1), Rational(1), Rational(1, 2), Rational(1)]
    if conv: dk = r.choice(good); dw = r.sample(bad, 3)
    else: dk = r.choice(bad); dw = r.sample(good, 3)
    def build(dv):
        t, a = mk(dv)
        return t
    ds_ = [dk] + dw
    terms = [build(dv) for dv in ds_]
    if len(set(terms)) < 4: raise Skip("same")
    stem = f"Which of the following series {'converges' if conv else 'diverges'}?"
    def w(dv):
        c = ptex(dv)
        return rf"For large $n$ the terms behave like $\dfrac{{1}}{{{c}}}$, so by limit comparison with the $p$-series with $p = {fr(dv)}$ the series " + ("converges." if dv > 1 else "diverges.")
    key = (SUM(terms[0]), w(ds_[0]))
    return it("moderate", "10.6", D(stem), key, [(SUM(t), w(dv)) for t, dv in zip(terms[1:], ds_[1:])])

@T("10.6")
def t106_conclusion(r):
    ge = r.choice([False, True])
    p = sympify(r.choice([Rational(1, 2), 1, Rational(3, 2), 2, 3, Rational(2, 3), Rational(4, 3)]))
    c = r.choice([1, 2, 3, 5, 10])
    den = ptex(p)
    cc = "" if c == 1 else str(c)
    stem = rf"A series $\sum_{{n=1}}^{{\infty}} a_n$ has positive terms with $a_n {'\\ge' if ge else '\\le'} \dfrac{{{c}}}{{{den}}}$ for all $n \ge 1$. Which statement must be true?"
    conv_c = text_choice(r"$\sum a_n$ converges."); div_c = text_choice(r"$\sum a_n$ diverges."); none_c = text_choice("The direct comparison test gives no conclusion about $\\sum a_n$."); dep_c = text_choice("Whether $\\sum a_n$ converges depends on the constant multiple.")
    if not ge and p > 1: ans = "conv"
    elif not ge: ans = "none"
    elif p <= 1: ans = "div"
    else: ans = "none"
    ch = {"conv": conv_c, "div": div_c, "none": none_c, "dep": dep_c}
    pt = fr(p)
    cmp_ser = rf"$\sum \dfrac{{{c}}}{{{den}}}$, a constant multiple of a $p$-series with $p = {pt}$,"
    reasons = {
        ("conv", "le"): rf"The terms are positive and at most those of {cmp_ser} which converges because $p > 1$. By direct comparison, $\sum a_n$ converges.",
        ("none", "le"): rf"The terms are at most those of {cmp_ser} which diverges because $p \le 1$. A larger divergent series gives no information.",
        ("div", "ge"): rf"The terms are at least those of {cmp_ser} which diverges because $p \le 1$. By direct comparison, $\sum a_n$ diverges.",
        ("none", "ge"): rf"The terms are at least those of {cmp_ser} which converges because $p > 1$. A smaller convergent series gives no information."}
    key = ch[ans]; kwhy = reasons[(ans, "ge" if ge else "le")]
    why_w = {"conv": r"This would follow only if the larger comparison series converged and $a_n$ were below it.",
             "div": r"This would follow only if the smaller comparison series diverged and $a_n$ were above it.",
             "none": r"The comparison does give a conclusion here.",
             "dep": r"The constant multiple does not change whether a $p$-series converges or diverges."}
    if ans == "conv": why_w["div"] = rf"The bound $a_n \le \dfrac{{{c}}}{{{den}}}$ is an upper bound, and its series converges. It cannot show divergence."
    if ans == "conv": why_w["none"] = r"The comparison series converges and lies above $a_n$, so the comparison does give a conclusion."
    if ans == "div": why_w["conv"] = rf"The bound $a_n \ge \dfrac{{{c}}}{{{den}}}$ is a lower bound, and its series diverges. It cannot show convergence."
    if ans == "div": why_w["none"] = r"The comparison series diverges and lies below $a_n$, so the comparison does give a conclusion."
    if ans == "none" and not ge: why_w["conv"] = rf"The comparison series diverges. A larger divergent series gives no information, so convergence cannot be concluded."; why_w["div"] = rf"The bound is an upper bound, and an upper bound cannot show divergence."
    if ans == "none" and ge: why_w["div"] = rf"The comparison series converges. A smaller convergent series gives no information, so divergence cannot be concluded."; why_w["conv"] = rf"The bound is a lower bound, and a lower bound cannot show convergence."
    others = [k for k in ("conv", "div", "none", "dep") if k != ans]
    return it("moderate", "10.6", D(stem), (key, kwhy), [(ch[k], why_w[k]) for k in others])

@T("10.6")
def t106_direct_known(r):
    c = r.choice([1, 2, 3, 4, 5, 6]); kind = r.choice([0, 1, 2])
    if kind == 0:
        at, ok, why = rf"\dfrac{{1}}{{n^{{3}}+{c}}}", True, r"This is less than $\dfrac{1}{n^{3}}$, a convergent $p$-series."
    elif kind == 1:
        at, ok, why = rf"\dfrac{{n}}{{n^{{2}}+{c}}}", False, r"This is greater than or comparable to $\dfrac{1}{n}$ for large $n$, so it diverges."
    else:
        at, ok, why = rf"\dfrac{{1}}{{2^{{n}}+{c}}}", True, r"This is less than $\dfrac{1}{2^{n}}$, a convergent geometric series."
    # which statement is a correct comparison inequality
    if kind == 0:
        key = rf"\dfrac{{1}}{{n^{{3}}+{c}}} < \dfrac{{1}}{{n^{{3}}}}, \text{{ and }} \sum \dfrac{{1}}{{n^{{3}}}} \text{{ converges}}"
        wr = [(rf"\dfrac{{1}}{{n^{{3}}+{c}}} < \dfrac{{1}}{{n^{{3}}}}, \text{{ and }} \sum \dfrac{{1}}{{n^{{3}}}} \text{{ diverges}}", r"The series $\sum \dfrac{1}{n^{3}}$ is a $p$-series with $p = 3 > 1$, so it converges."),
              (rf"\dfrac{{1}}{{n^{{3}}+{c}}} > \dfrac{{1}}{{n^{{3}}}}, \text{{ and }} \sum \dfrac{{1}}{{n^{{3}}}} \text{{ converges}}", r"Adding a positive constant to the denominator makes the term smaller, not larger."),
              (rf"\dfrac{{1}}{{n^{{3}}+{c}}} < \dfrac{{1}}{{n^{{3}}}}, \text{{ and }} \sum \dfrac{{1}}{{n^{{3}}}} \text{{ converges, so }} \sum \dfrac{{1}}{{n^{{3}}+{c}}} \text{{ diverges}}", r"A series smaller than a convergent series also converges, so it cannot diverge.")]
        stem = rf"Which statement correctly applies the direct comparison test to ${SD(at)}$?"
        kw = r"For every $n$, adding ${c}$ to the denominator makes the term smaller, and the larger series is a convergent $p$-series. So $\sum a_n$ converges.".replace("{c}", str(c))
    elif kind == 2:
        key = rf"\dfrac{{1}}{{2^{{n}}+{c}}} < \dfrac{{1}}{{2^{{n}}}}, \text{{ and }} \sum \dfrac{{1}}{{2^{{n}}}} \text{{ converges}}"
        wr = [(rf"\dfrac{{1}}{{2^{{n}}+{c}}} < \dfrac{{1}}{{2^{{n}}}}, \text{{ and }} \sum \dfrac{{1}}{{2^{{n}}}} \text{{ diverges}}", r"The series $\sum \dfrac{1}{2^{n}}$ is geometric with ratio $\dfrac{1}{2}$, so it converges."),
              (rf"\dfrac{{1}}{{2^{{n}}+{c}}} > \dfrac{{1}}{{2^{{n}}}}, \text{{ and }} \sum \dfrac{{1}}{{2^{{n}}}} \text{{ converges}}", r"Adding a positive constant to the denominator makes the term smaller, not larger."),
              (rf"\dfrac{{1}}{{2^{{n}}+{c}}} < \dfrac{{1}}{{n}}, \text{{ and }} \sum \dfrac{{1}}{{n}} \text{{ diverges, so the series diverges}}", r"A series smaller than a divergent series can still converge, so this reasoning proves nothing.")]
        stem = rf"Which statement correctly applies the direct comparison test to ${SD(at)}$?"
        kw = r"Adding a positive constant to the denominator makes each term smaller, and the larger series is a convergent geometric series. So $\sum a_n$ converges."
    else:
        key = rf"\dfrac{{n}}{{n^{{2}}+{c}}} \ge \dfrac{{1}}{{n+{c}}}, \text{{ and }} \sum \dfrac{{1}}{{n+{c}}} \text{{ diverges}}"
        wr = [(rf"\dfrac{{n}}{{n^{{2}}+{c}}} \ge \dfrac{{1}}{{n+{c}}}, \text{{ and }} \sum \dfrac{{1}}{{n+{c}}} \text{{ converges}}", r"The series $\sum \dfrac{1}{n+c}$ behaves like the harmonic series and diverges."),
              (rf"\dfrac{{n}}{{n^{{2}}+{c}}} \le \dfrac{{1}}{{n+{c}}}, \text{{ and }} \sum \dfrac{{1}}{{n+{c}}} \text{{ diverges}}", rf"For $n \ge 1$, $n(n+{c}) \ge n^{{2}}+{c}$, so $\dfrac{{n}}{{n^{{2}}+{c}}} \ge \dfrac{{1}}{{n+{c}}}$. The inequality is reversed."),
              (rf"\dfrac{{n}}{{n^{{2}}+{c}}} \le \dfrac{{1}}{{n}}, \text{{ and }} \sum \dfrac{{1}}{{n}} \text{{ diverges, so the series diverges}}", r"A series smaller than a divergent series can still converge, so this reasoning proves nothing.")]
        stem = rf"Which statement correctly applies the direct comparison test to ${SD(at)}$?"
        kw = rf"Since $n(n+{c}) = n^{{2}}+{c}n \ge n^{{2}}+{c}$ for $n \ge 1$, each term is at least $\dfrac{{1}}{{n+{c}}}$, and $\sum \dfrac{{1}}{{n+{c}}}$ diverges. So $\sum a_n$ diverges."
    return it("difficult", "10.6", D(stem), (key, D(kw)), wr)

# ---------------------------------------------------------------- 10.7 alternating series test
def alt_valid(r):
    c = r.choice([1, 2, 3, 4, 5]); k = r.randrange(7); sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"])
    forms = [(rf"\dfrac{{{sg}}}{{\sqrt{{n+{c}}}}}", 1), (rf"\dfrac{{{sg}}}{{{c}n+1}}", 1), (rf"\dfrac{{{sg}}}{{n^{{2}}+{c}}}", 1), (rf"\dfrac{{{sg}}}{{\ln(n+{c})}}", 1),
             (rf"\dfrac{{{sg}\,n}}{{n^{{2}}+{c + 3}}}", 3), (rf"\dfrac{{{sg}}}{{n!}}", 1), (rf"\dfrac{{{sg}\ln n}}{{n}}", 3)]
    return forms[k]

def alt_invalid(r):
    c = r.choice([1, 2, 3, 4, 5]); sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"])
    kinds = [
        (rf"\dfrac{{{sg}\,n}}{{n+{c}}}", r"the terms do not approach $0$, so the series diverges by the $n$th term test"),
        (rf"\dfrac{{{sg}\,(2n+1)}}{{n+{c}}}", r"the terms do not approach $0$, since the ratio tends to $2$, so the series diverges by the $n$th term test"),
        (rf"\dfrac{{{sg}\,n^{{2}}}}{{n^{{2}}+{c}}}", r"the terms do not approach $0$, since the ratio tends to $1$, so the series diverges by the $n$th term test"),
        (rf"\dfrac{{1}}{{n+{c}}}", r"it is not an alternating series, because every term is positive"),
        (rf"\dfrac{{1}}{{\sqrt{{n+{c}}}}}", r"it is not an alternating series, because every term is positive"),
        (rf"\dfrac{{{sg}\,(2+(-1)^{{n}})}}{{n}}", r"$b_n = \dfrac{2+(-1)^{n}}{n}$ is not decreasing, since $b_2 = \dfrac{3}{2} > b_1 = 1$"),
        (rf"{sg}\left(1 + \dfrac{{1}}{{n}}\right)", r"the terms do not approach $0$, since $1 + \dfrac{1}{n} \to 1$, so the series diverges by the $n$th term test")]
    return kinds[r.randrange(len(kinds))]

@T("10.7")
def t107_which_converges(r):
    k, s = alt_valid(r); ws = []
    for _ in range(20):
        w = alt_invalid(r)
        if all(w[0] != v[0] for v in ws): ws.append(w)
        if len(ws) == 3: break
    if len(ws) < 3: raise Skip("few")
    stem = "For which of the following series do the hypotheses of the alternating series test hold, so that the test shows the series converges?"
    why = rf"The terms alternate in sign, the absolute values decrease from $n = {s}$ on, and they approach $0$. So the alternating series test shows convergence."
    wr = [(SUM(w[0], 1), rf"The alternating series test does not apply to this series: {w[1]}.") for w in ws]
    return it("moderate", "10.7", stem, (SUM(k, s), why), wr)

@T("10.7")
def t107_p(r):
    a = r.choice([1, 2, 3]); b = r.choice([1, 2, 3, 4])
    ex = L(a * pp - b)
    sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"])
    stem = rf"For which values of $p$ does the series ${SD(rf'\dfrac{{{sg}}}{{n^{{{ex}}}}}')}$ converge?"
    thr = Rational(b, a); thr2 = Rational(b + 1, a)
    key = rf"p > {fr(thr)}"
    why = rf"The terms alternate, and $\dfrac{{1}}{{n^{{{ex}}}}}$ decreases to $0$ exactly when the exponent ${ex}$ is positive, so the alternating series test gives convergence for $p > {dfr(thr)}$. For $p \le {dfr(thr)}$ the terms do not approach $0$."
    cands = [(f"1", rf"p > {fr(thr2)}", rf"This is the condition for absolute convergence, ${ex} > 1$. The alternating series test needs only ${ex} > 0$."),
             (f"2", rf"p \ge {fr(thr)}", rf"At $p = {fr(thr)}$ the exponent is $0$, the terms are $\pm 1$, and the series diverges."),
             (f"3", rf"p < {fr(thr)}", r"This reverses the inequality. The terms approach $0$ only when the exponent is positive."),
             (f"4", rf"p > {fr(thr - Rational(1, a))}" if a else "", rf"This solves ${ex} > -1$ instead of ${ex} > 0$.")]
    return it("moderate", "10.7", D(stem), (key, why), pick(r, key, [(c[1], c[1], c[2]) for c in cands]))

@T("10.7")
def t107_p2(r):
    m = r.choice([2, 3, 4]); c = r.choice([1, 2, 3, 5]); sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"])
    stem = rf"For which real values of $p$ does the series ${SD(rf'\dfrac{{{sg}n^{{p}}}}{{n^{{{m}}}+{c}}}')}$ converge?"
    key = rf"p < {m}"
    why = rf"The terms behave like $\dfrac{{{sg}}}{{n^{{{m} - p}}}}$. The alternating series test applies when $b_n \to 0$, which happens when ${m} - p > 0$, that is $p < {m}$. At $p = {m}$ the terms tend to $\pm 1$, so the series diverges."
    cands = [(f"1", rf"p \le {m}", rf"At $p = {m}$ the terms $\dfrac{{n^{{{m}}}}}{{n^{{{m}}}+{c}}}$ approach $1$ in size, so the series diverges."),
             (f"2", rf"p < {m - 1}", rf"This is the condition for absolute convergence, ${m} - p > 1$. The alternating series test needs only ${m} - p > 0$."),
             (f"3", rf"p > {m}", r"For these values the terms grow, so the series diverges."),
             (f"4", rf"p \le {m - 1}", rf"This is the condition for absolute convergence with the endpoint included. The alternating series test allows $p$ up to, but not including, ${m}$.")]
    return it("difficult", "10.7", D(stem), (key, why), pick(r, key, [(c[1], c[1], c[2]) for c in cands]))

@T("10.7")
def t107_reason(r):
    a = r.choice([2, 3, 4, 5]); c = r.choice([1, 2, 3, 5]); sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"])
    form = r.choice([0, 1])
    if form == 0:
        bt = rf"\dfrac{{{a}n+{c}}}{{n}}"; L0 = a
    else:
        bt = rf"\dfrac{{{a}n}}{{n+{c}}}"; L0 = a
    stem = rf"Which statement explains why the alternating series test does not show that ${SD(rf'{sg}{bt}')}$ converges?"
    key = text_choice(rf"The terms $b_n = {bt.replace('dfrac', 'frac')}$ do not approach $0$; they approach ${L0}$.")
    why = rf"$\lim_{{n \to \infty}} {bt} = {L0} \neq 0$. The alternating series test needs $b_n \to 0$. The series in fact diverges by the $n$th term test."
    if form == 0:
        dec_why = rf"The sequence $b_n = {a} + \dfrac{{{c}}}{{n}}$ is decreasing, so this is not the issue."
        dec_text = text_choice(r"The sequence $b_n$ is not decreasing.")
    else:
        dec_why = rf"The sequence $b_n = \dfrac{{{a}n}}{{n+{c}}}$ is in fact increasing, but the more basic failure is that $b_n \not\to 0$."
        dec_text = text_choice(r"The sequence $b_n$ is not positive.")
        dec_why = r"Every $b_n$ is positive here, so this is not the issue."
    wr = [(dec_text, dec_why),
          (text_choice("The series is not alternating."), rf"The factor ${sg}$ makes the terms alternate in sign, so the series is alternating."),
          (text_choice(r"The series converges absolutely, so the test is not needed."), rf"The series does not converge at all, since $\lim a_n \neq 0$.")]
    return it("moderate", "10.7", D(stem), (key, why), wr)

@T("10.7")
def t107_alt_id(r):
    c = r.choice([1, 2, 3, 4, 5]); m = r.choice([1, 2])
    den = (rf"n^{{{m}}}+{c}" if m > 1 else rf"n+{c}")
    key = rf"\sum_{{n=1}}^{{\infty}} \dfrac{{\cos(n\pi)}}{{{den}}}"
    stem = "Which of the following is an alternating series?"
    why = r"Since $\cos(n\pi) = (-1)^{n}$, the terms alternate in sign."
    wr = [(rf"\sum_{{n=1}}^{{\infty}} \dfrac{{\sin(n\pi)}}{{{den}}}", r"Since $\sin(n\pi) = 0$ for every integer $n$, every term is $0$. The terms do not alternate in sign."),
          (rf"\sum_{{n=1}}^{{\infty}} \dfrac{{(-1)^{{2n}}}}{{{den}}}", r"Since $(-1)^{2n} = 1$, every term is positive."),
          (rf"\sum_{{n=1}}^{{\infty}} \dfrac{{\cos n}}{{{den}}}", r"The sign of $\cos n$ does not follow a regular pattern of alternating signs, since $n$ is in radians. The terms do not alternate in sign term by term.")]
    return it("easy", "10.7", stem, (key, why), wr)

@T("10.7", max=6)
def t107_hyp(r):
    nm = r.choice(["b_n", "c_n"]); sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"]); s = r.choice([1, 2])
    stem = rf"Let ${nm} > 0$ for all $n$. Which condition is sufficient to guarantee that $\displaystyle\sum_{{n={s}}}^{{\infty}} {sg}{nm}$ converges by the alternating series test?"
    key = text_choice(rf"${nm}$ is decreasing and $\lim_{{n \to \infty}} {nm} = 0$.")
    why = rf"The alternating series test requires two conditions: ${nm}$ decreases (at least eventually) and ${nm} \to 0$."
    wr = [(text_choice(rf"$\lim_{{n \to \infty}} {nm} = 0$, with no condition on whether ${nm}$ decreases."), rf"Terms that approach $0$ are not enough. The magnitudes must also decrease."),
          (text_choice(rf"${nm}$ is decreasing, with no condition on its limit."), rf"A decreasing positive sequence can approach a positive limit, such as ${nm} = 1 + \dfrac{{1}}{{n}}$, and then the series diverges."),
          (text_choice(rf"${nm} < 1$ for all $n$."), rf"A bound below $1$ says nothing about the limit or about whether the sequence decreases.")]
    return it("easy", "10.7", D(stem), (key, why), wr)


# ---------------------------------------------------------------- 10.8 ratio test
def fam108(r, kind=None):
    """(a_n tex, rho (sympy, oo allowed), [(wrong value, wrong tex, why)])"""
    k = kind if kind is not None else r.randrange(9)
    c, d = r.sample([2, 3, 4, 5, 6, 7], 2)
    if k == 0:
        e = r.choice([1, 2, 3])
        tx = rf"\dfrac{{n^{{{e}}}\,{c}^{{n}}}}{{{d}^{{n}}}}" if e > 1 else rf"\dfrac{{n\,{c}^{{n}}}}{{{d}^{{n}}}}"
        rho = Rational(c, d)
        return tx, rho, [(Rational(d, c), "reciprocal", r"This is the reciprocal. The ratio test uses $\left|\dfrac{a_{n+1}}{a_n}\right|$, not $\left|\dfrac{a_n}{a_{n+1}}\right|$."),
                         (1, "one", rf"This takes the polynomial factor to decide the limit, since $\dfrac{{(n+1)^{{{e}}}}}{{n^{{{e}}}}} \to 1$. The exponential factors contribute $\dfrac{{{c}}}{{{d}}}$."),
                         (c, "c", rf"This keeps only the numerator base ${c}$ and drops the denominator base ${d}$."),
                         (Rational(e * c, d), "ec", rf"This multiplies by the exponent ${e}$ of $n$. The factor $\dfrac{{(n+1)^{{{e}}}}}{{n^{{{e}}}}}$ tends to $1$, not ${e}$.")]
    if k == 1:
        tx = rf"\dfrac{{{c}^{{n}}}}{{n!}}"
        return tx, Integer(0), [(c, "c", rf"This leaves out the factor $\dfrac{{1}}{{n+1}}$ from $\dfrac{{n!}}{{(n+1)!}}$."), (1, "one", r"This treats $\dfrac{n!}{(n+1)!}$ as $1$. It equals $\dfrac{1}{n+1}$, which tends to $0$."),
                         (oo, "inf", r"This inverts the ratio. The factor $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1}$ tends to $0$, not $\infty$."), (Rational(1, c), "invc", rf"This divides by ${c}$ instead of multiplying: the ratio is ${c}\cdot\dfrac{{1}}{{n+1}}$.")]
    if k == 2:
        tx = rf"\dfrac{{n!}}{{{c}^{{n}}}}"
        return tx, oo, [(Integer(0), "zero", r"This inverts the ratio. The factor $\dfrac{(n+1)!}{n!} = n+1$ grows without bound."), (c, "c", rf"This treats $\dfrac{{(n+1)!}}{{n!}}$ as a constant. It equals $n+1$, which tends to $\infty$."), (Rational(1, c), "invc", rf"This uses ${c}$ in the wrong place, and ignores the factor $n+1$."), (1, "one", r"This treats $\dfrac{(n+1)!}{n!}$ as $1$. It equals $n+1$.")]
    if k == 3:
        cc = r.choice([2, 3, 4, 5])
        tx = rf"\dfrac{{{cc}^{{n}}\,n!}}{{n^{{n}}}}"
        return tx, cc / E, [(Integer(cc), "c", rf"This drops $\left(\dfrac{{n}}{{n+1}}\right)^{{n}} \to \dfrac{{1}}{{e}}$, which comes from $\dfrac{{n^{{n}}}}{{(n+1)^{{n+1}}}}(n+1)$."), (E / cc, "ec", r"This is the reciprocal. The ratio test uses $\dfrac{a_{n+1}}{a_n}$."), (cc * E, "ce", r"This multiplies by $e$ instead of dividing, because $\left(\dfrac{n}{n+1}\right)^{n} \to \dfrac{1}{e}$."), (1, "one", r"This takes $\left(\dfrac{n}{n+1}\right)^{n}$ to be $1$. It tends to $\dfrac{1}{e}$.")]
    if k == 4:
        cc = r.choice([2, 3, 5, 6, 8])
        tx = rf"\dfrac{{(2n)!}}{{(n!)^{{2}}\,{cc}^{{n}}}}"
        return tx, Rational(4, cc), [(Rational(2, cc), "half", rf"This treats $\dfrac{{(2n+2)!}}{{(2n)!}}$ as $2n+2$ and not $(2n+2)(2n+1)$, so only one factor of $2$ is counted."), (Rational(cc, 4), "recip", r"This is the reciprocal. The ratio test uses $\dfrac{a_{n+1}}{a_n}$."), (Integer(4), "four", rf"This leaves out the factor $\dfrac{{1}}{{{cc}}}$ from ${cc}^{{n+1}}$ in the denominator."), (1, "one", r"This treats the factorial factors as canceling completely. They leave $\dfrac{(2n+2)(2n+1)}{(n+1)^{2}} \to 4$.")]
    if k == 5:
        tx = rf"\dfrac{{n+1}}{{{c}^{{n}}}}"
        return tx, Rational(1, c), [(Integer(c), "c", r"This is the reciprocal. The ratio test uses $\dfrac{a_{n+1}}{a_n}$."), (1, "one", rf"This uses only $\dfrac{{n+2}}{{n+1}} \to 1$ and ignores the factor $\dfrac{{1}}{{{c}}}$."), (Integer(0), "zero", r"This is the limit of $a_n$, not of the ratio $\dfrac{a_{n+1}}{a_n}$."), (Rational(1, c + 1), "c1", rf"This uses ${c + 1}$ in place of ${c}$ in the denominator.")]
    if k == 6:
        tx = rf"\dfrac{{{c}^{{n}}}}{{n^{{2}}+1}}"
        return tx, Integer(c), [(Rational(1, c), "invc", r"This is the reciprocal. The ratio test uses $\dfrac{a_{n+1}}{a_n}$."), (1, "one", rf"This uses only $\dfrac{{n^{{2}}+1}}{{(n+1)^{{2}}+1}} \to 1$ and ignores the factor ${c}$."), (Integer(0), "zero", r"This is the limit of $a_n$ if $c < 1$, but here the ratio is what matters."), (Integer(c * c), "c2", rf"This squares the factor ${c}$. Each step multiplies by ${c}$ once.")]
    if k == 7:
        p_ = r.choice([2, 3, 4]); cc = r.choice([1, 2, 3]); fm = r.randrange(5)
        tx = [rf"\dfrac{{1}}{{n^{{{p_}}}+{cc}}}", rf"\dfrac{{1}}{{n^{{{p_}}}}}", rf"\dfrac{{n}}{{n^{{{p_ + 1}}}+{cc}}}", rf"\dfrac{{1}}{{\sqrt{{n+{cc}}}}}", rf"\dfrac{{n+{cc}}}{{n^{{2}}+{p_}}}"][fm]
        return tx, Integer(1), [(Integer(0), "zero", r"This is the limit of $a_n$, not of the ratio $\dfrac{a_{n+1}}{a_n}$."), (oo, "inf", r"The ratio of consecutive terms of a rational function of $n$ tends to $1$, not $\infty$."), (Integer(2), "two", r"The ratio of consecutive terms of a rational function of $n$ tends to $1$, not $2$."), (Rational(1, 2), "half", r"The ratio of consecutive terms of a rational function of $n$ tends to $1$, not $\dfrac{1}{2}$.")]
    tx = rf"\dfrac{{(n!)^{{2}}}}{{(2n)!}}"
    return tx, Rational(1, 4), [(Integer(4), "four", r"This is the reciprocal. The ratio test uses $\dfrac{a_{n+1}}{a_n}$."), (Rational(1, 2), "half", r"This counts only one factor of $2$. The ratio is $\dfrac{(n+1)^{2}}{(2n+2)(2n+1)} \to \dfrac{1}{4}$."), (Integer(2), "two", r"This counts only one factor of $2$ and inverts the ratio."), (1, "one", r"This treats the factorial factors as canceling completely. They leave $\dfrac{(n+1)^{2}}{(2n+2)(2n+1)} \to \dfrac{1}{4}$.")]

def rho_tex(v):
    return r"\infty" if v == oo else L(v)

@T("10.8")
def t108_limit(r):
    tx, rho, ws = fam108(r)
    stem = rf"For the series ${SD(tx)}$, let $\rho = \displaystyle\lim_{{n \to \infty}} \left|\dfrac{{a_{{n+1}}}}{{a_n}}\right|$. What is $\rho$?"
    why = rf"Simplifying $\dfrac{{a_{{n+1}}}}{{a_n}}$ and taking the limit gives $\rho = {D(rho_tex(rho))}$."
    cands = [(w[0], rho_tex(sympify(w[0])), w[2]) for w in ws]
    return it("moderate", "10.8", D(stem), (rho_tex(rho), why), pick(r, rho, cands))

@T("10.8")
def t108_conclusion(r):
    tx, rho, ws = fam108(r)
    stem = rf"What does the ratio test show about the series ${SD(tx)}$?"
    rt = D(rho_tex(rho))
    if rho < 1:
        key = text_choice("The series converges."); why = rf"$\rho = {rt} < 1$, so the series converges absolutely by the ratio test."
        wr = [(text_choice("The series diverges."), rf"The series diverges only when $\rho > 1$. Here $\rho = {rt} < 1$."), (text_choice("The ratio test is inconclusive."), rf"The test is inconclusive only when $\rho = 1$. Here $\rho = {rt}$."), (text_choice(rf"The series converges to ${rt}$."), r"The value of $\rho$ is not the sum of the series.")]
    elif rho == 1:
        key = text_choice("The ratio test is inconclusive."); why = r"$\rho = 1$, so the ratio test gives no information about convergence."
        wr = [(text_choice("The series converges."), r"$\rho = 1$ does not mean convergence. The test is inconclusive when $\rho = 1$."), (text_choice("The series diverges."), r"$\rho = 1$ does not mean divergence. The test is inconclusive when $\rho = 1$."), (text_choice("The series converges to $1$."), r"The value of $\rho$ is not the sum of the series.")]
    else:
        key = text_choice("The series diverges."); why = rf"$\rho = {rt} > 1$, so the series diverges by the ratio test."
        wr = [(text_choice("The series converges."), rf"The series converges only when $\rho < 1$. Here $\rho = {rt}$."), (text_choice("The ratio test is inconclusive."), rf"The test is inconclusive only when $\rho = 1$. Here $\rho = {rt}$."), (text_choice("The series converges, because the terms approach $0$."), r"Terms that approach $0$ do not guarantee convergence, and here the ratio test shows the terms do not decrease fast enough.")]
    return it("easy", "10.8", D(stem), (key, why), wr)

@T("10.8")
def t108_which_ratio_conv(r):
    conv = r.choice([True, False])
    def pool(wantconv):
        for _ in range(30):
            tx, rho, ws = fam108(r)
            if (rho < 1) == wantconv and rho != 1:
                return tx, rho
        raise Skip("none")
    ks = pool(conv); ws = []
    for _ in range(20):
        w = pool(not conv) if r.random() < 0.7 else None
        if w is None:
            tx, rho, _w = fam108(r, 7); w = (tx, rho)
        if all(w[0] != v[0] for v in ws): ws.append(w)
        if len(ws) == 3: break
    if len(ws) < 3: raise Skip("few")
    stem = f"For which of the following series does the ratio test show that the series {'converges' if conv else 'diverges'}?"
    def wy(rho):
        rt = D(rho_tex(rho))
        if rho == 1: return rf"For this series $\rho = 1$, so the ratio test is inconclusive."
        return rf"For this series $\rho = {rt}$, so the ratio test shows the series {'converges' if rho < 1 else 'diverges'}, the opposite of what is asked."
    return it("moderate", "10.8", stem, (SUM(ks[0]), rf"For this series $\rho = {D(rho_tex(ks[1]))}$, so the ratio test shows the series {'converges' if conv else 'diverges'}."), [(SUM(w[0]), wy(w[1])) for w in ws])

@T("10.8")
def t108_inconclusive(r):
    tx, rho, ws = fam108(r, r.choice([7, 7, 8]))
    if rho != 1: raise Skip("not one")
    others = []
    for _ in range(25):
        t2, rho2, _w = fam108(r, r.choice([0, 1, 2, 3, 4, 5, 6]))
        if rho2 != 1 and all(t2 != o[0] for o in others): others.append((t2, rho2))
        if len(others) == 3: break
    if len(others) < 3: raise Skip("few")
    stem = "For which of the following series is the ratio test inconclusive?"
    why = r"For this series $\left|\dfrac{a_{n+1}}{a_n}\right| \to 1$, so the ratio test gives no information."
    def wy(rho2):
        rt = D(rho_tex(rho2))
        return rf"For this series $\rho = {rt}$, so the ratio test is conclusive: the series {'converges' if rho2 < 1 else 'diverges'}."
    return it("moderate", "10.8", stem, (SUM(tx), why), [(SUM(o[0]), wy(o[1])) for o in others])

@T("10.8")
def t108_expr(r):
    kind = r.choice(["fact", "poly", "nfact"])
    c = r.choice([2, 3, 4, 5, 6])
    if kind == "fact":
        b = r.choice([0, 1, 2])
        fn = "n!" if b == 0 else f"(n+{b})!"
        tx = rf"\dfrac{{{c}^{{n}}}}{{{fn}}}"
        key = rf"\dfrac{{{c}}}{{n+{b + 1}}}"
        cands = [(rf"\dfrac{{{c}}}{{n+{b}}}" if b > 0 else rf"\dfrac{{{c}}}{{n}}", r"This uses $n$ in the factorial where $n + 1$ belongs, as if the ratio were $\dfrac{a_n}{a_{n-1}}$."),
                 (rf"\dfrac{{n+{b + 1}}}{{{c}}}", r"This is the reciprocal of the ratio."),
                 (rf"{c}(n+{b + 1})", r"This puts the factorial ratio in the numerator. The new factorial is in the denominator of $a_{n+1}$, so it divides."),
                 (rf"\dfrac{{{c}}}{{(n+{b + 1})!}}", rf"This does not cancel the factorials. $\dfrac{{{fn}}}{{(n+{b + 1})!}} = \dfrac{{1}}{{n+{b + 1}}}$.")]
        why = rf"$\dfrac{{a_{{n+1}}}}{{a_n}} = \dfrac{{{c}^{{n+1}}}}{{(n+{b + 1})!}}\cdot\dfrac{{{fn}}}{{{c}^{{n}}}} = \dfrac{{{c}}}{{n+{b + 1}}}$."
    elif kind == "poly":
        tx = rf"\dfrac{{(n+1)^{{2}}}}{{{c}^{{n}}}}"
        key = rf"\dfrac{{(n+2)^{{2}}}}{{{c}(n+1)^{{2}}}}"
        cands = [(rf"\dfrac{{(n+1)^{{2}}}}{{{c}n^{{2}}}}", r"This uses $n$ in place of $n+1$ where the next term is needed, as if the ratio were $\dfrac{a_n}{a_{n-1}}$."),
                 (rf"\dfrac{{{c}(n+1)^{{2}}}}{{(n+2)^{{2}}}}", r"This is the reciprocal of the ratio."),
                 (rf"\dfrac{{(n+2)^{{2}}}}{{(n+1)^{{2}}}}", rf"This leaves out the factor $\dfrac{{1}}{{{c}}}$ from ${c}^{{n+1}}$ in the denominator."),
                 (rf"\dfrac{{(n+2)^{{2}}}}{{{c}^{{n+1}}(n+1)^{{2}}}}", rf"This leaves ${c}^{{n}}$ uncanceled. The powers of ${c}$ reduce to one factor of ${c}$.")]
        why = rf"$\dfrac{{a_{{n+1}}}}{{a_n}} = \dfrac{{(n+2)^{{2}}}}{{{c}^{{n+1}}}}\cdot\dfrac{{{c}^{{n}}}}{{(n+1)^{{2}}}} = \dfrac{{(n+2)^{{2}}}}{{{c}(n+1)^{{2}}}}$."
    else:
        tx = rf"\dfrac{{n!}}{{{c}^{{n}}}}"
        key = rf"\dfrac{{n+1}}{{{c}}}"
        cands = [(rf"\dfrac{{n}}{{{c}}}", r"This uses $n$ where $n+1$ belongs, as if the ratio were $\dfrac{a_n}{a_{n-1}}$."),
                 (rf"\dfrac{{{c}}}{{n+1}}", r"This is the reciprocal of the ratio."),
                 (rf"\dfrac{{(n+1)!}}{{{c}}}", r"This does not cancel $n!$. $\dfrac{(n+1)!}{n!} = n+1$."),
                 (rf"{c}(n+1)", r"This multiplies by ${c}$ when it should divide: the new power of ${c}$ is in the denominator.".replace("{c}", str(c)))]
        why = rf"$\dfrac{{a_{{n+1}}}}{{a_n}} = \dfrac{{(n+1)!}}{{{c}^{{n+1}}}}\cdot\dfrac{{{c}^{{n}}}}{{n!}} = \dfrac{{n+1}}{{{c}}}$."
    stem = rf"For $a_n = {tx}$, which expression equals $\dfrac{{a_{{n+1}}}}{{a_n}}$ after simplifying?"
    return it("moderate", "10.8", D(stem), (key, why), pick(r, key, [(c_[0], c_[0], c_[1]) for c_ in cands]))

@T("10.8")
def t108_k(r):
    m = r.choice([2, 3, 4, 5, 6, 7, 8, 9]); form = r.choice(["a", "b"]); e = r.choice([1, 2, 3])
    if form == "a":
        tx = rf"\dfrac{{n^{{{e}}}\,k^{{n}}}}{{{m}^{{n}}}}" if e > 1 else rf"\dfrac{{n\,k^{{n}}}}{{{m}^{{n}}}}"
        stem = rf"For $k > 0$, for which values of $k$ does the ratio test show that ${SD(tx)}$ converges?"
        key = rf"0 < k < {m}"
        why = rf"$\rho = \displaystyle\lim_{{n \to \infty}} \dfrac{{(n+1)^{{{e}}}k^{{n+1}}}}{{{m}^{{n+1}}}}\cdot\dfrac{{{m}^{{n}}}}{{n^{{{e}}}k^{{n}}}} = \dfrac{{k}}{{{m}}}$. The series converges when $\dfrac{{k}}{{{m}}} < 1$, that is, $0 < k < {m}$."
        cands = [(f"1", rf"0 < k \le {m}", rf"At $k = {m}$, $\rho = 1$ and the ratio test is inconclusive. It does not show convergence."),
                 (f"2", rf"k > {m}", rf"For $k > {m}$, $\rho > 1$, so the series diverges."),
                 (f"3", rf"0 < k < \dfrac{{1}}{{{m}}}", rf"This inverts the ratio, using $\rho = {m}k$ instead of $\dfrac{{k}}{{{m}}}$."),
                 (f"4", rf"0 < k < {m * m}", rf"This squares the base, solving $\dfrac{{k}}{{{m * m}}} < 1$ or similar. The condition is $\dfrac{{k}}{{{m}}} < 1$.")]
    else:
        tx = rf"\dfrac{{{m}^{{n}}}}{{k^{{n}}\,n^{{{e + 1}}}}}"
        stem = rf"For $k > 0$, for which values of $k$ does the ratio test show that ${SD(tx)}$ converges?"
        key = rf"k > {m}"
        why = rf"$\rho = \displaystyle\lim_{{n \to \infty}} \dfrac{{{m}^{{n+1}}}}{{k^{{n+1}}(n+1)^{{{e + 1}}}}}\cdot\dfrac{{k^{{n}}n^{{{e + 1}}}}}{{{m}^{{n}}}} = \dfrac{{{m}}}{{k}}$. The series converges when $\dfrac{{{m}}}{{k}} < 1$, that is, $k > {m}$."
        cands = [(f"1", rf"k \ge {m}", rf"At $k = {m}$, $\rho = 1$ and the ratio test is inconclusive. It does not show convergence."),
                 (f"2", rf"0 < k < {m}", rf"For $k < {m}$, $\rho > 1$, so the series diverges."),
                 (f"3", rf"k > \dfrac{{1}}{{{m}}}", rf"This inverts the ratio, using $\rho = \dfrac{{k}}{{{m}}}$ instead of $\dfrac{{{m}}}{{k}}$."),
                 (f"4", rf"k > {m * m}", rf"This squares the base. The condition is $\dfrac{{{m}}}{{k}} < 1$.")]
    return it("moderate", "10.8", D(stem), (key, why), pick(r, key, [(c_[1], c_[1], c_[2]) for c_ in cands]))

# ---------------------------------------------------------------- 10.9 absolute and conditional convergence
ABS_, COND_, DIV_ = "abs", "cond", "div"

def entry109(r, cls):
    c = r.choice([1, 2, 3, 4, 5]); sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"])
    if cls == ABS_:
        k = r.randrange(5)
        if k == 0:
            q = r.choice([Rational(3, 2), 2, 3, Rational(5, 2)])
            return rf"\dfrac{{{sg}}}{{{ptex(q)}}}", 1, rf"$\sum |a_n| = \sum \dfrac{{1}}{{{ptex(q)}}}$ is a $p$-series with $p = {fr(q)} > 1$, so it converges. The series converges absolutely."
        if k == 1:
            return rf"\dfrac{{{sg}}}{{n^{{2}}+{c}}}", 1, r"$\sum |a_n|$ is smaller than the convergent $p$-series $\sum \dfrac{1}{n^{2}}$, so it converges. The series converges absolutely."
        if k == 2:
            b = r.choice([2, 3, 4, 5])
            return rf"\dfrac{{{sg}\,n}}{{{b}^{{n}}}}", 1, rf"By the ratio test, $\left|\dfrac{{a_{{n+1}}}}{{a_n}}\right| \to \dfrac{{1}}{{{b}}} < 1$, so $\sum |a_n|$ converges. The series converges absolutely."
        if k == 3:
            return rf"\dfrac{{{sg}}}{{n!}}", 1, r"By the ratio test, $\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{1}{n+1} \to 0 < 1$, so $\sum |a_n|$ converges. The series converges absolutely."
        return rf"\dfrac{{{sg}\,{c}^{{n}}}}{{n!}}", 1, rf"By the ratio test, $\left|\dfrac{{a_{{n+1}}}}{{a_n}}\right| = \dfrac{{{c}}}{{n+1}} \to 0 < 1$, so $\sum |a_n|$ converges. The series converges absolutely."
    if cls == COND_:
        k = r.randrange(6)
        if k == 0:
            return rf"\dfrac{{{sg}}}{{n}}", 1, r"$\sum |a_n| = \sum \dfrac{1}{n}$ is the harmonic series, which diverges. The terms $\dfrac{1}{n}$ decrease to $0$, so the alternating series test shows $\sum a_n$ converges. The series converges conditionally."
        if k == 1:
            return rf"\dfrac{{{sg}}}{{\sqrt{{n+{c}}}}}", 1, r"$\sum |a_n|$ behaves like the $p$-series with $p = \dfrac{1}{2}$, which diverges. The terms decrease to $0$, so the alternating series test shows $\sum a_n$ converges. The series converges conditionally."
        if k == 2:
            return rf"\dfrac{{{sg}}}{{n+{c}}}", 1, rf"$\sum |a_n| = \sum \dfrac{{1}}{{n+{c}}}$ diverges by comparison with the harmonic series. The terms decrease to $0$, so the alternating series test shows $\sum a_n$ converges. The series converges conditionally."
        if k == 3:
            q = r.choice([Rational(1, 2), Rational(2, 3), Rational(3, 4), Rational(1, 3)])
            return rf"\dfrac{{{sg}}}{{{ptex(q)}}}", 1, rf"$\sum |a_n|$ is a $p$-series with $p = {fr(q)} \le 1$, so it diverges. The terms decrease to $0$, so the alternating series test shows $\sum a_n$ converges. The series converges conditionally."
        if k == 4:
            return rf"\dfrac{{{sg}\,n}}{{n^{{2}}+{c}}}", 1, rf"$\sum |a_n|$ diverges by limit comparison with $\sum \dfrac{{1}}{{n}}$. The terms $\dfrac{{n}}{{n^{{2}}+{c}}}$ decrease to $0$ for large $n$, so the alternating series test shows $\sum a_n$ converges. The series converges conditionally."
        return rf"\dfrac{{{sg}}}{{\ln(n+{c})}}", 1, rf"$\sum |a_n| = \sum \dfrac{{1}}{{\ln(n+{c})}}$ diverges by comparison with $\sum \dfrac{{1}}{{n+{c}}}$, since $\ln(n+{c}) < n+{c}$. The terms decrease to $0$, so the alternating series test shows $\sum a_n$ converges. The series converges conditionally."
    k = r.randrange(4)
    if k == 0:
        return rf"\dfrac{{{sg}\,n}}{{n+{c}}}", 1, r"The terms do not approach $0$, so the series diverges by the $n$th term test."
    if k == 1:
        return rf"{sg}\left(1 + \dfrac{{1}}{{n}}\right)", 1, r"The terms do not approach $0$, so the series diverges by the $n$th term test."
    if k == 2:
        b = r.choice([2, 3, 4])
        return rf"\dfrac{{{sg}\,{b + 1}^{{n}}}}{{{b}^{{n}}}}", 1, rf"The terms have absolute value $\left(\dfrac{{{b + 1}}}{{{b}}}\right)^{{n}}$, which grows without bound. The series diverges by the $n$th term test."
    return rf"\dfrac{{{sg}\,n!}}{{{c + 1}^{{n}}}}", 1, rf"By the ratio test, $\left|\dfrac{{a_{{n+1}}}}{{a_n}}\right| = \dfrac{{n+1}}{{{c + 1}}} \to \infty$, so the terms do not approach $0$. The series diverges."

NAMES109 = {ABS_: "absolutely", COND_: "conditionally", DIV_: "diverges"}

@T("10.9")
def t109_which(r):
    kind = r.choice([ABS_, COND_, COND_, DIV_])
    others = {ABS_: [COND_, COND_, DIV_], COND_: [ABS_, DIV_, ABS_], DIV_: [ABS_, COND_, ABS_]}[kind]
    k = entry109(r, kind); ws = [entry109(r, o) for o in others]
    allt = [k[0]] + [w[0] for w in ws]
    if len(set(allt)) < 4: raise Skip("same")
    stem = {ABS_: "Which of the following series converges absolutely?", COND_: "Which of the following series converges conditionally?", DIV_: "Which of the following series diverges?"}[kind]
    wr = [(SUM(w[0], 1), w[2]) for w in ws]
    return it("moderate", "10.9", stem, (SUM(k[0], 1), k[2]), wr)

CHOICES109 = {ABS_: text_choice("The series converges absolutely."), COND_: text_choice("The series converges conditionally."), DIV_: text_choice("The series diverges."), "none": text_choice("The convergence cannot be determined from the alternating series test alone.")}

@T("10.9")
def t109_classify(r):
    cls = r.choice([ABS_, COND_, COND_, DIV_])
    e = entry109(r, cls)
    stem = rf"Which statement describes the series ${SD(e[0], e[1])}$?"
    wy = {ABS_: r"$\sum |a_n|$ converges, so the series converges absolutely, not just conditionally or not at all.",
          COND_: r"The series converges, but $\sum |a_n|$ diverges, so the convergence is only conditional.",
          DIV_: r"The terms do not approach $0$, so the series diverges.",
          "none": r"The tests in this unit settle the question for this series."}
    wrong = {}
    if cls == ABS_:
        wrong = {COND_: r"The series of absolute values converges, so the convergence is absolute, not conditional.", DIV_: r"The series converges, because $\sum |a_n|$ converges.", "none": wy["none"]}
    elif cls == COND_:
        wrong = {ABS_: r"$\sum |a_n|$ diverges, so the convergence is not absolute.", DIV_: r"The alternating series test shows the series converges.", "none": wy["none"]}
    else:
        wrong = {ABS_: r"The terms do not approach $0$, so neither $\sum a_n$ nor $\sum |a_n|$ converges.", COND_: r"The terms do not approach $0$, so the series does not converge at all.", "none": wy["none"]}
    return it("moderate", "10.9", D(stem), (CHOICES109[cls], e[2]), [(CHOICES109[k], v) for k, v in wrong.items()])

@T("10.9")
def t109_param(r):
    a = r.choice([1, 2, 3, 4]); b = r.choice([0, 1, 2]); mode = r.choice(["cond", "abs"])
    ex = L(a * pp - b)
    sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"])
    t0 = Rational(b, a); t1 = Rational(b + 1, a)
    if mode == "cond":
        stem = rf"For which values of $p$ does the series ${SD(rf'\dfrac{{{sg}}}{{n^{{{ex}}}}}')}$ converge conditionally?"
        key = rf"{fr(t0)} < p \le {fr(t1)}"
        why = rf"The series converges (alternating series test) when ${ex} > 0$, and converges absolutely when ${ex} > 1$. It converges conditionally when $0 < {ex} \le 1$, that is, ${fr(t0)} < p \le {fr(t1)}$."
        cands = [(f"1", rf"{fr(t0)} < p < {fr(t1)}", rf"This leaves out $p = {fr(t1)}$, where the exponent is $1$. There $\sum |a_n|$ is the harmonic series and the alternating series converges conditionally."),
                 (f"2", rf"p > {fr(t1)}", r"This is the condition for absolute convergence."),
                 (f"3", rf"p > {fr(t0)}", r"This is the condition for convergence of any kind. It includes the values where the series converges absolutely."),
                 (f"4", rf"{fr(t0)} \le p \le {fr(t1)}", rf"This includes $p = {fr(t0)}$, where the exponent is $0$ and the terms do not approach $0$.")]
    else:
        stem = rf"For which values of $p$ does the series ${SD(rf'\dfrac{{{sg}}}{{n^{{{ex}}}}}')}$ converge absolutely?"
        key = rf"p > {fr(t1)}"
        why = rf"$\sum |a_n| = \sum \dfrac{{1}}{{n^{{{ex}}}}}$ is a $p$-series that converges when ${ex} > 1$, that is, $p > {dfr(t1)}$."
        cands = [(f"1", rf"p \ge {fr(t1)}", rf"At $p = {fr(t1)}$ the exponent is $1$, $\sum |a_n|$ is harmonic and diverges."),
                 (f"2", rf"p > {fr(t0)}", r"This is the condition for the alternating series to converge. It includes the values where convergence is only conditional."),
                 (f"3", rf"p > {fr(t1 - Rational(1, a))}" if a > 1 else f"3", rf"This solves ${ex} > 0$ in a way that misses the shift, and leaves out the requirement that the exponent exceed $1$."),
                 (f"4", rf"p < {fr(t1)}", r"This reverses the inequality.")]
    return it("difficult", "10.9", D(stem), (key, why), pick(r, key, [(c_[1], c_[1], c_[2]) for c_ in cands if c_[1] != "3"]))

@T("10.9", max=8)
def t109_concept(r):
    form = r.choice([1, 2, 3, 4])
    if form == 1:
        stem = r"The series $\sum a_n$ converges, but $\sum |a_n|$ diverges. Which statement is true?"
        key = text_choice(r"$\sum a_n$ converges conditionally.")
        why = r"A series that converges while the series of its absolute values diverges is conditionally convergent."
        wr = [(text_choice(r"$\sum a_n$ converges absolutely."), r"Absolute convergence means $\sum |a_n|$ converges."), (text_choice(r"$\sum a_n$ diverges."), r"The problem says $\sum a_n$ converges."), (text_choice(r"$\sum a_n$ must be an alternating series with decreasing terms."), r"Conditional convergence can occur for other types of series as well, and the statement does not give the form of $a_n$.")]
    elif form == 2:
        stem = r"The series $\sum |a_n|$ converges. Which statement must be true?"
        key = text_choice(r"$\sum a_n$ converges absolutely, and therefore converges.")
        why = r"If $\sum |a_n|$ converges, $\sum a_n$ converges absolutely, and every absolutely convergent series converges."
        wr = [(text_choice(r"$\sum a_n$ converges conditionally."), r"Conditional convergence requires $\sum |a_n|$ to diverge."), (text_choice(r"$\sum a_n$ diverges."), r"Absolute convergence implies convergence."), (text_choice(r"$\sum a_n$ converges only if its terms alternate in sign."), r"Absolute convergence implies convergence whatever the signs of the terms.")]
    elif form == 3:
        stem = r"The series $\sum a_n$ diverges. Which statement must be true?"
        key = text_choice(r"$\sum |a_n|$ diverges.")
        why = r"If $\sum |a_n|$ converged, then $\sum a_n$ would converge absolutely and hence converge. So $\sum |a_n|$ must diverge."
        wr = [(text_choice(r"$\sum |a_n|$ converges."), r"If $\sum |a_n|$ converged, $\sum a_n$ would converge."), (text_choice(r"$\sum a_n$ converges conditionally."), r"A conditionally convergent series converges. This one diverges."), (text_choice(r"$\sum |a_n|$ may converge or diverge."), r"Absolute convergence implies convergence, so a divergent $\sum a_n$ forces $\sum |a_n|$ to diverge.")]
    else:
        stem = r"Which of the following statements about a series $\sum a_n$ is true?"
        key = text_choice(r"If $\sum |a_n|$ converges, then $\sum a_n$ converges.")
        why = r"Absolute convergence implies convergence."
        wr = [(text_choice(r"If $\sum a_n$ converges, then $\sum |a_n|$ converges."), r"The series $\sum \dfrac{(-1)^{n}}{n}$ converges, but $\sum \dfrac{1}{n}$ diverges."),
              (text_choice(r"If $\lim a_n = 0$, then $\sum a_n$ converges."), r"The harmonic series has terms that approach $0$ and diverges."),
              (text_choice(r"If $\sum a_n$ diverges, then $\sum |a_n|$ converges."), r"If $\sum |a_n|$ converged, then $\sum a_n$ would converge.")]
    return it("easy", "10.9", stem, (key, why), wr)

@T("10.9")
def t109_trig(r):
    q = r.choice([Rational(3, 2), 2, 3, Rational(5, 2), 4]); c = r.choice([1, 2, 3]); fn = r.choice(["\\sin", "\\cos"])
    arg = "n" if c == 1 else f"{c}n"
    stem = rf"Which statement describes the series ${SD(rf'\dfrac{{{fn}({arg})}}{{{ptex(q)}}}')}$?"
    key = CHOICES109[ABS_]
    why = rf"Since $|{fn}({arg})| \le 1$, $|a_n| \le \dfrac{{1}}{{{ptex(q)}}}$, and this $p$-series with $p = {fr(q)} > 1$ converges. By direct comparison $\sum |a_n|$ converges, so the series converges absolutely."
    wr = [(CHOICES109[COND_], r"The series of absolute values converges by comparison with a convergent $p$-series, so the convergence is absolute."),
          (CHOICES109[DIV_], r"The terms approach $0$, and the series of absolute values converges by comparison, so the series converges."),
          (CHOICES109["none"], r"The comparison with a convergent $p$-series settles the question. The series is not alternating, so the alternating series test is not the tool to use.")]
    return it("moderate", "10.9", D(stem), (key, why), wr)


# ---------------------------------------------------------------- 10.10 alternating series error bound
FAM1010 = [(r"\dfrac{1}{n^{2}}", lambda k: Rational(1, k * k), (1,)), (r"\dfrac{1}{n^{3}+1}", lambda k: Rational(1, k ** 3 + 1), (0, 1)),
           (r"\dfrac{1}{2n+1}", lambda k: Rational(1, 2 * k + 1), (0, 1)), (r"\dfrac{1}{n!}", lambda k: Rational(1, math.factorial(k)), (0, 1)),
           (r"\dfrac{1}{2^{n}}", lambda k: Rational(1, 2 ** k), (0, 1)), (r"\dfrac{1}{n^{2}+1}", lambda k: Rational(1, k * k + 1), (0, 1)),
           (r"\dfrac{1}{n^{3}}", lambda k: Rational(1, k ** 3), (1,)), (r"\dfrac{1}{3n+2}", lambda k: Rational(1, 3 * k + 2), (0, 1)),
           (r"\dfrac{n}{n^{3}+1}", lambda k: Rational(k, k ** 3 + 1), (1,)), (r"\dfrac{1}{(n+1)^{2}}", lambda k: Rational(1, (k + 1) ** 2), (0, 1))]

def alt_series(r):
    tx, f, starts = r.choice(FAM1010); s = r.choice(starts); sg = r.choice([0, 1])
    sgn_t = "(-1)^{n}" if sg == 0 else "(-1)^{n+1}"
    term = lambda k: (-1) ** (k + sg) * f(k)
    return tx, f, s, sgn_t, term

@T("10.10")
def t1010_bound_next(r):
    tx, f, s, sgn_t, term = alt_series(r); N = r.choice([3, 4, 5, 6])
    key = f(s + N)
    stem = rf"Let $S_{{{N}}}$ be the sum of the first ${N}$ terms of the convergent series ${SD(rf'{sgn_t}\,{tx}', s)}$, and let $S$ be the sum of the series. Which value is the error bound for $\left|S - S_{{{N}}}\right|$ given by the alternating series error bound?"
    why = rf"The error is at most the absolute value of the first omitted term. The first ${N}$ terms use $n = {s}$ through $n = {s + N - 1}$, so the first omitted term is the one for $n = {s + N}$, with absolute value ${dfr(key)}$."
    cands = [(f(s + N - 1), fr(f(s + N - 1)), rf"This is the absolute value of the last term used, the term for $n = {s + N - 1}$. The bound uses the first term omitted."),
             (f(s + N + 1), fr(f(s + N + 1)), rf"This skips a term. The first omitted term is the one for $n = {s + N}$."),
             (f(N), fr(f(N)), rf"This uses the term for $n = {N}$, ignoring that the series starts at $n = {s}$."),
             (f(s + N) + f(s + N + 1), fr(f(s + N) + f(s + N + 1)), r"This adds two omitted terms. The bound is the first omitted term alone."),
             (f(N + 1), fr(f(N + 1)), rf"This uses the term for $n = {N + 1}$, ignoring that the series starts at $n = {s}$.")]
    return it("moderate", "10.10", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.10")
def t1010_how_many(r):
    tx, f, s, sgn_t, term = alt_series(r)
    eps = r.choice([Rational(1, 10), Rational(1, 100), Rational(1, 1000), Rational(1, 50), Rational(1, 200), Rational(5, 1000), Rational(1, 20)])
    N = 1
    while f(s + N) >= eps:
        N += 1
        if N > 5000: raise Skip("big")
    if N < 2: raise Skip("trivial")
    epst = {Rational(1, 10): "0.1", Rational(1, 100): "0.01", Rational(1, 1000): "0.001", Rational(1, 50): "0.02", Rational(1, 200): "0.005", Rational(5, 1000): "0.005", Rational(1, 20): "0.05"}[eps]
    stem = rf"The series ${SD(rf'{sgn_t}\,{tx}', s)}$ converges. Using the alternating series error bound, what is the least number of terms $N$ that must be added so that $\left|S - S_N\right| < {epst}$?"
    why = rf"The error after $N$ terms is at most the absolute value of the first omitted term, the term for $n = {('N' if s == 0 else str(s) + ' + N')}$. For $N = {N - 1}$ that value is ${dfr(f(s + N - 1))}$, which is not less than ${epst}$. For $N = {N}$ it is ${dfr(f(s + N))}$, which is less than ${epst}$. So $N = {N}$."
    cands = [(N - 1, str(N - 1), rf"With ${N - 1}$ terms the bound is ${dfr(f(s + N - 1))}$, which is not less than ${epst}$."),
             (N + 1, str(N + 1), rf"Adding ${N}$ terms is already enough, so ${N + 1}$ is more terms than needed."),
             (N + s + 1 if s else N + 2, str(N + s + 1 if s else N + 2), r"This is more terms than needed."),
             (N + 2, str(N + 2), r"This is more terms than needed."),
             (int(1 / eps), str(int(1 / eps)), rf"This is $\dfrac{{1}}{{\varepsilon}}$, which is the number of terms for a different series. Here the bound is ${tx.replace('n', 'N') if False else ''}$ the first omitted term, so the count depends on the formula.".replace("$ the", " the").replace("is $$", "is ")) ]
    cands[-1] = (int(1 / eps), str(int(1 / eps)), r"This takes the number of terms to be $\dfrac{1}{\varepsilon}$, which is the answer for $\dfrac{1}{n}$. The bound here depends on the formula for the terms.")
    return it("moderate", "10.10", D(stem), (str(N), why), pick(r, N, cands))

@T("10.10")
def t1010_direction(r):
    tx, f, s, sgn_t, term = alt_series(r); N = r.choice([3, 4, 5, 6])
    nxt = term(s + N)
    under = nxt > 0   # S_N below S when the first omitted term is positive
    b_ = f(s + N); lastb = f(s + N - 1)
    def tc(u, bnd):
        return text_choice(rf"$S_{{{N}}}$ is {'less' if u else 'greater'} than $S$, and the error is less than ${fr(bnd)}$.")
    stem = rf"Let $S_{{{N}}}$ be the sum of the first ${N}$ terms of the convergent series ${SD(rf'{sgn_t}\,{tx}', s)}$, and let $S$ be its sum. Which statement is true?"
    sign_w = "positive" if nxt > 0 else "negative"
    why = rf"The first omitted term, for $n = {s + N}$, is {sign_w}, so the remaining terms add a total that is {sign_w}. That makes $S_{{{N}}}$ {'less' if under else 'greater'} than $S$. The error is less than the size of that first omitted term, ${dfr(b_)}$."
    cands = [(tc(not under, b_), rf"The first omitted term is {sign_w}, so the remaining terms add a {sign_w} total and $S_{{{N}}}$ is {'less' if under else 'greater'} than $S$."),
             (tc(under, lastb), rf"The bound uses the first omitted term, ${dfr(b_)}$, not the last term used."),
             (tc(not under, lastb), rf"This has the direction reversed, and the bound uses the last term used instead of the first omitted term, ${dfr(b_)}$.")]
    return it("difficult", "10.10", D(stem), (tc(under, b_), why), cands)

def intv(lo, hi):
    return rf"\left[{fr(lo)}, {fr(hi)}\right]"

@T("10.10")
def t1010_interval(r):
    tx, f, s, sgn_t, term = alt_series(r); N = r.choice([2, 3, 4])
    SN = sum(term(k) for k in range(s, s + N)); b_ = f(s + N)
    key = intv(SN - b_, SN + b_)
    stem = rf"The series ${SD(rf'{sgn_t}\,{tx}', s)}$ converges to a sum $S$. The sum of its first ${N}$ terms is $S_{{{N}}} = {dfr(SN)}$. Which interval is guaranteed to contain $S$ by the alternating series error bound, using the first omitted term?"
    why = rf"$\left|S - S_{{{N}}}\right| \le {dfr(b_)}$, the first omitted term, so $S$ lies in $\left[{dfr(SN)} - {dfr(b_)}, {dfr(SN)} + {dfr(b_)}\right] = {key}$."
    lb = f(s + N - 1); lb2 = f(s + N + 1)
    cands = [(intv(SN - lb, SN + lb), intv(SN - lb, SN + lb), rf"This uses the last term used, ${dfr(lb)}$, as the error bound. The bound is the first omitted term."),
             (intv(SN - lb2, SN + lb2), intv(SN - lb2, SN + lb2), rf"This uses the term after the first omitted term, ${dfr(lb2)}$."),
             (intv(SN, SN + b_), intv(SN, SN + b_), r"This keeps only one side. The error bound does not say which side the sum is on without checking the sign of the first omitted term."),
             (intv(SN - 2 * b_, SN + 2 * b_), intv(SN - 2 * b_, SN + 2 * b_), r"This doubles the error bound.")]
    return it("difficult", "10.10", D(stem), (key, why), pick(r, key, [(c_[1], c_[1], c_[2]) for c_ in cands]))

FAM1010C = [(r"\dfrac{1}{\sqrt{n^{3}+1}}", lambda k: 1 / math.sqrt(k ** 3 + 1)), (r"\dfrac{1}{n\ln(n+1)}", lambda k: 1 / (k * math.log(k + 1))),
            (r"\dfrac{1}{n^{2}+\ln n}", lambda k: 1 / (k * k + math.log(k))), (r"\dfrac{1}{n\sqrt{n+2}}", lambda k: 1 / (k * math.sqrt(k + 2))),
            (r"\dfrac{\ln(n+1)}{n^{3}}", lambda k: math.log(k + 1) / k ** 3), (r"\dfrac{1}{e^{n}+n}", lambda k: 1 / (math.exp(k) + k)),
            (r"\dfrac{1}{\sqrt{n}\,(n+1)}", lambda k: 1 / (math.sqrt(k) * (k + 1)))]

@T("10.10")
def t1010_calc_bound(r):
    tx, f = r.choice(FAM1010C); N = r.choice([4, 5, 6, 7, 8]); sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"])
    key = f(N + 1)
    stem = rf"Let $S_{{{N}}}$ be the sum of the first ${N}$ terms of the series ${SD(rf'{sg}\,{tx}')}$, which converges to $S$. According to the alternating series error bound, $\left|S - S_{{{N}}}\right|$ is at most what value? Give the value to three decimal places."
    why = rf"The bound is the first omitted term, for $n = {N + 1}$: ${tx.replace('n', str(N + 1)) if False else ''}$".replace("$$", "")
    why = rf"The first ${N}$ terms use $n = 1$ through $n = {N}$, so the first omitted term is the one for $n = {N + 1}$. Its absolute value is approximately ${dec(key)}$, which is the error bound."
    cands = [(dec(f(N)), dec(f(N)), rf"This is the absolute value of the last term used, for $n = {N}$. The bound uses the first omitted term."),
             (dec(f(N + 2)), dec(f(N + 2)), rf"This skips a term. The first omitted term is the one for $n = {N + 1}$."),
             (dec(f(N + 1) + f(N + 2)), dec(f(N + 1) + f(N + 2)), r"This adds two omitted terms. The bound is the first omitted term alone."),
             (dec(sum(f(k) for k in range(1, N + 1))), dec(sum(f(k) for k in range(1, N + 1))), r"This adds the absolute values of the terms used. That is not an error bound.")]
    return it("moderate", "10.10", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.10")
def t1010_calc_sum(r):
    tx, f = r.choice(FAM1010C); N = r.choice([3, 4, 5, 6]); sg = r.choice([0, 1]); sgt = "(-1)^{n}" if sg == 0 else "(-1)^{n+1}"
    S = lambda M: sum((-1) ** (k + sg) * f(k) for k in range(1, M + 1))
    key = S(N)
    stem = rf"The series ${SD(rf'{sgt}\,{tx}')}$ converges. What is $S_{{{N}}}$, the sum of its first ${N}$ terms? Give the value to three decimal places."
    why = rf"Add the first ${N}$ terms, with alternating signs, on a calculator: $S_{{{N}}} \approx {dec(key)}$."
    cands = [(dec(S(N - 1)), dec(S(N - 1)), rf"This is $S_{{{N - 1}}}$, one term short."),
             (dec(S(N + 1)), dec(S(N + 1)), rf"This is $S_{{{N + 1}}}$, one term too many."),
             (dec(sum(f(k) for k in range(1, N + 1))), dec(sum(f(k) for k in range(1, N + 1))), r"This adds the absolute values of the terms and ignores the alternating signs."),
             (dec(key + f(N + 1)), dec(key + f(N + 1)), rf"This adds the first omitted term to $S_{{{N}}}$, which gives a different partial sum.")]
    return it("moderate", "10.10", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

# ---------------------------------------------------------------- 10.11 Taylor polynomial approximations
def coef_tex(c):
    c = sympify(c)
    return L(c)

def poly_tex(cs, a, var=True):
    """Polynomial sum c_k (x - a)^k in ascending order, as LaTeX (cs a list of sympy coefficients)."""
    base = "x" if a == 0 else rf"(x {pm(-a)})"
    parts = []
    for k, c in enumerate(cs):
        c = sympify(c)
        if c == 0: continue
        if k == 0:
            parts.append(L(c)); continue
        pw = base if k == 1 else (rf"{base}^{{{k}}}" if a != 0 else rf"x^{{{k}}}")
        mag = abs(c)
        co = "" if mag == 1 else (L(mag) if mag.is_Integer else D(L(mag)))
        parts.append(("-" if c < 0 else "+") + " " + co + pw if parts else (("-" if c < 0 else "") + co + pw))
    if not parts: return "0"
    s = parts[0]
    for p_ in parts[1:]:
        s += " " + p_
    return s

def tc_(f, a, n):
    return [sympify(diff(f, x, k).subs(x, a)) / factorial(k) for k in range(n + 1)]

def dv_(f, a, n):
    return [sympify(diff(f, x, k).subs(x, a)) for k in range(n + 1)]

FN1011 = lambda r: r.choice([
    (lambda k: exp(k * x), "e^{kx}", 0), (lambda k: sin(k * x), "sin", 0), (lambda k: cos(k * x), "cos", 0),
    (lambda k: log(x), "ln", 1), (lambda k: sqrt(x), "sqrt", 4), (lambda k: 1 / x, "inv", 2), (lambda k: log(1 + k * x), "ln1", 0), (lambda k: exp(x), "ex", 1)])

@T("10.11")
def t1011_coeff(r):
    ff, nm, a = FN1011(r); k = r.choice([2, 3, 4, 5]); j = r.choice([2, 3, 4])
    if nm == "sqrt": a = r.choice([1, 4, 9])
    if nm == "inv": a = r.choice([1, 2, 3])
    if nm == "ln": a = r.choice([1, 2])
    if nm == "ex": a = r.choice([1, 2])
    f = ff(k)
    dj = sympify(diff(f, x, j).subs(x, a)); key = dj / factorial(j)
    if key == 0: raise Skip("zero")
    fx_ = L(f)
    stem = rf"What is the coefficient of $(x {pm(-a)})^{{{j}}}$ in the Taylor polynomial for $f(x) = {fx_}$ about $x = {a}$?" if a != 0 else rf"What is the coefficient of $x^{{{j}}}$ in the Maclaurin polynomial for $f(x) = {fx_}$?"
    why = rf"The coefficient is $\dfrac{{f^{{({j})}}({a})}}{{{j}!}} = \dfrac{{{L(dj)}}}{{{factorial(j)}}} = {L(key)}$."
    dn = sympify(diff(f, x, j + 1).subs(x, a)) / factorial(j + 1)
    cands = [(dj, L(dj), rf"This is $f^{{({j})}}({a})$. The coefficient divides by ${j}! = {factorial(j)}$."),
             (dn, L(dn), rf"This uses the derivative of order ${j + 1}$ and divides by ${j + 1}!$. The coefficient of the power ${j}$ uses $f^{{({j})}}({a})$ and ${j}!$."),
             (dj / j, L(dj / j), rf"This divides by ${j}$ instead of by ${j}! = {factorial(j)}$."),
             (dj * factorial(j), L(dj * factorial(j)), rf"This multiplies by ${j}!$ instead of dividing by it.")]
    return it("moderate", "10.11", D(stem), (L(key), why), pick(r, key, cands))

@T("10.11")
def t1011_poly_derivs(r):
    a = r.choice([1, 2, 3, -1, -2, 4]); n_ = r.choice([2, 3])
    d = [r.choice([-3, -2, -1, 1, 2, 3, 4, 5, 6]) for _ in range(n_ + 1)]
    d[0] = r.choice([-2, 1, 2, 3, 4, 5]); d[2] = r.choice([-6, -4, -2, 2, 3, 4, 6, 8]) if n_ >= 2 else d[2]
    if n_ == 3: d[3] = r.choice([-6, -3, 3, 4, 6, 9, 12])
    names = [f"f({a})", f"f'({a})", f"f''({a})", f"f'''({a})"]
    given = ", ".join(rf"${names[i]} = {d[i]}$" for i in range(n_ + 1))
    key = [Rational(d[k], math.factorial(k)) for k in range(n_ + 1)]
    stem = rf"A function $f$ has {given}. What is the Taylor polynomial of degree ${n_}$ for $f$ about $x = {a}$?"
    why = rf"$P_{{{n_}}}(x) = \sum_{{k=0}}^{{{n_}}} \dfrac{{f^{{(k)}}({a})}}{{k!}}(x {pm(-a)})^{{k}} = {poly_tex(key, a)}$."
    nofact = [Rational(d[k]) for k in range(n_ + 1)]
    divk = [Rational(d[k], k) if k > 0 else Rational(d[0]) for k in range(n_ + 1)]
    cands = [(poly_tex(nofact, a), poly_tex(nofact, a), r"This leaves out the factorials, using $f^{(k)}(a)$ itself as the coefficient of $(x - a)^{k}$."),
             (poly_tex(divk, a), poly_tex(divk, a), r"This divides by $k$ instead of $k!$."),
             (poly_tex(key, 0).replace("x", "x") if False else "", "", "")]
    # powers of x in place of (x - a)
    xs = poly_tex(key, 0)
    cands[2] = (xs, xs, rf"This uses powers of $x$. A Taylor polynomial about $x = {a}$ uses powers of $(x {pm(-a)})$.")
    return it("moderate", "10.11", D(stem), (poly_tex(key, a), why), pick(r, poly_tex(key, a), cands))

@T("10.11")
def t1011_approx(r):
    a = r.choice([1, 2, 3, 0, -1]); n_ = r.choice([2, 3]); hh = r.choice([Rational(1, 2), 1, Rational(-1, 2), Rational(1, 3), 2, -1])
    d = [r.choice([-2, 1, 2, 3, 4, 5]), r.choice([-4, -3, -2, 2, 3, 4, 6]), r.choice([-6, -4, -2, 2, 4, 6, 8]), r.choice([-6, -3, 3, 6, 9, 12])][:n_ + 1]
    names = [f"f({a})", f"f'({a})", f"f''({a})", f"f'''({a})"]
    given = ", ".join(rf"${names[i]} = {d[i]}$" for i in range(n_ + 1))
    xv = a + hh
    P = lambda m_: sum(Rational(d[k], math.factorial(k)) * hh ** k for k in range(m_ + 1))
    key = P(n_)
    stem = rf"A function $f$ has {given}. The Taylor polynomial of degree ${n_}$ for $f$ about $x = {a}$ is used to approximate $f({L(xv)})$. What is the approximation?"
    why = rf"$P_{{{n_}}}({L(xv)}) = " + " + ".join(rf"\dfrac{{{d[k]}}}{{{math.factorial(k)}}}\left({L(hh)}\right)^{{{k}}}" for k in range(n_ + 1)) + rf" = {dfr(key)}$."
    cands = [(sum(Rational(d[k]) * hh ** k for k in range(n_ + 1)), None, r"This leaves out the factorials. The term of order $k$ is $\dfrac{f^{(k)}(a)}{k!}(x-a)^{k}$."),
             (P(n_ - 1), None, rf"This is the degree-${n_ - 1}$ polynomial. The degree-${n_}$ term is missing."),
             (sum(Rational(d[k], math.factorial(k)) * xv ** k for k in range(n_ + 1)), None, rf"This uses ${L(xv)}$ in place of $x {pm(-a)} = {L(hh)}$ in each power. The polynomial is in powers of $x - a$."),
             (sum(Rational(d[k], k if k else 1) * hh ** k for k in range(n_ + 1)), None, r"This divides by $k$ instead of $k!$.")]
    cands = [(v, fr(v), w) for v, _, w in cands]
    return it("moderate", "10.11", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.11")
def t1011_fn(r):
    ff, nm, a = FN1011(r); k = r.choice([2, 3, 4, -1, -2, 5])
    if nm in ("sin", "cos", "e^{kx}", "ln1") and k == 1: raise Skip("k")
    if nm == "sqrt": a = r.choice([1, 4, 9])
    if nm == "inv": a = r.choice([1, 2, 3])
    if nm == "ln": a = r.choice([1, 2])
    if nm == "ex": a = r.choice([1, 2])
    if nm == "ln1" and k < 0: raise Skip("neg")
    f = ff(k); n_ = r.choice([2, 3, 3, 4])
    cs = tc_(f, a, n_)
    if all(c == 0 for c in cs[1:]): raise Skip("zero")
    # drop trailing zero degree: ensure top coefficient nonzero
    if cs[n_] == 0: raise Skip("top zero")
    fx_ = L(f)
    stem = (rf"What is the Taylor polynomial of degree ${n_}$ for $f(x) = {fx_}$ about $x = {a}$?" if a != 0 else rf"What is the Maclaurin polynomial of degree ${n_}$ for $f(x) = {fx_}$?")
    key = poly_tex(cs, a)
    why = rf"Use $\dfrac{{f^{{(k)}}({a})}}{{k!}}$ for $k = 0, \ldots, {n_}$: the coefficients are ${', '.join(L(c) for c in cs)}$. So $P_{{{n_}}}(x) = {key}$."
    ds = dv_(f, a, n_)
    nofact = poly_tex(ds, a)
    divk = poly_tex([ds[0]] + [ds[j] / j for j in range(1, n_ + 1)], a)
    cands = [(nofact, nofact, r"This leaves out the factorials, using $f^{(k)}(a)$ as the coefficient of $(x - a)^{k}$."),
             (divk, divk, r"This divides by $k$ instead of $k!$.")]
    if nm in ("e^{kx}", "sin", "cos", "ln1"):
        f1 = ff(1); cs1 = tc_(f1, a, n_)
        w = poly_tex(cs1, a)
        cands.append((w, w, rf"This ignores the chain rule factor ${k}$, using the derivatives of the outer function alone."))
    else:
        xs = poly_tex(cs, 0)
        cands.append((xs, xs, rf"This uses powers of $x$. A Taylor polynomial about $x = {a}$ uses powers of $(x {pm(-a)})$."))
    alt = poly_tex([(-1) ** j * cs[j] for j in range(n_ + 1)], a)
    cands.append((alt, alt, r"This changes the sign of every odd-order term, which comes from a sign error in the derivatives."))
    return it("moderate", "10.11", D(stem), (key, why), pick(r, key, cands))

@T("10.11")
def t1011_derivative(r):
    a = r.choice([1, 2, 3, -1, -2, 4]); n_ = r.choice([3, 4]); j = r.choice([2, 3]) if n_ == 3 else r.choice([2, 3, 4])
    dv = [r.choice([-3, -2, -1, 1, 2, 3, 4, 5]) for _ in range(n_ + 1)]
    cs = [Rational(dv[k], math.factorial(k)) for k in range(n_ + 1)]
    cs = [c if c != 0 else Rational(1) for c in cs]
    key = cs[j] * math.factorial(j)
    dn = {2: "f''", 3: "f'''"}.get(j, f"f^{{({j})}}")
    stem = rf"The Taylor polynomial of degree ${n_}$ for a function $f$ about $x = {a}$ is $P_{{{n_}}}(x) = {poly_tex(cs, a)}$. What is ${dn}({a})$?"
    why = rf"The coefficient of $(x {pm(-a)})^{{{j}}}$ is $\dfrac{{f^{{({j})}}({a})}}{{{j}!}} = {dfr(cs[j])}$, so $f^{{({j})}}({a}) = {j}!\left({dfr(cs[j])}\right) = {dfr(key)}$."
    cands = [(cs[j], fr(cs[j]), rf"This is the coefficient of $(x {pm(-a)})^{{{j}}}$, which equals $\dfrac{{f^{{({j})}}({a})}}{{{j}!}}$. The derivative is ${j}!$ times the coefficient."),
             (cs[j] * j, fr(cs[j] * j), rf"This multiplies by ${j}$ instead of ${j}! = {math.factorial(j)}$."),
             (cs[j] / math.factorial(j), fr(cs[j] / math.factorial(j)), rf"This divides by ${j}!$ a second time. The coefficient already includes the division."),
             (cs[j - 1] * math.factorial(j - 1), fr(cs[j - 1] * math.factorial(j - 1)), rf"This is $f^{{({j - 1})}}({a})$, the derivative one order too low.")]
    return it("moderate", "10.11", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.11")
def t1011_extremum(r):
    a = r.choice([1, 2, 3, -1, -2, 4]); kind = r.choice(["min", "max", "none"])
    c0 = r.choice([-3, -1, 2, 4, 5])
    if kind == "min": cs = [c0, 0, r.choice([1, 2, 3, Rational(1, 2)]), r.choice([-4, -1, 2, 3])]
    elif kind == "max": cs = [c0, 0, r.choice([-1, -2, -3, -Rational(1, 2)]), r.choice([-4, -1, 2, 3])]
    else: cs = [c0, 0, 0, r.choice([-4, -2, 1, 2, 3, 5])]
    stem = rf"The Taylor polynomial of degree $3$ for a function $f$ about $x = {a}$ is $P_{{3}}(x) = {poly_tex(cs, a)}$. Assume $f$ has a continuous third derivative. What does this indicate about $f$ at $x = {a}$?"
    fpp = 2 * cs[2]
    opts = {"min": text_choice(rf"$f$ has a relative minimum at $x = {a}$."), "max": text_choice(rf"$f$ has a relative maximum at $x = {a}$."), "none": text_choice(rf"$f$ has neither a relative minimum nor a relative maximum at $x = {a}$."), "inf": text_choice(rf"$f$ has a point of inflection at $x = {a}$ and a relative extremum there.")}
    why = {"min": rf"The coefficient of $(x {pm(-a)})$ is $0$, so $f'({a}) = 0$, and $f''({a}) = 2\left({dfr(cs[2])}\right) = {dfr(fpp)} > 0$. So $f$ has a relative minimum at $x = {a}$.",
           "max": rf"The coefficient of $(x {pm(-a)})$ is $0$, so $f'({a}) = 0$, and $f''({a}) = 2\left({dfr(cs[2])}\right) = {dfr(fpp)} < 0$. So $f$ has a relative maximum at $x = {a}$.",
           "none": rf"The coefficients of $(x {pm(-a)})$ and $(x {pm(-a)})^{{2}}$ are $0$, so $f'({a}) = 0$ and $f''({a}) = 0$, and $f'''({a}) = 6\left({dfr(cs[3])}\right) \neq 0$. Near $x = {a}$, $f$ behaves like a cubic, which has no relative extremum."}[kind]
    ws = {"min": [("max", rf"$f''({a}) = {dfr(fpp)}$ is positive, which indicates a minimum, not a maximum."), ("none", rf"Since $f'({a}) = 0$ and $f''({a}) \neq 0$, the second derivative test applies and gives an extremum."), ("inf", rf"A point of inflection requires $f''({a}) = 0$, but $f''({a}) = {dfr(fpp)}$.")],
          "max": [("min", rf"$f''({a}) = {dfr(fpp)}$ is negative, which indicates a maximum, not a minimum."), ("none", rf"Since $f'({a}) = 0$ and $f''({a}) \neq 0$, the second derivative test applies and gives an extremum."), ("inf", rf"A point of inflection requires $f''({a}) = 0$, but $f''({a}) = {dfr(fpp)}$.")],
          "none": [("min", rf"Here $f'({a}) = 0$ and $f''({a}) = 0$, so the second derivative test does not give a minimum. The cubic term decides, and it does not give an extremum."), ("max", rf"Here $f'({a}) = 0$ and $f''({a}) = 0$, so the second derivative test does not give a maximum. The cubic term decides, and it does not give an extremum."), ("inf", rf"A cubic term gives a change in concavity at $x = {a}$, but there is no relative extremum there.")]}[kind]
    return it("difficult", "10.11", D(stem), (opts[kind], why), [(opts[k], w) for k, w in ws])

@T("10.11")
def t1011_calc(r):
    kind = r.choice(["exp", "sin", "cos", "ln1", "sqrt1", "sqrt4"]); n_ = r.choice([2, 3, 4]); hv = r.choice([0.3, 0.4, 0.5, 0.6, 0.8, 1.0, 1.2])
    if kind == "exp": f = lambda t: math.exp(t); fx_ = "e^{x}"; a = 0; xv = hv; cs = [1 / math.factorial(k) for k in range(8)]
    elif kind == "sin": f = lambda t: math.sin(t); fx_ = r"\sin x"; a = 0; xv = hv; cs = [0, 1, 0, -1 / 6, 0, 1 / 120, 0, -1 / 5040]
    elif kind == "cos": f = lambda t: math.cos(t); fx_ = r"\cos x"; a = 0; xv = hv; cs = [1, 0, -1 / 2, 0, 1 / 24, 0, -1 / 720, 0]
    elif kind == "ln1":
        f = lambda t: math.log(1 + t); fx_ = r"\ln(1+x)"; a = 0; xv = min(hv, 0.8); cs = [0] + [(-1) ** (k + 1) / k for k in range(1, 8)]
    elif kind == "sqrt1":
        f = lambda t: math.sqrt(t); fx_ = r"\sqrt{x}"; a = 1; xv = 1 + min(hv, 0.8); cs = [float(c) for c in tc_(sqrt(x), 1, 7)]
    else:
        f = lambda t: math.sqrt(t); fx_ = r"\sqrt{x}"; a = 4; xv = 4 + hv * 2; cs = [float(c) for c in tc_(sqrt(x), 4, 7)]
    P = lambda m_: sum(cs[k] * (xv - a) ** k for k in range(m_ + 1))
    key = P(n_)
    if abs(key - P(n_ - 1)) < 0.0005 or abs(key - P(n_ + 1)) < 0.0005: raise Skip("close")
    nofac = sum((cs[k] * (math.factorial(k) if kind in ("exp", "sin", "cos") else 1)) * (xv - a) ** k for k in range(n_ + 1))
    where = "Maclaurin" if a == 0 else "Taylor"
    stem = rf"Let $f(x) = {fx_}$. Use the {where} polynomial of degree ${n_}$ for $f$ {'' if a == 0 else rf'about $x = {a}$ '}to approximate $f({xv:g})$. Give the value to three decimal places."
    why = rf"Evaluate $P_{{{n_}}}({xv:g})$ with the coefficients $\dfrac{{f^{{(k)}}({a})}}{{k!}}$: $P_{{{n_}}}({xv:g}) \approx {dec(key)}$."
    cands = [(dec(P(n_ - 1)), dec(P(n_ - 1)), rf"This is the polynomial of degree ${n_ - 1}$. The degree-${n_}$ term is missing."),
             (dec(P(n_ + 1)), dec(P(n_ + 1)), rf"This is the polynomial of degree ${n_ + 1}$, one term too many."),
             (dec(f(xv)), dec(f(xv)), r"This is the exact value of $f$ from a calculator, not the value of the polynomial."),
             (dec(nofac), dec(nofac), r"This leaves out the factorials in the coefficients.")]
    return it("moderate", "10.11", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)


# ---------------------------------------------------------------- 10.12 Lagrange error bound
def hq(hv):
    return rf"\left|{dfr(hv)}\right|" if hv < 0 else dfr(hv)

@T("10.12")
def t1012_bound(r):
    a = r.choice([0, 1, 2, 3, -1]); n_ = r.choice([2, 3, 4]); M = r.choice([2, 3, 4, 5, 6, 8, 10, 12, 24])
    hv = r.choice([Rational(1, 2), 1, Rational(3, 2), Rational(1, 3), 2, Rational(-1, 2), Rational(1, 4)])
    xv = a + hv
    key = Rational(M) * abs(hv) ** (n_ + 1) / factorial(n_ + 1)
    lo, hi = sorted([a, xv])
    stem = rf"Let $P_{{{n_}}}$ be the Taylor polynomial of degree ${n_}$ for a function $f$ about $x = {a}$. Suppose $\left|f^{{({n_ + 1})}}(t)\right| \le {M}$ for all $t$ in the interval $[{L(lo)}, {L(hi)}]$. Which is the Lagrange error bound for $\left|f({L(xv)}) - P_{{{n_}}}({L(xv)})\right|$?"
    ah = abs(hv)
    why = rf"The Lagrange error bound is $\dfrac{{M}}{{{n_ + 1}!}}|x - a|^{{{n_ + 1}}} = \dfrac{{{M}}}{{{factorial(n_ + 1)}}}\left({dfr(ah)}\right)^{{{n_ + 1}}} = {dfr(key)}$."
    cands = [(Rational(M) * ah ** n_ / factorial(n_), None, rf"This uses the power ${n_}$ and ${n_}!$, which belong to the error of $P_{{{n_ - 1}}}$. For $P_{{{n_}}}$ the bound uses ${n_ + 1}$ and ${n_ + 1}!$."),
             (Rational(M) * ah ** (n_ + 1) / factorial(n_), None, rf"This divides by ${n_}!$ instead of ${n_ + 1}!$."),
             (Rational(M) * ah ** (n_ + 1), None, rf"This leaves out the factorial ${n_ + 1}!$."),
             (Rational(M) * ah ** (n_ + 2) / factorial(n_ + 2), None, rf"This uses the power ${n_ + 2}$ and ${n_ + 2}!$, one order too high."),
             (Rational(M) * ah / factorial(n_ + 1), None, rf"This uses $|x - a|$ to the first power instead of the power ${n_ + 1}$.")]
    cands = [(v, fr(v), w) for v, _, w in cands]
    return it("moderate", "10.12", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.12")
def t1012_which_deriv(r):
    n_ = r.choice([1, 2, 3, 4, 5, 6]); a = r.choice([0, 1, 2, 3]); b = a + r.choice([1, 2])
    def dtex(k):
        return {1: "f'", 2: "f''", 3: "f'''"}.get(k, rf"f^{{({k})}}")
    stem = rf"The Taylor polynomial of degree ${n_}$ for $f$ about $x = {a}$ is used to approximate $f({b})$. To find a Lagrange error bound, a bound is needed for the absolute value of which derivative of $f$ on the interval from ${a}$ to ${b}$?"
    key = rf"{dtex(n_ + 1)}"
    why = rf"The Lagrange error bound for $P_{{{n_}}}$ uses the maximum of $\left|f^{{({n_ + 1})}}(t)\right|$, the derivative of order $n + 1 = {n_ + 1}$."
    cands = [(n_, dtex(n_), rf"The derivative of order ${n_}$ is the one that gives the last coefficient of $P_{{{n_}}}$. The error bound needs the next one, of order ${n_ + 1}$."),
             (n_ + 2, dtex(n_ + 2), rf"This is one order too high. The bound for $P_{{{n_}}}$ uses the derivative of order ${n_ + 1}$."),
             (2 * n_, dtex(2 * n_) if 2 * n_ != n_ + 1 else "x", rf"The order is $n + 1 = {n_ + 1}$, not $2n$."),
             (n_ - 1, dtex(n_ - 1) if n_ > 1 else "f", rf"This is two orders too low. The bound uses the derivative of order ${n_ + 1}$.")]
    cands = [c for c in cands if c[0] >= 0 and c[0] != n_ + 1]
    return it("easy", "10.12", D(stem), (key, why), pick(r, n_ + 1, [(c[0], c[1], c[2]) for c in cands]))

@T("10.12")
def t1012_function(r):
    kind = r.choice(["sin", "cos", "ln", "e"])
    n_ = r.choice([2, 3, 4, 5])
    if kind in ("sin", "cos"):
        hv = r.choice([Rational(1, 2), 1, Rational(3, 2), 2, Rational(1, 3), Rational(1, 4)])
        fn = r"\sin x" if kind == "sin" else r"\cos x"
        key = hv ** (n_ + 1) / factorial(n_ + 1)
        stem = rf"The Maclaurin polynomial $P_{{{n_}}}$ of degree ${n_}$ for $f(x) = {fn}$ is used to approximate $f({L(hv)})$. Using $\left|f^{{({n_ + 1})}}(t)\right| \le 1$ for all $t$, which is the Lagrange error bound for $\left|f({L(hv)}) - P_{{{n_}}}({L(hv)})\right|$?"
        why = rf"Every derivative of ${fn}$ satisfies $|f^{{({n_ + 1})}}(t)| \le 1$, so the bound is $\dfrac{{1}}{{{n_ + 1}!}}\left({dfr(hv)}\right)^{{{n_ + 1}}} = {dfr(key)}$."
        cands = [(hv ** n_ / factorial(n_), None, rf"This uses the power ${n_}$ and ${n_}!$, one order too low."), (hv ** (n_ + 1) / factorial(n_), None, rf"This divides by ${n_}!$ instead of ${n_ + 1}!$."), (hv ** (n_ + 1), None, rf"This leaves out the factorial ${n_ + 1}!$."), (hv ** (n_ + 2) / factorial(n_ + 2), None, rf"This uses the power ${n_ + 2}$ and ${n_ + 2}!$, one order too high.")]
    elif kind == "ln":
        hv = r.choice([Rational(1, 2), Rational(1, 3), Rational(3, 4), Rational(1, 4), Rational(2, 3)])
        key = hv ** (n_ + 1) / (n_ + 1)
        stem = rf"The Maclaurin polynomial $P_{{{n_}}}$ of degree ${n_}$ for $f(x) = \ln(1+x)$ is used to approximate $f({L(hv)})$. Which is the Lagrange error bound for $\left|f({L(hv)}) - P_{{{n_}}}({L(hv)})\right|$?"
        why = rf"$f^{{({n_ + 1})}}(t) = \dfrac{{{n_}!\,(-1)^{{{n_}}}}}{{(1+t)^{{{n_ + 1}}}}}$, so on $[0, {dfr(hv)}]$ its absolute value is at most ${n_}! = {factorial(n_)}$, at $t = 0$. The bound is $\dfrac{{{factorial(n_)}}}{{{n_ + 1}!}}\left({dfr(hv)}\right)^{{{n_ + 1}}} = {dfr(key)}$."
        cands = [(hv ** (n_ + 1) / factorial(n_ + 1), None, r"This takes the maximum of $\left|f^{(n+1)}\right|$ to be $1$. On $[0, x]$ the maximum is $n!$, at $t = 0$."), (factorial(n_) * hv ** (n_ + 1), None, rf"This leaves out the division by ${n_ + 1}!$."), (factorial(n_ - 1) * hv ** (n_ + 1) / factorial(n_ + 1), None, rf"This uses $\left|f^{{({n_})}}\right|$ at $t = 0$, which is ${n_ - 1}!$, instead of the derivative of order ${n_ + 1}$."), (hv ** n_ / n_, None, rf"This uses the power ${n_}$ instead of ${n_ + 1}$.")]
    else:
        n_ = r.choice([2, 3, 4, 5])
        key = Rational(3, factorial(n_ + 1))
        stem = rf"The Maclaurin polynomial $P_{{{n_}}}$ of degree ${n_}$ for $f(x) = e^{{x}}$ is used to approximate $f(1) = e$. Using $e < 3$, which is a Lagrange error bound for $\left|e - P_{{{n_}}}(1)\right|$?"
        why = rf"On $[0, 1]$, $f^{{({n_ + 1})}}(t) = e^{{t}} \le e < 3$. The bound is $\dfrac{{3}}{{{n_ + 1}!}}(1)^{{{n_ + 1}}} = {dfr(key)}$."
        cands = [(Rational(3, factorial(n_)), None, rf"This divides by ${n_}!$ instead of ${n_ + 1}!$."), (Rational(1, factorial(n_ + 1)), None, r"This takes the maximum of $e^{t}$ on $[0, 1]$ to be $1$, its value at $t = 0$. The maximum is at $t = 1$, where $e^{t} < 3$."), (Rational(3, n_ + 1), None, rf"This divides by ${n_ + 1}$ instead of ${n_ + 1}!$."), (Rational(3, factorial(n_ + 2)), None, rf"This divides by ${n_ + 2}!$, one order too high.")]
    cands = [(v, fr(v), w) for v, _, w in cands]
    return it("moderate", "10.12", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.12")
def t1012_interval(r):
    a = r.choice([0, 1, 2]); n_ = r.choice([2, 3]); hv = r.choice([Rational(1, 2), Rational(1, 4), 1, Rational(1, 3)])
    d = [r.choice([-2, 1, 2, 3, 4, 5]), r.choice([-4, -3, 2, 3, 4, 6]), r.choice([-6, -4, 2, 4, 6, 8]), r.choice([-6, -3, 3, 6, 9, 12])][:n_ + 1]
    cs = [Rational(d[k], math.factorial(k)) for k in range(n_ + 1)]
    M = r.choice([6, 12, 18, 24, 30])
    xv = a + hv
    Pv = sum(cs[k] * hv ** k for k in range(n_ + 1))
    E = Rational(M) * hv ** (n_ + 1) / factorial(n_ + 1)
    key = intv(Pv - E, Pv + E)
    stem = rf"The Taylor polynomial of degree ${n_}$ for $f$ about $x = {a}$ is $P_{{{n_}}}(x) = {poly_tex(cs, a)}$. Suppose $\left|f^{{({n_ + 1})}}(t)\right| \le {M}$ for all $t$ in $[{a}, {L(xv)}]$. Which interval, found with the Lagrange error bound, must contain $f({L(xv)})$?"
    why = rf"$P_{{{n_}}}({L(xv)}) = {dfr(Pv)}$ and the error bound is $\dfrac{{{M}}}{{{n_ + 1}!}}\left({dfr(hv)}\right)^{{{n_ + 1}}} = {dfr(E)}$. So $f({L(xv)})$ lies in $\left[{dfr(Pv)} - {dfr(E)}, {dfr(Pv)} + {dfr(E)}\right] = {key}$."
    E2 = Rational(M) * hv ** (n_ + 1)
    E3 = Rational(M) * hv ** (n_ + 1) / factorial(n_)
    P2 = sum(cs[k] * (a + hv) ** k for k in range(n_ + 1))
    cands = [(intv(Pv - E2, Pv + E2), "", rf"This leaves out the factorial ${n_ + 1}!$ in the error bound."),
             (intv(Pv - E3, Pv + E3), "", rf"This divides by ${n_}!$ instead of ${n_ + 1}!$ in the error bound."),
             (intv(Pv, Pv + E), "", r"This keeps only one side of the error bound. The error may be positive or negative."),
             (intv(Pv - 2 * E, Pv + 2 * E), "", r"This doubles the error bound.")]
    return it("difficult", "10.12", D(stem), (key, why), pick(r, key, [(c_[0], c_[0], c_[2]) for c_ in cands]))

@T("10.12")
def t1012_least_n_e(r):
    eps = r.choice([Rational(1, 10), Rational(1, 100), Rational(1, 500), Rational(1, 1000), Rational(1, 10000), Rational(1, 50)])
    n_ = 1
    while Rational(3, factorial(n_ + 1)) >= eps: n_ += 1
    epst = {Rational(1, 10): "0.1", Rational(1, 100): "0.01", Rational(1, 500): "0.002", Rational(1, 1000): "0.001", Rational(1, 10000): "0.0001", Rational(1, 50): "0.02"}[eps]
    stem = rf"The Maclaurin polynomial $P_n$ of degree $n$ for $f(x) = e^{{x}}$ is used to approximate $e = f(1)$. Using the Lagrange error bound with $e^{{t}} < 3$ on $[0, 1]$, what is the least $n$ that guarantees $\left|e - P_n(1)\right| < {epst}$?"
    why = rf"The bound is $\dfrac{{3}}{{(n+1)!}}$. For $n = {n_ - 1}$ it is $\dfrac{{3}}{{{factorial(n_)}}} = {dfr(Rational(3, factorial(n_)))}$, which is not less than ${epst}$. For $n = {n_}$ it is $\dfrac{{3}}{{{factorial(n_ + 1)}}} = {dfr(Rational(3, factorial(n_ + 1)))}$, which is less than ${epst}$. So $n = {n_}$."
    cands = [(n_ - 1, str(n_ - 1), rf"For $n = {n_ - 1}$ the bound is ${dfr(Rational(3, factorial(n_)))}$, which is not less than ${epst}$."),
             (n_ + 1, str(n_ + 1), rf"$n = {n_}$ already works, so ${n_ + 1}$ is larger than needed."),
             (n_ + 2, str(n_ + 2), rf"$n = {n_}$ already works, so ${n_ + 2}$ is larger than needed."),
             (n_ + 1 if False else n_ - 2, str(n_ - 2), rf"For $n = {n_ - 2}$ the bound is far larger than ${epst}$.")]
    cands = [c for c in cands if int(c[1]) >= 1]
    return it("difficult", "10.12", D(stem), (str(n_), why), pick(r, n_, cands))

@T("10.12")
def t1012_calc_exp(r):
    b = r.choice([0.5, 1, 1.5, 2, 0.8, 1.2]); n_ = r.choice([3, 4, 5, 6])
    key = math.exp(b) * b ** (n_ + 1) / math.factorial(n_ + 1)
    stem = rf"The Maclaurin polynomial $P_{{{n_}}}$ of degree ${n_}$ for $f(x) = e^{{x}}$ is used to approximate $f({b:g})$. What is the Lagrange error bound for $\left|f({b:g}) - P_{{{n_}}}({b:g})\right|$, using the maximum of $\left|f^{{({n_ + 1})}}(t)\right|$ on $[0, {b:g}]$? Give the value to three decimal places."
    why = rf"On $[0, {b:g}]$ the maximum of $e^{{t}}$ is $e^{{{b:g}}}$, so the bound is $\dfrac{{e^{{{b:g}}}}}{{{n_ + 1}!}}({b:g})^{{{n_ + 1}}} \approx {dec(key)}$."
    cands = [(dec(b ** (n_ + 1) / math.factorial(n_ + 1)), None, r"This uses $e^{0} = 1$, the value at the center, for the maximum of $e^{t}$. The maximum on the interval is at the right endpoint."),
             (dec(math.exp(b) * b ** n_ / math.factorial(n_)), None, rf"This uses the power ${n_}$ and ${n_}!$, one order too low."),
             (dec(math.exp(b) * b ** (n_ + 1)), None, rf"This leaves out the division by ${n_ + 1}!$."),
             (dec(math.exp(b) * b ** (n_ + 1) / math.factorial(n_)), None, rf"This divides by ${n_}!$ instead of ${n_ + 1}!$.")]
    cands = [(v, v, w) for v, _, w in cands]
    return it("moderate", "10.12", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.12")
def t1012_calc_least(r):
    fn = r.choice(["sin", "cos"]); hv = r.choice([0.5, 1, 1.5, 2, 2.5, 3]); eps = r.choice([0.01, 0.001, 0.0001, 0.00001])
    n_ = 0
    while hv ** (n_ + 1) / math.factorial(n_ + 1) >= eps:
        n_ += 1
        if n_ > 60: raise Skip("big")
    if n_ < 2: raise Skip("small")
    fnt = r"\sin x" if fn == "sin" else r"\cos x"
    stem = rf"The Maclaurin polynomial $P_n$ of degree $n$ for $f(x) = {fnt}$ is used to approximate $f({hv:g})$. Using the Lagrange error bound with $\left|f^{{(n+1)}}(t)\right| \le 1$, what is the least $n$ that guarantees an error less than ${eps:g}$?"
    why = rf"The bound is $\dfrac{{({hv:g})^{{n+1}}}}{{(n+1)!}}$. For $n = {n_ - 1}$ it is about ${hv ** n_ / math.factorial(n_):.6f}$, which is not less than ${eps:g}$. For $n = {n_}$ it is about ${hv ** (n_ + 1) / math.factorial(n_ + 1):.6f}$, which is less than ${eps:g}$."
    cands = [(n_ - 1, str(n_ - 1), rf"For $n = {n_ - 1}$ the bound is about ${hv ** n_ / math.factorial(n_):.6f}$, which is not less than ${eps:g}$."),
             (n_ + 1, str(n_ + 1), rf"$n = {n_}$ already works, so ${n_ + 1}$ is larger than needed."),
             (n_ + 2, str(n_ + 2), rf"$n = {n_}$ already works, so ${n_ + 2}$ is larger than needed."),
             (n_ - 2, str(n_ - 2), rf"For $n = {n_ - 2}$ the bound is much larger than ${eps:g}$.")]
    cands = [c for c in cands if int(c[1]) >= 0]
    return it("difficult", "10.12", D(stem), (str(n_), why), pick(r, n_, cands), calc=True)

# ---------------------------------------------------------------- 10.13 radius and interval of convergence
def ser1013(r, p=None, alt=None, c=None, h=None):
    p = r.choice([0, Rational(1, 2), 1, Rational(3, 2), 2, 3]) if p is None else sympify(p)
    alt = r.choice([False, True]) if alt is None else alt
    c = r.choice([2, 3, 4, 5, 6]) if c is None else c
    h = r.choice([-3, -2, -1, 1, 2, 3, 4]) if h is None else h
    return p, alt, c, h

def term1013(p, alt, c, h, v="x"):
    base = rf"({xs(h)})^{{n}}"
    den = (ptex(p) + r"\," if p != 0 else "") + rf"{c}^{{n}}"
    sgn_ = "(-1)^{n}" if alt else ""
    return rf"\dfrac{{{sgn_}{base}}}{{{den}}}"

def ends1013(p, alt):
    """(left endpoint converges, right endpoint converges) for the series with the given sign pattern."""
    right = (p > 1) if not alt else (p > 0)
    left = (p > 0) if not alt else (p > 1)
    return left, right

def itv(lo, hi, lc, rc):
    return rf"\left{'[' if lc else '('}{L(lo)}, {L(hi)}\right{']' if rc else ')'}"

@T("10.13")
def t1013_radius(r):
    p, alt, c, h = ser1013(r)
    s = 0 if p == 0 else 1
    stem = rf"What is the radius of convergence of the power series ${SD(term1013(p, alt, c, h), s)}$?"
    why = rf"By the ratio test, $\left|\dfrac{{a_{{n+1}}}}{{a_n}}\right| \to \dfrac{{|{xs(h)}|}}{{{c}}}$, which is less than $1$ when $|{xs(h)}| < {c}$. The radius is ${c}$."
    cands = [(Rational(1, c), fr(Rational(1, c)), rf"This is the reciprocal. The condition is $\dfrac{{|{xs(h)}|}}{{{c}}} < 1$, so the radius is ${c}$."),
             (1, "1", rf"This ignores the ${c}^{{n}}$ in the denominator. The ratio is $\dfrac{{|{xs(h)}|}}{{{c}}}$."),
             (c * c, str(c * c), rf"This squares the base. The radius is ${c}$."),
             (abs(h), str(abs(h)), rf"This is the distance of the center from $0$, not the radius. The center is $x = {h}$ and the radius is ${c}$."),
             (oo, r"\infty", r"The ratio tends to a finite nonzero limit times $|x - h|$, so the radius is finite.")]
    return it("easy", "10.13", D(stem), (str(c), why), pick(r, c, cands))

@T("10.13")
def t1013_interval(r):
    p, alt, c, h = ser1013(r)
    s = 0 if p == 0 else 1
    lc, rc = ends1013(p, alt)
    lo, hi = h - c, h + c
    key = itv(lo, hi, lc, rc)
    stem = rf"What is the interval of convergence of the power series ${SD(term1013(p, alt, c, h), s)}$?"
    left_s = rf"At $x = {lo}$ the series is ${SUM(rf'\dfrac{{(-1)^{{n}}{"(-1)^{n}" if alt else ""}}}{{{ptex(p) if p != 0 else "1"}}}'.replace('(-1)^{n}(-1)^{n}', ''), s)}$" if False else ""
    lt = "diverges" if not lc else "converges"; rt = "diverges" if not rc else "converges"
    why = rf"The radius is ${c}$ and the center is ${h}$, so the series converges for ${lo} < x < {hi}$. At $x = {lo}$ the series {lt}, and at $x = {hi}$ the series {rt}. The interval of convergence is ${key}$."
    wr2 = []
    for lc2, rc2 in [(a_, b_) for a_ in (False, True) for b_ in (False, True)]:
        if (lc2, rc2) == (lc, rc): continue
        bits = []
        for e_, kin, win in ((lo, lc, lc2), (hi, rc, rc2)):
            if kin and not win: bits.append(f"The series converges at $x = {e_}$, so that endpoint belongs to the interval.")
            if (not kin) and win: bits.append(f"The series diverges at $x = {e_}$, so that endpoint does not belong to the interval.")
        wr2.append((itv(lo, hi, lc2, rc2), " ".join(bits)))
    return it("difficult", "10.13", D(stem), (key, why), wr2)

@T("10.13")
def t1013_interval_center(r):
    p, alt, c, h = ser1013(r)
    s = 0 if p == 0 else 1
    lc, rc = ends1013(p, alt)
    lo, hi = h - c, h + c
    key = itv(lo, hi, lc, rc)
    stem = rf"Which is the interval of convergence of ${SD(term1013(p, alt, c, h), s)}$?"
    why = rf"The center is $x = {h}$ and the radius is ${c}$, so the series converges on $({lo}, {hi})$. Testing the endpoints: at $x = {lo}$ the series {'converges' if lc else 'diverges'} and at $x = {hi}$ it {'converges' if rc else 'diverges'}, which gives ${key}$."
    cands = [(itv(-c, c, lc, rc), "", rf"This centers the interval at $0$. The center is $x = {h}$."),
             (itv(h - 1, h + 1, lc, rc), "", rf"This uses radius $1$. The radius is ${c}$, from the factor ${c}^{{n}}$."),
             (itv(lo, hi, not lc, not rc), "", r"This has the wrong endpoint behavior at both ends. Check each endpoint with a convergence test."),
             (itv(h - 1 / Rational(c), h + 1 / Rational(c), lc, rc), "", rf"This uses radius $\dfrac{{1}}{{{c}}}$, the reciprocal of the correct radius.")]
    return it("difficult", "10.13", D(stem), (key, why), pick(r, key, [(x_[0], x_[0], x_[2]) for x_ in cands]))

@T("10.13")
def t1013_endpoint(r):
    c = r.choice([2, 3, 4, 5]); h = r.choice([1, 2, 3, -1, -2]); side = r.choice(["left", "right"])
    p = r.choice([1, 2, Rational(1, 2)])
    pt = h - c if side == "left" else h + c
    stem = rf"The power series ${SD(term1013(p, False, c, h), 1)}$ is evaluated at $x = {pt}$. Which series results?"
    sgn_ = "(-1)^{n}" if side == "left" else ""
    key = SUM(rf"\dfrac{{{sgn_ + '' if sgn_ else ''}1}}{{{ptex(p)}}}".replace("{(-1)^{n}1}", "{(-1)^{n}}") if sgn_ else rf"\dfrac{{1}}{{{ptex(p)}}}", 1)
    key = SUM(rf"\dfrac{{(-1)^{{n}}}}{{{ptex(p)}}}" if side == "left" else rf"\dfrac{{1}}{{{ptex(p)}}}", 1)
    why = rf"At $x = {pt}$, ${xs(h)} = {pt - h}$, so $\dfrac{{({pt - h})^{{n}}}}{{{ptex(p)}\,{c}^{{n}}}} = {'' if side == 'right' else '(-1)^{n}'}\dfrac{{1}}{{{ptex(p)}}}$ after the powers of ${c}$ cancel."
    wr = [(SUM(rf"\dfrac{{(-1)^{{n}}}}{{{ptex(p)}}}" if side == "right" else rf"\dfrac{{1}}{{{ptex(p)}}}", 1), rf"This has the sign pattern of the other endpoint. At $x = {pt}$ the factor is ${pt - h}$, so " + ("it alternates" if side == "right" else "it does not alternate") + " is wrong: check the sign of $x " + pm(-h) + "$."),
          (SUM(rf"\dfrac{{({pt - h})^{{n}}}}{{{ptex(p)}}}", 1), rf"This leaves ${abs(pt - h)}^{{n}}$ in the numerator, but the denominator also has ${c}^{{n}}$, and the two cancel."),
          (SUM(rf"\dfrac{{(-1)^{{n}}{c}^{{n}}}}{{{ptex(p)}}}" if side == "left" else rf"\dfrac{{{c}^{{n}}}}{{{ptex(p)}}}", 1), rf"This multiplies by ${c}^{{n}}$ instead of dividing by it.")]
    wr[0] = (wr[0][0], rf"This has the sign pattern of the other endpoint. At $x = {pt}$, ${xs(h)} = {pt - h}$, which is {'negative, so the terms alternate' if side == 'left' else 'positive, so the terms do not alternate'}.")
    return it("moderate", "10.13", D(stem), (key, why), wr)

@T("10.13")
def t1013_conclude(r):
    h = r.choice([0, 1, 2, 3, -1, -2]); R = r.choice([2, 3, 4, 5, 6]); mode = r.choice(["interior", "outside"])
    lo, hi = h - R, h + R
    xb = lambda t_: f"x = {t_}"
    base = rf"$\sum_{{n=0}}^{{\infty}} c_n ({xs(h)})^{{n}}$" if h != 0 else r"$\sum_{n=0}^{\infty} c_n x^{n}$"
    given = rf"The power series {base} has radius of convergence ${R}$ and converges at $x = {hi}$."
    inside = r.choice([h, h + 1, h - 1, h + R - 1, h - R + 1]); outside = r.choice([hi + 1, lo - 1, hi + 2])
    stem = given + " Which statement must be true?"
    if mode == "interior":
        key = text_choice(rf"The series converges at $x = {inside}$.")
        why = rf"The series converges absolutely for every $x$ with $|{xs(h)}| < {R}$, that is, on $({lo}, {hi})$. The value $x = {inside}$ is in that interval."
        wr = [(text_choice(rf"The series converges at $x = {lo}$."), rf"The left endpoint $x = {lo}$ is not covered. The radius does not decide convergence at an endpoint, and the given information is about $x = {hi}$ only."),
              (text_choice(rf"The series converges at $x = {outside}$."), rf"The point $x = {outside}$ is more than ${R}$ from the center, so the series diverges there."),
              (text_choice(rf"The series diverges at $x = {lo}$."), rf"Nothing is known about the endpoint $x = {lo}$ from the given information. It may converge or diverge.")]
    else:
        key = text_choice(rf"The series diverges at $x = {outside}$.")
        why = rf"The point $x = {outside}$ is at distance ${abs(outside - h)} > {R}$ from the center ${h}$, outside the interval of convergence, so the series diverges there."
        wr = [(text_choice(rf"The series converges at $x = {outside}$."), rf"A power series diverges at every point whose distance from the center is greater than the radius."),
              (text_choice(rf"The series converges at $x = {lo}$."), rf"The left endpoint is not determined by the given information."),
              (text_choice(rf"The series diverges at $x = {inside}$."), rf"The point $x = {inside}$ is inside the interval $({lo}, {hi})$, so the series converges there.")]
    return it("moderate", "10.13", D(stem), (key, why), wr)

@T("10.13")
def t1013_deriv_interval(r):
    p, alt, c, h = ser1013(r, p=r.choice([1, 2, 3]))
    op = r.choice(["diff", "int"])
    lc, rc = ends1013(p, alt)
    p2 = p - 1 if op == "diff" else p + 1
    lc2, rc2 = ends1013(p2, alt)
    lo, hi = h - c, h + c
    nm = "derivative" if op == "diff" else "antiderivative"
    stem = rf"The power series $f(x) = {SD(term1013(p, alt, c, h), 1)}$ has interval of convergence ${itv(lo, hi, lc, rc)}$. What is the interval of convergence of the series for $f'(x)$, found by differentiating term by term?" if op == "diff" else rf"The power series $f(x) = {SD(term1013(p, alt, c, h), 1)}$ has interval of convergence ${itv(lo, hi, lc, rc)}$. What is the interval of convergence of the series for $\displaystyle\int_{{{h}}}^{{x}} f(t)\,dt$, found by integrating term by term?"
    key = itv(lo, hi, lc2, rc2)
    ends = lambda a_, b_: f"the left endpoint {'converges' if a_ else 'diverges'} and the right endpoint {'converges' if b_ else 'diverges'}"
    why = rf"Differentiating or integrating term by term keeps the same radius and center, here ${c}$ and ${h}$, but the endpoints must be checked again. " + (rf"The new series has terms with $\dfrac{{1}}{{{ptex(p2)}}}$ in place of $\dfrac{{1}}{{{ptex(p)}}}$, and {ends(lc2, rc2)}. The interval is ${key}$." if p2 != 0 else rf"The new series has terms $\pm 1$ at the endpoints, so both endpoints diverge. The interval is ${key}$.")
    cands = []
    for lc3, rc3 in [(a_, b_) for a_ in (False, True) for b_ in (False, True)]:
        if (lc3, rc3) == (lc2, rc2): continue
        w = "This changes the endpoint behavior incorrectly. " + ("This is the interval of the original series, but the endpoints can change." if (lc3, rc3) == (lc, rc) else "Each endpoint must be tested again with the new series.")
        cands.append((itv(lo, hi, lc3, rc3), itv(lo, hi, lc3, rc3), w))
    if len(cands) < 3: raise Skip("few")
    if (lc, rc) == (lc2, rc2): raise Skip("same ends")
    return it("difficult", "10.13", D(stem), (key, why), [(c_[1], c_[2]) for c_ in cands[:3]])

@T("10.13")
def t1013_special(r):
    h = r.choice([0, 1, 2, -1, 3]); c = r.choice([2, 3, 4, 5])
    kind = r.choice(["all", "none"])
    base = rf"({xs(h)})" if h != 0 else "x"
    if kind == "all":
        tx = rf"\dfrac{{{base}^{{n}}}}{{n!}}" if r.random() < 0.5 else rf"\dfrac{{{c}^{{n}}{base}^{{n}}}}{{n!}}"
        key = text_choice("All real numbers, with radius of convergence $\\infty$.")
        why = rf"For every $x$, $\left|\dfrac{{a_{{n+1}}}}{{a_n}}\right| = \dfrac{{{'' if tx.startswith(chr(92) + 'dfrac{(') or True else ''}|{c if '^{n}{' in tx or tx.count(str(c)) else 1}|\,|{xs(h)}|}}{{n+1}} \to 0 < 1$, so the series converges for all $x$."
        why = rf"For every $x$ the ratio $\left|\dfrac{{a_{{n+1}}}}{{a_n}}\right|$ is a constant times $\dfrac{{|{xs(h)}|}}{{n+1}}$, which tends to $0 < 1$. So the series converges for all real $x$."
        wr = [(text_choice(rf"Only $x = {h}$, with radius of convergence $0$."), r"The factorial is in the denominator, which makes the terms small, so the radius is not $0$."),
              (text_choice(rf"$({h - 1}, {h + 1})$, with radius of convergence $1$."), r"The ratio tends to $0$ for every $x$, not to a constant times $|x - h|$."),
              (text_choice(rf"$({h - c}, {h + c})$, with radius of convergence ${c}$."), r"A finite radius would require a nonzero limit for the ratio. Here the limit is $0$ for every $x$.")]
    else:
        tx = rf"n!\,{base}^{{n}}" if r.random() < 0.5 else rf"\dfrac{{n!\,{base}^{{n}}}}{{{c}^{{n}}}}"
        key = text_choice(rf"Only $x = {h}$, with radius of convergence $0$.")
        why = rf"For $x \ne {h}$ the ratio $\left|\dfrac{{a_{{n+1}}}}{{a_n}}\right|$ is a constant times $(n+1)|{xs(h)}|$, which tends to $\infty$. So the series converges only at the center, $x = {h}$."
        wr = [(text_choice("All real numbers, with radius of convergence $\\infty$."), r"The factorial is in the numerator, which makes the terms grow, so the series diverges away from the center."),
              (text_choice(rf"$({h - 1}, {h + 1})$, with radius of convergence $1$."), r"The ratio tends to $\infty$ for every $x$ other than the center."),
              (text_choice(rf"$({h - c}, {h + c})$, with radius of convergence ${c}$."), r"The ratio does not have a finite limit, so there is no finite positive radius.")]
    stem = rf"Which statement describes the interval of convergence of ${SD(tx, 0)}$?"
    return it("moderate", "10.13", D(stem), (key, why), wr)

@T("10.13")
def t1013_find_k(r):
    h = r.choice([0, 1, 2, -1, 3]); R = r.choice([2, 3, 4, 5, 6, 8]); p = r.choice([0, 1, 2])
    base = rf"({xs(h)})" if h != 0 else "x"
    den = (rf"n^{{{p}}}\," if p > 1 else ("n\\," if p == 1 else "")) + r"k^{n}"
    stem = rf"For $k > 0$, the power series ${SD(rf'\dfrac{{{base}^{{n}}}}{{{den}}}', 1)}$ has radius of convergence ${R}$. What is the value of $k$?"
    why = rf"The ratio tends to $\dfrac{{|{xs(h)}|}}{{k}}$, so the radius is $k$. Therefore $k = {R}$."
    cands = [(Rational(1, R), fr(Rational(1, R)), r"This is the reciprocal. The radius equals $k$, not $\dfrac{1}{k}$."),
             (R * R, str(R * R), r"This squares the radius."),
             (R + abs(h), str(R + abs(h)), rf"This adds the center to the radius. The center ${h}$ does not change the radius."),
             (R - 1, str(R - 1), r"This subtracts $1$ from the radius for no reason.")]
    return it("moderate", "10.13", D(stem), (str(R), why), pick(r, R, cands))


# ---------------------------------------------------------------- 10.14 Taylor and Maclaurin series
_f = math.factorial

BASES = {
    "exp": dict(F=lambda u: exp(u), ftex=lambda u: rf"e^{{{u}}}", sg=None, sgf=lambda k: 1, kex="n", kexf=lambda k: k, A=1, B=0, den="n!", denf=lambda k: _f(k), start=0,
                denw=[(None, lambda k: 1, r"This leaves out the factorial in the denominator. The series for $e^{u}$ has terms $\dfrac{u^{n}}{n!}$."), ("(n+1)!", lambda k: _f(k + 1), r"This uses $(n+1)!$ in the denominator. The series for $e^{u}$ has terms $\dfrac{u^{n}}{n!}$.")],
                sgw=[("(-1)^{n}", lambda k: (-1) ** k, r"This puts an alternating sign in the series. The series for $e^{u}$ has all positive terms, so the signs come only from $u$.")]),
    "sin": dict(F=lambda u: sin(u), ftex=lambda u: rf"\sin({u})" if u != "x" else r"\sin x", sg="(-1)^{n}", sgf=lambda k: (-1) ** k, kex="2n+1", kexf=lambda k: 2 * k + 1, A=2, B=1, den="(2n+1)!", denf=lambda k: _f(2 * k + 1), start=0,
                denw=[("(2n)!", lambda k: _f(2 * k), r"This uses $(2n)!$, the denominator for cosine. The series for $\sin u$ has $(2n+1)!$."), (None, lambda k: 1, r"This leaves out the factorial in the denominator.")],
                sgw=[(None, lambda k: 1, r"This leaves out the alternating sign. The series for $\sin u$ alternates in sign.")]),
    "cos": dict(F=lambda u: cos(u), ftex=lambda u: rf"\cos({u})" if u != "x" else r"\cos x", sg="(-1)^{n}", sgf=lambda k: (-1) ** k, kex="2n", kexf=lambda k: 2 * k, A=2, B=0, den="(2n)!", denf=lambda k: _f(2 * k), start=0,
                denw=[("(2n+1)!", lambda k: _f(2 * k + 1), r"This uses $(2n+1)!$, the denominator for sine. The series for $\cos u$ has $(2n)!$."), (None, lambda k: 1, r"This leaves out the factorial in the denominator.")],
                sgw=[(None, lambda k: 1, r"This leaves out the alternating sign. The series for $\cos u$ alternates in sign.")]),
    "geo": dict(F=lambda u: 1 / (1 - u), ftex=lambda u: None, sg=None, sgf=lambda k: 1, kex="n", kexf=lambda k: k, A=1, B=0, den=None, denf=lambda k: 1, start=0,
                denw=[("n!", lambda k: _f(k), r"This puts a factorial in the denominator. The geometric series $\dfrac{1}{1 - u} = \sum u^{n}$ has no denominator.")],
                sgw=[("(-1)^{n}", lambda k: (-1) ** k, r"This alternates the sign. The series for $\dfrac{1}{1 - u}$ has all positive terms.")]),
    "geoalt": dict(F=lambda u: 1 / (1 + u), ftex=lambda u: None, sg="(-1)^{n}", sgf=lambda k: (-1) ** k, kex="n", kexf=lambda k: k, A=1, B=0, den=None, denf=lambda k: 1, start=0,
                   denw=[("n!", lambda k: _f(k), r"This puts a factorial in the denominator. The geometric series has no denominator.")],
                   sgw=[(None, lambda k: 1, r"This leaves out the alternating sign. The series for $\dfrac{1}{1 + u}$ alternates in sign.")]),
    "ln1": dict(F=lambda u: log(1 + u), ftex=lambda u: rf"\ln(1 + {u})", sg="(-1)^{n+1}", sgf=lambda k: (-1) ** (k + 1), kex="n", kexf=lambda k: k, A=1, B=0, den="n", denf=lambda k: k, start=1,
                denw=[("n!", lambda k: _f(k), r"This uses $n!$ in the denominator. The series for $\ln(1 + u)$ has $n$."), (None, lambda k: 1, r"This leaves out the denominator $n$.")],
                sgw=[("(-1)^{n}", lambda k: (-1) ** k, r"This starts with a negative first term. The series for $\ln(1 + u)$ starts with $+u$."), (None, lambda k: 1, r"This leaves out the alternating sign.")]),
    "atan": dict(F=lambda u: atan(u), ftex=lambda u: rf"\arctan({u})" if u != "x" else r"\arctan x", sg="(-1)^{n}", sgf=lambda k: (-1) ** k, kex="2n+1", kexf=lambda k: 2 * k + 1, A=2, B=1, den="2n+1", denf=lambda k: 2 * k + 1, start=0,
                 denw=[("(2n+1)!", lambda k: _f(2 * k + 1), r"This uses $(2n+1)!$, the denominator for sine. The series for $\arctan u$ has $2n+1$."), (None, lambda k: 1, r"This leaves out the denominator $2n+1$.")],
                 sgw=[(None, lambda k: 1, r"This leaves out the alternating sign. The series for $\arctan u$ alternates in sign.")]),
}

def lin(A, B):
    s = "n" if A == 1 else f"{A}n"
    if B > 0: s += f"+{B}"
    elif B < 0: s += f"{B}"
    return s

def mkspec(base, k, m, c, s):
    b = BASES[base]
    return dict(base=base, k=k, m=m, c=c, s=s, sg=(b["sg"], b["sgf"]), kex=(b["kex"], b["kexf"]), den=(b["den"], b["denf"]), A=b["A"] * m, B=b["B"] * m + s, start=b["start"])

def spec_tex(sp):
    head = []
    if sp["c"] != 1: head.append(str(sp["c"]))
    pieces = []
    if sp["sg"][0]: pieces.append(sp["sg"][0])
    if sp["k"] != 1: pieces.append(f"{sp['k']}^{{{sp['kex'][0]}}}")
    pieces.append(f"x^{{{lin(sp['A'], sp['B'])}}}")
    num = (r"\,").join(pieces)
    if sp["c"] != 1:
        num = f"{sp['c']}" + (r"\cdot " if sp["k"] != 1 else r"\,") + num
    return rf"\dfrac{{{num}}}{{{sp['den'][0]}}}" if sp["den"][0] else num

def spec_sum(sp):
    return rf"\sum_{{n={sp['start']}}}^{{\infty}} {spec_tex(sp)}"

def spec_coef(sp, idx):
    return Rational(sp["c"]) * sp["sg"][1](idx) * Rational(sp["k"]) ** sp["kex"][1](idx) / sp["den"][1](idx)

def spec_terms(sp, T):
    return sum(spec_coef(sp, i) * x ** (sp["A"] * i + sp["B"]) for i in range(sp["start"], sp["start"] + T))

def spec_f(sp):
    b = BASES[sp["base"]]
    ut = ("" if sp["k"] == 1 else str(sp["k"])) + ("x" if sp["m"] == 1 else f"x^{{{sp['m']}}}")
    pre = ("" if sp["c"] == 1 else str(sp["c"])) + ("" if sp["s"] == 0 else ("x" if sp["s"] == 1 else f"x^{{{sp['s']}}}"))
    if sp["base"] in ("geo", "geoalt"):
        den = f"1 - {ut}" if sp["base"] == "geo" else f"1 + {ut}"
        return rf"\dfrac{{{pre or 1}}}{{{den}}}"
    g = b["ftex"](ut)
    return (pre + " " if pre else "") + g

def spec_fsym(sp):
    b = BASES[sp["base"]]
    return sp["c"] * x ** sp["s"] * b["F"](sp["k"] * x ** sp["m"])

def check_spec(sp, T):
    top = sp["A"] * (sp["start"] + T - 1) + sp["B"] + 1
    ser = sseries(spec_fsym(sp), x, 0, top).removeO()
    if expand(ser - spec_terms(sp, T)) != 0:
        raise AssertionError("series mismatch for " + spec_f(sp))

def spec_variants(sp):
    """(label, spec, why) for named mistakes."""
    out = []
    b = BASES[sp["base"]]
    ut = ("" if sp["k"] == 1 else str(sp["k"])) + ("x" if sp["m"] == 1 else f"x^{{{sp['m']}}}")
    if sp["k"] != 1:
        v = dict(sp); v["k"] = 1
        out.append(("k", v, rf"This leaves out the factor ${sp['k']}$ that multiplies $x$ inside the function. Replacing $u$ by ${ut}$ puts ${sp['k']}$ to the power ${sp['kex'][0]}$ in each term."))
    if sp["m"] != 1:
        v = dict(sp); v["m"] = 1; v["A"] = b["A"]; v["B"] = b["B"] + sp["s"]
        out.append(("m", v, rf"This replaces $x^{{{sp['m']}}}$ by $x$ in $u$. Each power of $u$ carries the factor $x^{{{sp['m']}}}$, so the exponent of $x$ is ${lin(sp['A'], sp['B'])}$."))
    elif sp["s"] > 0:
        v = dict(sp); v["s"] = 0; v["B"] = b["B"]
        out.append(("s", v, rf"This leaves out the factor $x^{{{sp['s']}}}$ in front of the function, which raises every exponent by ${sp['s']}$."))
    for tx, fn, why in b["denw"]:
        v = dict(sp); v["den"] = (tx, fn)
        out.append(("den", v, why))
    for tx, fn, why in b["sgw"]:
        v = dict(sp); v["sg"] = (tx, fn)
        out.append(("sg", v, why))
    return out

def rand_spec(r, bases=None):
    base = r.choice(bases or list(BASES))
    k = r.choice([1, 1, 2, 3, 4, 5]); m = r.choice([1, 1, 2, 3]); c = r.choice([1, 1, 2, 3, 4]); s = r.choice([0, 0, 1, 2])
    if base in ("sin", "cos", "atan") and m > 2: m = 2
    return mkspec(base, k, m, c, s)

def intro_series(base):
    return {"exp": r"e^{u} = \sum_{n=0}^{\infty} \dfrac{u^{n}}{n!}", "sin": r"\sin u = \sum_{n=0}^{\infty} \dfrac{(-1)^{n}u^{2n+1}}{(2n+1)!}", "cos": r"\cos u = \sum_{n=0}^{\infty} \dfrac{(-1)^{n}u^{2n}}{(2n)!}",
            "geo": r"\dfrac{1}{1 - u} = \sum_{n=0}^{\infty} u^{n}", "geoalt": r"\dfrac{1}{1 + u} = \sum_{n=0}^{\infty} (-1)^{n}u^{n}", "ln1": r"\ln(1 + u) = \sum_{n=1}^{\infty} \dfrac{(-1)^{n+1}u^{n}}{n}", "atan": r"\arctan u = \sum_{n=0}^{\infty} \dfrac{(-1)^{n}u^{2n+1}}{2n+1}"}[base]

def key_why(sp):
    ut = ("" if sp["k"] == 1 else str(sp["k"])) + ("x" if sp["m"] == 1 else f"x^{{{sp['m']}}}")
    pre = "" if (sp["c"] == 1 and sp["s"] == 0) else (" and multiply by $" + (("" if sp["c"] == 1 else str(sp["c"])) + ("" if sp["s"] == 0 else ("x" if sp["s"] == 1 else f"x^{{{sp['s']}}}"))) + "$")
    return rf"Start from ${intro_series(sp['base'])}$, replace $u$ by ${ut}${pre}. The general term becomes ${spec_tex(sp)}$."

@T("10.14")
def t1014_sigma(r):
    sp = rand_spec(r)
    if sp["c"] > 1 and sp["k"] > 1 and sp["den"][0] is None and False: raise Skip("x")
    check_spec(sp, 4)
    stem = rf"What is the Maclaurin series for $f(x) = {spec_f(sp)}$?"
    key = spec_sum(sp)
    vs = spec_variants(sp)
    cands = []
    for lab, v, why in vs:
        t_ = spec_sum(v)
        cands.append((t_, t_, why))
    return it("moderate", "10.14", D(stem), (key, key_why(sp)), pick(r, key, cands))

@T("10.14")
def t1014_terms(r):
    sp = rand_spec(r); T_ = r.choice([3, 4])
    check_spec(sp, T_)
    stem = rf"What are the first {'three' if T_ == 3 else 'four'} nonzero terms of the Maclaurin series for $f(x) = {spec_f(sp)}$?"
    tx = lambda s_: ltx(spec_terms(s_, T_)) + r" + \cdots"
    key = tx(sp)
    cands = [(tx(v), tx(v), why) for lab, v, why in spec_variants(sp)]
    why = key_why(sp) + rf" The first {'three' if T_ == 3 else 'four'} terms are ${key}$."
    return it("moderate", "10.14", D(stem), (key, why), pick(r, key, cands))

@T("10.14")
def t1014_coeff(r):
    sp = rand_spec(r)
    idx = sp["start"] + r.choice([1, 2, 3]); N = sp["A"] * idx + sp["B"]
    key = spec_coef(sp, idx)
    if key == 0: raise Skip("zero")
    stem = rf"What is the coefficient of $x^{{{N}}}$ in the Maclaurin series for $f(x) = {spec_f(sp)}$?"
    why = key_why(sp) + rf" The power $x^{{{N}}}$ occurs when ${lin(sp['A'], sp['B'])} = {N}$, that is, $n = {idx}$, so the coefficient is ${dfr(key)}$."
    cands = []
    for lab, v, w in spec_variants(sp):
        if v["A"] != sp["A"] or v["B"] != sp["B"]:
            continue
        cands.append((spec_coef(v, idx), fr(spec_coef(v, idx)), w))
    cands.append((key * _f(N), fr(key * _f(N)), rf"This is $f^{{({N})}}(0)$. The coefficient of $x^{{{N}}}$ is $\dfrac{{f^{{({N})}}(0)}}{{{N}!}}$."))
    cands.append((key / _f(N), fr(key / _f(N)), rf"This divides the coefficient by ${N}!$ a second time."))
    return it("difficult", "10.14", D(stem), (fr(key), why), pick(r, key, cands))

@T("10.14")
def t1014_deriv(r):
    sp = rand_spec(r)
    idx = sp["start"] + r.choice([1, 2, 3]); N = sp["A"] * idx + sp["B"]
    cf = spec_coef(sp, idx)
    key = cf * _f(N)
    if cf == 0: raise Skip("zero")
    stem = rf"The Maclaurin series for a function $f$ is ${spec_sum(sp)}$. What is $f^{{({N})}}(0)$?"
    why = rf"The coefficient of $x^{{{N}}}$ comes from $n = {idx}$ and equals ${dfr(cf)}$. Since this coefficient is $\dfrac{{f^{{({N})}}(0)}}{{{N}!}}$, $f^{{({N})}}(0) = {N}!\left({dfr(cf)}\right) = {dfr(key)}$."
    cands = [(cf, fr(cf), rf"This is the coefficient of $x^{{{N}}}$. The derivative is ${N}!$ times the coefficient."),
             (cf * N, fr(cf * N), rf"This multiplies by ${N}$ instead of ${N}!$."),
             (cf / _f(N), fr(cf / _f(N)), rf"This divides by ${N}!$ instead of multiplying."),
             (cf * _f(idx), fr(cf * _f(idx)), rf"This multiplies by ${idx}!$, using the index $n = {idx}$. The power of $x$ is ${N}$, so the factor is ${N}!$.")]
    return it("moderate", "10.14", D(stem), (fr(key), why), pick(r, key, cands))

def about_a(r):
    kind = r.choice(["inv", "exp", "ln", "cos", "sin"])
    if kind == "inv":
        a = r.choice([2, 3, 4, 5]); f = lambda t: 1 / t
        key = rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}(x - {a})^{{n}}}}{{{a}^{{n+1}}}}"
        num = lambda t: sum((-1) ** i * (t - a) ** i / a ** (i + 1) for i in range(60))
        ws = [(rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}(x - {a})^{{n}}}}{{{a}^{{n}}}}", rf"This divides by ${a}^{{n}}$. Since $\dfrac{{1}}{{x}} = \dfrac{{1}}{{{a} + (x - {a})}} = \dfrac{{1}}{{{a}}}\cdot\dfrac{{1}}{{1 + (x-{a})/{a}}}$, the denominator is ${a}^{{n+1}}$."),
              (rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(x - {a})^{{n}}}}{{{a}^{{n+1}}}}", rf"This leaves out the alternating sign. The ratio is $-\dfrac{{x - {a}}}{{{a}}}$."),
              (rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}(x - {a})^{{n}}}}{{n!\,{a}^{{n+1}}}}", r"This puts a factorial in the denominator. The series is geometric, so it has no factorial."),
              (rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}x^{{n}}}}{{{a}^{{n+1}}}}", rf"This uses powers of $x$. A series about $x = {a}$ uses powers of $(x - {a})$.")]
        ftx = r"\dfrac{1}{x}"; why = rf"Write $\dfrac{{1}}{{x}} = \dfrac{{1}}{{{a} + (x - {a})}} = \dfrac{{1}}{{{a}}}\cdot\dfrac{{1}}{{1 + \frac{{x - {a}}}{{{a}}}}}$, a geometric series with ratio $-\dfrac{{x - {a}}}{{{a}}}$. The series is ${key}$."
    elif kind == "exp":
        a = r.choice([1, 2, 3]); f = lambda t: math.exp(t)
        ea = "e" if a == 1 else rf"e^{{{a}}}"; ean = rf"e^{{-{a}}}"
        key = rf"{ea}\sum_{{n=0}}^{{\infty}} \dfrac{{(x - {a})^{{n}}}}{{n!}}"
        num = lambda t: math.exp(a) * sum((t - a) ** i / math.factorial(i) for i in range(40))
        ws = [(rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(x - {a})^{{n}}}}{{n!}}", rf"This leaves out the factor ${ea}$. Every derivative of $e^{{x}}$ at $x = {a}$ equals ${ea}$."),
              (rf"{ean}\sum_{{n=0}}^{{\infty}} \dfrac{{(x - {a})^{{n}}}}{{n!}}", rf"This uses ${ean}$. The value of $f^{{(n)}}({a})$ is ${ea}$."),
              (rf"{ea}\sum_{{n=0}}^{{\infty}} (x - {a})^{{n}}", r"This leaves out the factorial. The coefficient of $(x - a)^{n}$ is $\dfrac{f^{(n)}(a)}{n!}$."),
              (rf"{ea}\sum_{{n=0}}^{{\infty}} \dfrac{{x^{{n}}}}{{n!}}", rf"This uses powers of $x$. A series about $x = {a}$ uses powers of $(x - {a})$.")]
        ftx = "e^{x}"; why = rf"Every derivative of $e^{{x}}$ is $e^{{x}}$, so $f^{{(n)}}({a}) = {ea}$ and the coefficient of $(x - {a})^{{n}}$ is $\dfrac{{{ea}}}{{n!}}$. The series is ${key}$."
    elif kind == "ln":
        a = r.choice([2, 3, 4, 5]); f = lambda t: math.log(t)
        key = rf"\ln {a} + \sum_{{n=1}}^{{\infty}} \dfrac{{(-1)^{{n+1}}(x - {a})^{{n}}}}{{n\,{a}^{{n}}}}"
        num = lambda t: math.log(a) + sum((-1) ** (i + 1) * (t - a) ** i / (i * a ** i) for i in range(1, 80))
        ws = [(rf"\ln {a} + \sum_{{n=1}}^{{\infty}} \dfrac{{(-1)^{{n+1}}(x - {a})^{{n}}}}{{n\,{a}^{{n+1}}}}", rf"This divides by ${a}^{{n+1}}$. The $n$th derivative of $\ln x$ at ${a}$ contributes ${a}^{{n}}$ in the denominator."),
              (rf"\sum_{{n=1}}^{{\infty}} \dfrac{{(-1)^{{n+1}}(x - {a})^{{n}}}}{{n\,{a}^{{n}}}}", rf"This leaves out the constant term $f({a}) = \ln {a}$."),
              (rf"\ln {a} + \sum_{{n=1}}^{{\infty}} \dfrac{{(-1)^{{n}}(x - {a})^{{n}}}}{{n\,{a}^{{n}}}}", rf"This has the wrong sign. The first-order term is $+\dfrac{{x - {a}}}{{{a}}}$."),
              (rf"\ln {a} + \sum_{{n=1}}^{{\infty}} \dfrac{{(-1)^{{n+1}}(x - {a})^{{n}}}}{{n!\,{a}^{{n}}}}", r"This uses $n!$ in the denominator. The coefficients of the series for $\ln x$ involve $n$, not $n!$.")]
        ftx = r"\ln x"; why = rf"$f^{{(n)}}(x) = \dfrac{{(-1)^{{n+1}}(n-1)!}}{{x^{{n}}}}$, so the coefficient of $(x - {a})^{{n}}$ is $\dfrac{{(-1)^{{n+1}}}}{{n\,{a}^{{n}}}}$, and the constant term is $\ln {a}$. The series is ${key}$."
    elif kind == "cos":
        f = lambda t: math.cos(t); a = "pi/2"
        key = r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}\left(x - \frac{\pi}{2}\right)^{2n+1}}{(2n+1)!}"
        num = lambda t: sum((-1) ** (i + 1) * (t - math.pi / 2) ** (2 * i + 1) / math.factorial(2 * i + 1) for i in range(30))
        ws = [(r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n}\left(x - \frac{\pi}{2}\right)^{2n+1}}{(2n+1)!}", r"This has the wrong sign. Near $\dfrac{\pi}{2}$, $\cos x \approx -\left(x - \dfrac{\pi}{2}\right)$, so the first term is negative."),
              (r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n}\left(x - \frac{\pi}{2}\right)^{2n}}{(2n)!}", r"This is the series for $\cos\left(x - \dfrac{\pi}{2}\right)$ in the form for cosine about $0$. Here $\cos x$ at $\dfrac{\pi}{2}$ equals $0$, so only odd powers appear."),
              (r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}\left(x - \frac{\pi}{2}\right)^{2n+1}}{(2n)!}", r"This uses $(2n)!$. The odd powers $2n+1$ go with $(2n+1)!$."),
              (r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}x^{2n+1}}{(2n+1)!}", r"This is the series for $-\sin x$ about $x = 0$, not about $x = \dfrac{\pi}{2}$.")]
        ftx = r"\cos x"; why = r"$\cos\left(\dfrac{\pi}{2} + t\right) = -\sin t$, so with $t = x - \dfrac{\pi}{2}$ the series is $-\sum \dfrac{(-1)^{n}t^{2n+1}}{(2n+1)!} = " + key + "$."
        a_txt = r"\dfrac{\pi}{2}"
        return ftx, a_txt, key, ws, why, f, num, math.pi / 2
    else:
        f = lambda t: math.sin(t)
        key = r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}(x - \pi)^{2n+1}}{(2n+1)!}"
        num = lambda t: sum((-1) ** (i + 1) * (t - math.pi) ** (2 * i + 1) / math.factorial(2 * i + 1) for i in range(30))
        ws = [(r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n}(x - \pi)^{2n+1}}{(2n+1)!}", r"This has the wrong sign. Near $\pi$, $\sin x \approx -(x - \pi)$, so the first term is negative."),
              (r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n}(x - \pi)^{2n}}{(2n)!}", r"This is the series for cosine. At $x = \pi$, $\sin x = 0$, so only odd powers appear."),
              (r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}(x - \pi)^{2n+1}}{(2n)!}", r"This uses $(2n)!$. The odd powers $2n+1$ go with $(2n+1)!$."),
              (r"\sum_{n=0}^{\infty} \dfrac{(-1)^{n+1}(x - \pi)^{2n+1}}{2n+1}", r"This divides by $2n+1$ instead of $(2n+1)!$. The coefficient is $\dfrac{f^{(2n+1)}(\pi)}{(2n+1)!}$.")]
        ftx = r"\sin x"; why = r"$\sin(\pi + t) = -\sin t$, so with $t = x - \pi$ the series is $-\sum \dfrac{(-1)^{n}t^{2n+1}}{(2n+1)!} = " + key + "$."
        return ftx, r"\pi", key, ws, why, f, num, math.pi
    return ftx, str(a), key, ws, why, f, num, a

@T("10.14")
def t1014_about_a(r):
    ftx, a_txt, key, ws, why, f, num, a_val = about_a(r)
    pt = a_val + 0.3
    if abs(f(pt) - num(pt)) > 1e-6: raise AssertionError("about_a key wrong: " + key)
    stem = rf"What is the Taylor series for $f(x) = {ftx}$ about $x = {a_txt}$?"
    return it("difficult", "10.14", D(stem), (key, why), r.sample(ws, 3))

@T("10.14")
def t1014_from_derivs(r):
    k = r.choice([2, 3, 4]); form = r.choice([1, 2, 3, 4])
    if form == 1:
        given = rf"f^{{(n)}}(0) = \dfrac{{n!\,{k}^{{n}}}}{{n+1}}"
        key = rf"\sum_{{n=0}}^{{\infty}} \dfrac{{{k}^{{n}}x^{{n}}}}{{n+1}}"
        ws = [(rf"\sum_{{n=0}}^{{\infty}} \dfrac{{n!\,{k}^{{n}}x^{{n}}}}{{n+1}}", r"This uses $f^{(n)}(0)$ as the coefficient. The coefficient is $\dfrac{f^{(n)}(0)}{n!}$."),
              (rf"\sum_{{n=0}}^{{\infty}} \dfrac{{{k}^{{n}}x^{{n}}}}{{(n+1)!}}", rf"This divides by $n!$ twice. The factor $n!$ in $f^{{(n)}}(0)$ cancels the $n!$ in the coefficient formula, leaving $\dfrac{{{k}^{{n}}}}{{n+1}}$."),
              (rf"\sum_{{n=1}}^{{\infty}} \dfrac{{(n-1)!\,{k}^{{n}}x^{{n}}}}{{n+1}}", r"This divides by $n$ instead of $n!$.")]
    elif form == 2:
        given = rf"f^{{(n)}}(0) = (-{k})^{{n}}"
        key = rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}{k}^{{n}}x^{{n}}}}{{n!}}"
        ws = [(rf"\sum_{{n=0}}^{{\infty}} (-1)^{{n}}{k}^{{n}}x^{{n}}", r"This leaves out the factorial. The coefficient is $\dfrac{f^{(n)}(0)}{n!}$."),
              (rf"\sum_{{n=0}}^{{\infty}} \dfrac{{{k}^{{n}}x^{{n}}}}{{n!}}", rf"This loses the sign. $(-{k})^{{n}}$ alternates in sign."),
              (rf"\sum_{{n=1}}^{{\infty}} \dfrac{{(-1)^{{n}}{k}^{{n}}x^{{n}}}}{{n}}", r"This divides by $n$ instead of $n!$.")]
    elif form == 3:
        given = r"f^{(n)}(0) = (n+1)!"
        key = r"\sum_{n=0}^{\infty} (n+1)x^{n}"
        ws = [(r"\sum_{n=0}^{\infty} (n+1)!\,x^{n}", r"This uses $f^{(n)}(0)$ as the coefficient. The coefficient is $\dfrac{f^{(n)}(0)}{n!}$."),
              (r"\sum_{n=0}^{\infty} \dfrac{x^{n}}{n+1}", r"This divides by $(n+1)$ in place of multiplying: $\dfrac{(n+1)!}{n!} = n+1$."),
              (r"\sum_{n=0}^{\infty} \dfrac{(n+1)!\,x^{n}}{n}", r"This divides by $n$ instead of $n!$ (and fails at $n = 0$).")]
    else:
        given = rf"f^{{(n)}}(0) = {k}\cdot n!"
        key = rf"\sum_{{n=0}}^{{\infty}} {k}x^{{n}}"
        ws = [(rf"\sum_{{n=0}}^{{\infty}} {k}\,n!\,x^{{n}}", r"This uses $f^{(n)}(0)$ as the coefficient. The coefficient is $\dfrac{f^{(n)}(0)}{n!}$."),
              (rf"\sum_{{n=0}}^{{\infty}} \dfrac{{{k}x^{{n}}}}{{n!}}", r"This divides by $n!$ twice. The factor $n!$ in $f^{(n)}(0)$ cancels the $n!$ in the coefficient formula."),
              (rf"\sum_{{n=0}}^{{\infty}} {k}^{{n}}x^{{n}}", rf"This takes ${k}$ as a ratio. In $f^{{(n)}}(0) = {k}\cdot n!$ the constant ${k}$ is a factor, not a base.")]
    stem = rf"A function $f$ satisfies ${given}$ for every integer $n \ge 0$. What is the Maclaurin series for $f$?"
    why = rf"The coefficient of $x^{{n}}$ is $\dfrac{{f^{{(n)}}(0)}}{{n!}}$, which simplifies to give ${key}$."
    return it("moderate", "10.14", D(stem), (key, why), ws)

@T("10.14")
def t1014_identify(r):
    base = r.choice(list(BASES)); k = r.choice([1, 1, 2, 3, 4]); m = r.choice([1, 1, 2, 3])
    if base in ("sin", "cos", "atan") and m > 2: m = 2
    sp = mkspec(base, k, m, 1, 0)
    check_spec(sp, 4)
    sib = {"sin": "cos", "cos": "sin", "exp": "geo", "geo": "exp", "geoalt": "ln1", "ln1": "atan", "atan": "ln1"}[base]
    fk = lambda b_, kk=k, mm=m: spec_f(mkspec(b_, kk, mm, 1, 0))
    key = spec_f(sp)
    stem = rf"The Maclaurin series ${spec_sum(sp)}$ represents which function?"
    why = key_why(sp) + rf" So the function is $f(x) = {key}$."
    cands = [(fk(sib), fk(sib), rf"This function has a different pattern of coefficients. Compare the signs, powers and denominators with the series for ${spec_f(mkspec(sib, 1, 1, 1, 0)).replace('x', 'u')}$."),
             (fk(base, 1, m) if k > 1 else fk(base, -1, m), fk(base, 1, m) if k > 1 else fk(base, -1, m), (rf"This leaves out the constant ${k}$ in the exponent's base. The general term has ${k}^{{{sp['kex'][0]}}}$." if k > 1 else r"This changes the sign of the argument, which would alternate the signs of the odd-power terms or change the signs of the series.")),
             (rf"{k}\left({spec_f(mkspec(base, 1, m, 1, 0))}\right)" if k > 1 else fk(base, 1, m + 1), rf"{k}\left({spec_f(mkspec(base, 1, m, 1, 0))}\right)" if k > 1 else fk(base, 1, m + 1), (rf"This multiplies the function by ${k}$. The factor ${k}$ appears as ${k}^{{{sp['kex'][0]}}}$ in each term, so it is inside the function." if k > 1 else r"This raises the power of $x$ in the argument by one, which changes every exponent in the series.")),
             (fk(base, k, m + 1), fk(base, k, m + 1), rf"This uses $x^{{{m + 1}}}$ in the argument. The exponents in the series are ${lin(sp['A'], sp['B'])}$, which match $x^{{{m}}}$.")]
    return it("easy", "10.14", D(stem), (key, why), pick(r, key, cands))

# ---------------------------------------------------------------- 10.15 representing functions as power series
@T("10.15")
def t1015_geom(r):
    c = r.choice([1, 2, 3, 4, 5]); d = r.choice([2, 3, 4, 5, 6]); e = r.choice([1, 2, 3]); m = r.choice([1, 1, 2]); plus = r.choice([False, True])
    if e == d: raise Skip("same")
    rho = Rational(e, d) * (-1 if plus else 1); first = Rational(c, d)
    xp = "x" if m == 1 else f"x^{{{m}}}"; ec = "" if e == 1 else str(e)
    ft = rf"\dfrac{{{c}}}{{{d} {'+' if plus else '-'} {ec}{xp}}}"
    sym = c / (d + e * x ** m) if plus else c / (d - e * x ** m)
    ser = sseries(sym, x, 0, 4 * m).removeO()
    chk = sum(first * rho ** i * x ** (m * i) for i in range(4))
    assert expand(ser - chk) == 0
    def sg(f_, rho_, mm):
        co = "" if f_ == 1 else dfr(f_)
        return rf"\sum_{{n=0}}^{{\infty}} {co}\left({dfr(rho_)}\right)^{{n}}x^{{{'n' if mm == 1 else str(mm) + 'n'}}}"
    key = sg(first, rho, m)
    stem = rf"What is the Maclaurin series for $f(x) = {ft}$?"
    why = rf"Factor ${d}$ from the denominator: $f(x) = \dfrac{{{dfr(first)}}}{{1 - \left({dfr(rho)}\right){xp}}}$. This is a geometric series with first term ${dfr(first)}$ and ratio ${dfr(rho)}{xp}$, so $f(x) = {key}$."
    cands = [(sg(Rational(c), rho, m), "", rf"This uses ${c}$ as the first term. After factoring ${d}$ out of the denominator, the first term is $\dfrac{{{c}}}{{{d}}}$."),
             (sg(first, Rational(e), m), "", rf"This uses ${e}$ as the ratio. The ratio is ${dfr(rho)}$, since the denominator must be written as ${d}(1 - \text{{ratio}})$."),
             (sg(first, -rho, m), "", "This has the wrong sign on the ratio. " + (r"For $d + e x^{m}$ the ratio is $-\dfrac{e}{d}x^{m}$." if plus else r"For $d - e x^{m}$ the ratio is $+\dfrac{e}{d}x^{m}$.")),
             (sg(first, Rational(d, e), m), "", r"This uses the reciprocal of the ratio."),
             (sg(first, rho, 1) if m > 1 else "", "", rf"This uses $x^{{n}}$ in place of $x^{{{m}n}}$. The ratio contains $x^{{{m}}}$, so every power is multiplied by ${m}$.")]
    cands = [(a_, a_, w) for a_, _, w in cands if a_]
    return it("moderate", "10.15", D(stem), (key, why), pick(r, key, cands))

@T("10.15")
def t1015_interval(r):
    c = r.choice([1, 2, 3, 5]); d = r.choice([2, 3, 4, 5, 6, 8]); e = r.choice([1, 2, 3]); m = r.choice([1, 2]); plus = r.choice([False, True])
    if e == d: raise Skip("same")
    xp = "x" if m == 1 else f"x^{{{m}}}"; ec = "" if e == 1 else str(e)
    ft = rf"\dfrac{{{c}}}{{{d} {'+' if plus else '-'} {ec}{xp}}}"
    R = (Rational(d, e)) ** Rational(1, m)
    R = nsimplify(R) if m == 1 else sqrt(Rational(d, e))
    key = rf"|x| < {L(R)}"
    stem = rf"The Maclaurin series for $f(x) = {ft}$ is a geometric series. For which values of $x$ does the series converge?"
    why = rf"The ratio is $\pm\dfrac{{{e}}}{{{d}}}{xp}$, so the series converges when $\dfrac{{{e}}}{{{d}}}{'|x|' if m == 1 else 'x^{2}'} < 1$, that is, $|x| < {L(R)}$."
    inv = Rational(e, d) if m == 1 else sqrt(Rational(e, d))
    cands = [(rf"|x| < {L(inv)}", rf"|x| < {L(inv)}", rf"This uses the reciprocal of the radius. The condition is $\dfrac{{{e}}}{{{d}}}{'|x|' if m == 1 else 'x^{2}'} < 1$."),
             (rf"|x| < {L(R)}".replace("<", r"\le"), rf"|x| \le {L(R)}", r"This includes the endpoints. At each endpoint the ratio has absolute value $1$ and the series diverges."),
             (rf"|x| < {d}", rf"|x| < {d}", rf"This uses the constant ${d}$ alone, ignoring the coefficient in front of $x$ in the denominator."),
             (rf"|x| < {L(Rational(d, e))}", rf"|x| < {L(Rational(d, e))}", r"This ignores the root. The ratio is proportional to $x^{2}$, so the condition is $x^{2} < \dfrac{d}{e}$.") if m == 2 else (rf"|x| < {L(Rational(d, e) + 1)}", rf"|x| < {L(Rational(d, e) + 1)}", r"This adds $1$ to the radius for no reason."),
             ]
    return it("moderate", "10.15", D(stem), (key, why), pick(r, key, cands))

@T("10.15")
def t1015_deriv_series(r):
    k = r.choice([2, 3, 4, 5]); form = r.choice(["d", "i"])
    if form == "d":
        stem = rf"The Maclaurin series for $\dfrac{{1}}{{1 - {k}x}}$ is $\displaystyle\sum_{{n=0}}^{{\infty}} {k}^{{n}}x^{{n}}$. Which is the Maclaurin series for $\dfrac{{{k}}}{{(1 - {k}x)^{{2}}}}$?"
        key = rf"\sum_{{n=1}}^{{\infty}} n\,{k}^{{n}}x^{{n-1}}"
        why = rf"Since $\dfrac{{d}}{{dx}}\left(\dfrac{{1}}{{1 - {k}x}}\right) = \dfrac{{{k}}}{{(1 - {k}x)^{{2}}}}$, differentiate the series term by term: $\dfrac{{d}}{{dx}}\left({k}^{{n}}x^{{n}}\right) = n\,{k}^{{n}}x^{{n-1}}$, starting at $n = 1$."
        cands = [(rf"\sum_{{n=1}}^{{\infty}} n\,{k}^{{n}}x^{{n}}", "", r"This does not lower the power of $x$ when differentiating. The derivative of $x^{n}$ is $nx^{n-1}$."),
                 (rf"\sum_{{n=1}}^{{\infty}} n\,{k}^{{n-1}}x^{{n-1}}", "", rf"This differentiates $x^{{n}}$ but does not keep the factor ${k}^{{n}}$ intact. The derivative of ${k}^{{n}}x^{{n}}$ is $n\,{k}^{{n}}x^{{n-1}}$."),
                 (rf"\sum_{{n=0}}^{{\infty}} \dfrac{{{k}^{{n}}x^{{n+1}}}}{{n+1}}", "", r"This integrates the series instead of differentiating it."),
                 (rf"\sum_{{n=1}}^{{\infty}} \dfrac{{{k}^{{n}}x^{{n-1}}}}{{n}}", "", r"This divides by $n$ instead of multiplying by $n$. Differentiating $x^{n}$ gives $nx^{n-1}$.")]
    else:
        stem = rf"The Maclaurin series for $\dfrac{{1}}{{1 + {k}x}}$ is $\displaystyle\sum_{{n=0}}^{{\infty}} (-1)^{{n}}{k}^{{n}}x^{{n}}$. Which is the Maclaurin series for $\ln(1 + {k}x)$?"
        key = rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}{k}^{{n+1}}x^{{n+1}}}}{{n+1}}"
        why = rf"Since $\ln(1 + {k}x) = \displaystyle\int_{{0}}^{{x}} \dfrac{{{k}}}{{1 + {k}t}}\,dt$, integrate ${k}\cdot(-1)^{{n}}{k}^{{n}}t^{{n}}$ term by term: $\dfrac{{(-1)^{{n}}{k}^{{n+1}}x^{{n+1}}}}{{n+1}}$."
        cands = [(rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}{k}^{{n}}x^{{n+1}}}}{{n+1}}", "", rf"This integrates $\dfrac{{1}}{{1 + {k}x}}$ and misses the factor ${k}$ from the chain rule: $\dfrac{{d}}{{dx}}\ln(1 + {k}x) = \dfrac{{{k}}}{{1 + {k}x}}$."),
                 (rf"\sum_{{n=0}}^{{\infty}} (-1)^{{n}}{k}^{{n+1}}x^{{n+1}}", "", r"This leaves out the division by $n + 1$ that comes from integrating $x^{n}$."),
                 (rf"\sum_{{n=1}}^{{\infty}} (-1)^{{n}}n\,{k}^{{n}}x^{{n-1}}", "", r"This differentiates the series instead of integrating it."),
                 (rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}{k}^{{n+1}}x^{{n}}}}{{n+1}}", "", r"This divides by $n + 1$ but does not raise the power of $x$. Integrating $x^{n}$ gives $\dfrac{x^{n+1}}{n+1}$.")]
    return it("moderate", "10.15", D(stem), (key, why), pick(r, key, [(c_[0], c_[0], c_[2]) for c_ in cands]))

@T("10.15")
def t1015_closed(r):
    fam = r.choice(["exp", "ln", "atan"])
    if fam == "exp":
        c = r.choice([2, 3, -1, -2, Rational(1, 2), Rational(1, 3)]); c = sympify(c)
        ser = rf"\sum_{{n=0}}^{{\infty}} \dfrac{{\left({L(c)}\right)^{{n}}}}{{n!}}"
        key = L(E ** c)
        why = rf"Since $e^{{x}} = \displaystyle\sum_{{n=0}}^{{\infty}} \dfrac{{x^{{n}}}}{{n!}}$, this is the series at $x = {L(c)}$, so the sum is ${key}$."
        cands = [(E ** (-c), L(E ** (-c)), r"This has the wrong sign in the exponent."), (E ** (1 / c), L(E ** (1 / c)), r"This uses the reciprocal of the value of $x$."), (c * E, L(c * E), r"This multiplies $e$ by the value of $x$."), (c, L(c), r"This is the value of $x$ itself, not $e^{x}$.")]
    elif fam == "ln":
        q = r.choice([2, 3, 4, 5])
        ser = rf"\sum_{{n=1}}^{{\infty}} \dfrac{{(-1)^{{n+1}}}}{{n\cdot {q}^{{n}}}}"
        key = L(log(Rational(q + 1, q)))
        why = rf"Since $\ln(1 + x) = \displaystyle\sum_{{n=1}}^{{\infty}} \dfrac{{(-1)^{{n+1}}x^{{n}}}}{{n}}$, this is the series at $x = \dfrac{{1}}{{{q}}}$, so the sum is $\ln\left(1 + \dfrac{{1}}{{{q}}}\right) = {key}$."
        cands = [(log(Rational(q - 1, q)), L(log(Rational(q - 1, q))), r"This is $\ln(1 - x)$, a sign error. The series is for $\ln(1 + x)$."), (log(q), L(log(q)), r"This uses $\ln$ of the denominator, not $\ln(1 + x)$ at $x = \dfrac{1}{q}$."), (Rational(1, q), L(Rational(1, q)), r"This is only the first term of the series."), (log(Rational(q, q + 1)), L(log(Rational(q, q + 1))), r"This is the negative of the correct value. The series gives $\ln(1 + x)$.")]
    else:
        q = r.choice([2, 3, 4, 5])
        ser = rf"\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}}}{{(2n+1)\,{q}^{{2n+1}}}}"
        key = L(atan(Rational(1, q)))
        why = rf"Since $\arctan x = \displaystyle\sum_{{n=0}}^{{\infty}} \dfrac{{(-1)^{{n}}x^{{2n+1}}}}{{2n+1}}$, this is the series at $x = \dfrac{{1}}{{{q}}}$, so the sum is ${key}$."
        cands = [(atan(q), L(atan(q)), rf"This uses $x = {q}$ instead of $x = \dfrac{{1}}{{{q}}}$."), (Rational(1, q), L(Rational(1, q)), r"This is only the first term of the series."), (atan(Rational(1, q * q)), L(atan(Rational(1, q * q))), rf"This uses $x = \dfrac{{1}}{{{q * q}}}$. The powers in the series are ${q}^{{2n+1}}$, so $x = \dfrac{{1}}{{{q}}}$."), (tan(Rational(1, q)), L(tan(Rational(1, q))), r"This uses $\tan x$ in place of $\arctan x$.")]
    stem = rf"What is the sum of the series ${ser}$?"
    kv = key
    return it("difficult", "10.15", D(stem), (key, why), pick(r, key, cands))

@T("10.15")
def t1015_sum_function(r):
    c = r.choice([1, 2, 3, 5]); rr = r.choice([2, 3, 4, -2, -3]); s = r.choice([1, 2, 3])
    rtx = rf"{abs(rr)}^{{n}}"; sg_ = "(-1)^{n}" if rr < 0 else ""
    term = (f"{c}\\cdot " if c > 1 else "") + ((sg_ + "\\,") if sg_ else "") + rtx + f"x^{{n+{s}}}"
    stem = rf"For $|x| < \dfrac{{1}}{{{abs(rr)}}}$, the series ${SD(term, 0)}$ equals which function?"
    ax = "" if abs(rr) == 1 else str(abs(rr))
    den = f"1 - {rr}x" if rr > 0 else f"1 + {abs(rr)}x"
    pre = (str(c) if c > 1 else "") + (f"x^{{{s}}}" if s > 1 else "x")
    key = rf"\dfrac{{{pre}}}{{{den}}}"
    why = rf"Factor out $x^{{{s}}}$ to get ${c if c > 1 else ''}x^{{{s}}}\displaystyle\sum_{{n=0}}^{{\infty}} ({rr}x)^{{n}}$, a geometric series with ratio ${rr}x$ and first term $1$. Its sum is $\dfrac{{1}}{{1 - ({rr}x)}}$, so the function is ${key}$."
    other = f"1 + {rr}x" if rr > 0 else f"1 - {abs(rr)}x"
    cands = [(rf"\dfrac{{{pre}}}{{{other}}}", "", r"This has the wrong sign in the denominator. The ratio is $r x$, so the denominator is $1 - rx$."),
             (rf"\dfrac{{{c if c > 1 else ''}}}{{{den}}}".replace("{}", "{1}"), "", rf"This leaves out the factor $x^{{{s}}}$ in the numerator, which comes from the shifted exponent $n + {s}$."),
             (rf"\dfrac{{{pre}}}{{1 - x}}", "", rf"This uses ratio $x$ and ignores the factor ${abs(rr)}$ in each term."),
             (rf"\dfrac{{{pre}}}{{{abs(rr)} - x}}", "", r"This puts the constant in the wrong place. The denominator is $1 - rx$, not $r - x$.")]
    return it("moderate", "10.15", D(stem), (key, why), pick(r, key, [(c_[0], c_[0], c_[2]) for c_ in cands]))

@T("10.15")
def t1015_diff_sum(r):
    k = r.choice([1, 2, 3, 4]); kx = "x" if k == 1 else f"{k}x"
    stem = rf"For $|{kx}| < 1$, the series $\displaystyle\sum_{{n=1}}^{{\infty}} n\left({kx}\right)^{{n}}$ equals which function?"
    key = rf"\dfrac{{{kx}}}{{(1 - {kx})^{{2}}}}"
    why = rf"Let $u = {kx}$. Since $\dfrac{{1}}{{1 - u}} = \sum u^{{n}}$, differentiating gives $\dfrac{{1}}{{(1 - u)^{{2}}}} = \sum_{{n=1}}^{{\infty}} n u^{{n-1}}$. Multiplying by $u$ gives $\sum n u^{{n}} = \dfrac{{u}}{{(1 - u)^{{2}}}} = {key}$."
    cands = [(rf"\dfrac{{1}}{{(1 - {kx})^{{2}}}}", "", r"This is the series $\sum n u^{n-1}$, with the power one lower. Multiplying by $u$ gives $\sum n u^{n}$."),
             (rf"\dfrac{{{kx}}}{{1 - {kx}}}", "", r"This is the series $\sum_{n=1}^{\infty} u^{n}$. The factor $n$ in each term comes from differentiating, which gives a squared denominator."),
             (rf"\dfrac{{{k}}}{{(1 - {kx})^{{2}}}}", "", r"This is the derivative of $\dfrac{1}{1 - kx}$, which is the series $\sum n k^{n} x^{n-1}$ with $x^{n-1}$, not $x^{n}$."),
             (rf"-\dfrac{{{kx}}}{{(1 - {kx})^{{2}}}}", "", r"This has the wrong sign. All terms of the series are positive for $u > 0$.")]
    return it("difficult", "10.15", D(stem), (key, why), pick(r, key, [(c_[0], c_[0], c_[2]) for c_ in cands]))

FN1015 = [(r"e^{-x^{2}}", exp(-x ** 2)), (r"\cos\left(x^{2}\right)", cos(x ** 2)), (r"\dfrac{1}{1 + x^{3}}", 1 / (1 + x ** 3)), (r"\sin\left(x^{2}\right)", sin(x ** 2)), (r"e^{x^{2}}", exp(x ** 2)), (r"\dfrac{1}{1 + x^{2}}", 1 / (1 + x ** 2))]

def int_terms(fs, T_):
    ser = sseries(fs, x, 0, 30).removeO()
    poly = Poly(ser, x)
    terms = [(mono[0], coef) for mono, coef in sorted(poly.terms(), key=lambda t: t[0][0]) if coef != 0]
    return terms[:T_]

@T("10.15")
def t1015_approx(r):
    ftx, fs = r.choice(FN1015); b = r.choice([Rational(1, 2), 1, Rational(1, 3), Rational(2, 3), Rational(1, 4)]); T_ = r.choice([2, 3])
    terms = int_terms(fs, T_)
    P = lambda ts, bb=b: sum(c_ * bb ** (e_ + 1) / (e_ + 1) for e_, c_ in ts)
    key = P(terms)
    ser_t = ltx(sum(c_ * x ** e_ for e_, c_ in terms)) + r" + \cdots"
    stem = rf"The first {'two' if T_ == 2 else 'three'} nonzero terms of the Maclaurin series for $f(x) = {ftx}$ are used to approximate $\displaystyle\int_{{0}}^{{{L(b)}}} f(x)\,dx$. What is the approximation?"
    why = rf"The series begins $f(x) = {ser_t}$. Integrating the {'two' if T_ == 2 else 'three'} terms from $0$ to ${L(b)}$ gives ${sj([dfr(c_ * b ** (e_ + 1) / (e_ + 1)) for e_, c_ in terms])} = {dfr(key)}$."
    cands = [(sum(c_ * b ** e_ for e_, c_ in terms), None, r"This evaluates the series at the upper limit without integrating. The integral of each term raises its power by one and divides by the new power."),
             (sum(c_ * b ** (e_ + 1) for e_, c_ in terms), None, r"This raises each power by one but does not divide by the new power."),
             (P(terms[:-1]) if len(terms) > 1 else None, None, r"This leaves out the last of the given terms."),
             (sum(c_ * e_ * b ** (e_ - 1) for e_, c_ in terms if e_ > 0), None, r"This differentiates the terms instead of integrating them."),
             (sum(c_ * b ** (e_ + 1) / (e_ + 1) for e_, c_ in sseries_terms(fs, T_ + 1)), None, r"This uses one more term than asked for.")]
    cands = [(v, fr(v), w) for v, _, w in cands if v is not None]
    return it("difficult", "10.15", D(stem), (fr(key), why), pick(r, key, cands))

def sseries_terms(fs, T_):
    return int_terms(fs, T_)

@T("10.15")
def t1015_calc(r):
    ftx, fs = r.choice(FN1015[:4]); T_ = r.choice([2, 3, 4]); b = r.choice([0.5, 1, 0.8, 0.6])
    terms = int_terms(fs, T_)
    P = lambda ts: float(sum(c_ * sympify(b) ** (e_ + 1) / (e_ + 1) for e_, c_ in ts))
    key = P(terms)
    f_ = sympy.lambdify(x, fs, "mpmath")
    exact = float(mpmath.quad(f_, [0, b]))
    cands = [(dec(P(terms[:-1])), dec(P(terms[:-1])), r"This leaves out the last of the given terms."),
             (dec(P(int_terms(fs, T_ + 1))), dec(P(int_terms(fs, T_ + 1))), r"This uses one more term than asked for."),
             (dec(exact), dec(exact), r"This is the value of the integral from a calculator, not the approximation from the first terms of the series."),
             (dec(sum(float(c_) * b ** e_ for e_, c_ in terms)), dec(sum(float(c_) * b ** e_ for e_, c_ in terms)), r"This evaluates the series terms at the upper limit without integrating.")]
    stem = rf"The first {['', '', 'two', 'three', 'four'][T_]} nonzero terms of the Maclaurin series for $f(x) = {ftx}$ are used to approximate $\displaystyle\int_{{0}}^{{{b:g}}} f(x)\,dx$. What is the approximation? Give the value to three decimal places."
    ser_t = ltx(sum(c_ * x ** e_ for e_, c_ in terms)) + r" + \cdots"
    why = rf"The series begins $f(x) = {ser_t}$. Integrating these terms from $0$ to ${b:g}$ term by term gives approximately ${dec(key)}$."
    return it("moderate", "10.15", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)


# ---------------------------------------------------------------- more calculator templates
@T("10.2")
def t102_calc_partial(r):
    a = r.choice([2, 3, 5, 10]); q = r.choice([0.8, 0.9, 0.95, -0.7, 0.6, -0.9]); N = r.choice([8, 10, 12, 15, 20])
    S = lambda M: a * (1 - q ** M) / (1 - q)
    key = S(N)
    stem = rf"What is the sum of the first ${N}$ terms of the geometric series ${SD(rf'{a}({q:g})^{{n-1}}')}$? Give the value to three decimal places."
    why = rf"For a geometric series with first term ${a}$ and ratio ${q:g}$, the sum of the first ${N}$ terms is $\dfrac{{{a}\left(1 - ({q:g})^{{{N}}}\right)}}{{1 - ({q:g})}} \approx {dec(key)}$."
    cands = [(dec(a / (1 - q)), dec(a / (1 - q)), r"This is the sum of the whole series, not of the first terms."),
             (dec(S(N - 1)), dec(S(N - 1)), rf"This is the sum of ${N - 1}$ terms, one term short."),
             (dec(S(N + 1)), dec(S(N + 1)), rf"This is the sum of ${N + 1}$ terms, one term too many."),
             (dec(a * (1 - q ** N) / (1 + q)), dec(a * (1 - q ** N) / (1 + q)), r"This divides by $1 + r$ instead of $1 - r$.")]
    return it("moderate", "10.2", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.2")
def t102_calc_least(r):
    q = r.choice([0.5, 0.6, 0.7, 0.8, 0.9, 0.95]); eps = r.choice([0.1, 0.01, 0.001, 0.0001])
    N = 1
    while q ** N / (1 - q) >= eps:
        N += 1
        if N > 5000: raise Skip("big")
    if N < 3: raise Skip("small")
    S_inf = 1 / (1 - q)
    stem = rf"The geometric series ${SD(rf'({q:g})^{{n}}', 0)}$ has sum ${dec(S_inf)}$ or $\dfrac{{1}}{{1 - {q:g}}}$. What is the least number of terms $N$ whose sum is within ${eps:g}$ of the sum of the series?"
    stem = rf"The geometric series ${SD(rf'({q:g})^{{n}}', 0)}$ converges to $\dfrac{{1}}{{1 - {q:g}}}$. What is the least number of terms $N$ whose sum is within ${eps:g}$ of the sum of the series?"
    why = rf"The error after $N$ terms is $\dfrac{{({q:g})^{{N}}}}{{1 - {q:g}}}$. For $N = {N - 1}$ it is about ${q ** (N - 1) / (1 - q):.5f}$, which is not less than ${eps:g}$. For $N = {N}$ it is about ${q ** N / (1 - q):.5f}$, which is less than ${eps:g}$."
    N0 = math.ceil(math.log(eps) / math.log(q))
    cands = [(N - 1, str(N - 1), rf"With ${N - 1}$ terms the error is about ${q ** (N - 1) / (1 - q):.5f}$, which is not less than ${eps:g}$."),
             (N + 1, str(N + 1), rf"${N}$ terms already give an error less than ${eps:g}$."),
             (N0, str(N0), rf"This solves $({q:g})^{{N}} < {eps:g}$ and leaves out the factor $\dfrac{{1}}{{1 - {q:g}}}$ in the error."),
             (N + 2, str(N + 2), rf"${N}$ terms already give an error less than ${eps:g}$.")]
    return it("difficult", "10.2", D(stem), (str(N), why), pick(r, N, cands), calc=True)

@T("10.4")
def t104_calc_ln(r):
    q = r.choice([1.5, 2.5, 3, 2, 1.2]); s = r.choice([2, 3])
    key = math.log(s) ** (1 - q) / (q - 1)
    stem = rf"What is the value of $\displaystyle\int_{{{s}}}^{{\infty}} \dfrac{{1}}{{x(\ln x)^{{{q:g}}}}}\,dx$? Give the value to three decimal places."
    why = rf"With $u = \ln x$, the integral is $\displaystyle\int_{{\ln {s}}}^{{\infty}} u^{{-{q:g}}}\,du = \dfrac{{(\ln {s})^{{{1 - q:g}}}}}{{{q - 1:g}}} \approx {dec(key)}$."
    cands = [(dec(math.log(s) ** (1 - q)), dec(math.log(s) ** (1 - q)), rf"This leaves out the division by ${q - 1:g}$."),
             (dec(s ** (1 - q) / (q - 1)), dec(s ** (1 - q) / (q - 1)), rf"This substitutes ${s}$ instead of $\ln {s}$ into the antiderivative."),
             (dec(-math.log(s) ** (1 - q) / (q - 1)), dec(-math.log(s) ** (1 - q) / (q - 1)), r"This has the wrong sign. The upper limit contributes $0$."),
             (dec(math.log(s) ** (-q) / q), dec(math.log(s) ** (-q) / q), r"This lowers the exponent instead of raising it when integrating.")]
    return it("difficult", "10.4", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.5")
def t105_calc_partial(r):
    q = r.choice([1.5, 2, 2.5, 3, 1.2]); N = r.choice([5, 6, 8, 10, 12])
    S = lambda M: sum(1 / k ** q for k in range(1, M + 1))
    key = S(N)
    stem = rf"The $p$-series ${SD(rf'\dfrac{{1}}{{n^{{{q:g}}}}}')}$ converges. What is the sum of its first ${N}$ terms? Give the value to three decimal places."
    why = rf"Add $1 + \dfrac{{1}}{{2^{{{q:g}}}}} + \cdots + \dfrac{{1}}{{{N}^{{{q:g}}}}}$ on a calculator: $S_{{{N}}} \approx {dec(key)}$."
    zeta = float(mpmath.zeta(q))
    cands = [(dec(S(N - 1)), dec(S(N - 1)), rf"This is $S_{{{N - 1}}}$, one term short."), (dec(S(N + 1)), dec(S(N + 1)), rf"This is $S_{{{N + 1}}}$, one term too many."),
             (dec(zeta), dec(zeta), rf"This is the sum of the whole series, not of the first ${N}$ terms."),
             (dec(sum(1 / k ** (q - 1) if q > 1 else 0 for k in range(1, N + 1))), dec(sum(1 / k ** (q - 1) for k in range(1, N + 1))), rf"This uses the exponent ${q - 1:g}$ in place of ${q:g}$.")]
    return it("easy", "10.5", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.7")
def t107_calc(r):
    tx, f = r.choice(FAM1010C); N = r.choice([4, 5, 6, 7]); sg = r.choice([0, 1]); sgt = "(-1)^{n}" if sg == 0 else "(-1)^{n+1}"
    S = lambda M: sum((-1) ** (k + sg) * f(k) for k in range(1, M + 1))
    key = S(N)
    stem = rf"The series ${SD(rf'{sgt}\,{tx}')}$ converges by the alternating series test. What is the sum of its first ${N}$ terms? Give the value to three decimal places."
    why = rf"Add the first ${N}$ terms with alternating signs on a calculator: $S_{{{N}}} \approx {dec(key)}$."
    cands = [(dec(S(N - 1)), dec(S(N - 1)), rf"This is $S_{{{N - 1}}}$, one term short."), (dec(S(N + 1)), dec(S(N + 1)), rf"This is $S_{{{N + 1}}}$, one term too many."),
             (dec(sum(f(k) for k in range(1, N + 1))), dec(sum(f(k) for k in range(1, N + 1))), r"This adds the absolute values of the terms, ignoring the signs."),
             (dec(-key), dec(-key), r"This has the signs of the terms reversed. Check the sign of the first term.")]
    return it("easy", "10.7", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.8")
def t108_calc_ratio(r):
    e = r.choice([1, 2, 3]); c, d = r.sample([2, 3, 4, 5, 6, 7], 2); N = r.choice([5, 8, 10, 15, 20])
    a = lambda k: k ** e * c ** k / d ** k
    key = a(N + 1) / a(N)
    stem = rf"For the series $\sum a_n$ with $a_n = {rf'\dfrac{{n^{{{e}}}\,{c}^{{n}}}}{{{d}^{{n}}}}' if e > 1 else rf'\dfrac{{n\,{c}^{{n}}}}{{{d}^{{n}}}}'}$, what is $\left|\dfrac{{a_{{{N + 1}}}}}{{a_{{{N}}}}}\right|$? Give the value to three decimal places."
    why = rf"$\dfrac{{a_{{{N + 1}}}}}{{a_{{{N}}}}} = \left(\dfrac{{{N + 1}}}{{{N}}}\right)^{{{e}}}\cdot\dfrac{{{c}}}{{{d}}} \approx {dec(key)}$. As $N$ grows, this tends to $\dfrac{{{c}}}{{{d}}}$."
    cands = [(dec(c / d), dec(c / d), rf"This is the limit $\dfrac{{{c}}}{{{d}}}$, not the ratio for $n = {N}$."),
             (dec(a(N) / a(N + 1)), dec(a(N) / a(N + 1)), r"This is the reciprocal. The ratio is $\dfrac{a_{n+1}}{a_n}$."),
             (dec(a(N) / a(N - 1)), dec(a(N) / a(N - 1)), rf"This is $\dfrac{{a_{{{N}}}}}{{a_{{{N - 1}}}}}$, one index too low."),
             (dec(a(N + 2) / a(N + 1)), dec(a(N + 2) / a(N + 1)), rf"This is $\dfrac{{a_{{{N + 2}}}}}{{a_{{{N + 1}}}}}$, one index too high.")]
    return it("moderate", "10.8", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.9")
def t109_calc(r):
    q = r.choice([1, 1.5, 2, 0.5]); N = r.choice([6, 8, 10, 12]); sg = r.choice([0, 1]); sgt = "(-1)^{n}" if sg == 0 else "(-1)^{n+1}"
    den = "n" if q == 1 else (r"\sqrt{n}" if q == 0.5 else f"n^{{{q:g}}}")
    T_ = lambda M: sum(1 / k ** q for k in range(1, M + 1))
    S = lambda M: sum((-1) ** (k + sg) / k ** q for k in range(1, M + 1))
    key = T_(N)
    stem = rf"Let $a_n = \dfrac{{{sgt}}}{{{den}}}$. What is $\displaystyle\sum_{{n=1}}^{{{N}}} |a_n|$? Give the value to three decimal places."
    why = rf"$\sum_{{n=1}}^{{{N}}} |a_n| = \sum_{{n=1}}^{{{N}}} \dfrac{{1}}{{{den}}} \approx {dec(key)}$. This is a partial sum of the series of absolute values."
    cands = [(dec(S(N)), dec(S(N)), r"This is the partial sum of $\sum a_n$ with the signs. The question asks for the sum of the absolute values."),
             (dec(T_(N - 1)), dec(T_(N - 1)), rf"This adds only ${N - 1}$ terms."), (dec(T_(N + 1)), dec(T_(N + 1)), rf"This adds ${N + 1}$ terms."),
             (dec(-S(N)), dec(-S(N)), r"This has the sign of the signed partial sum reversed and ignores the absolute values.")]
    return it("easy", "10.9", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.10")
def t1010_calc_least(r):
    tx, f = r.choice(FAM1010C); sg = r.choice(["(-1)^{n}", "(-1)^{n+1}"]); eps = r.choice([0.1, 0.05, 0.01, 0.005, 0.001])
    N = 1
    while f(N + 1) >= eps:
        N += 1
        if N > 2000: raise Skip("big")
    if N < 2: raise Skip("small")
    M = 1
    while f(M) >= eps: M += 1
    stem = rf"The series ${SD(rf'{sg}\,{tx}')}$ converges. By the alternating series error bound, what is the least number of terms $N$ whose sum $S_N$ guarantees $\left|S - S_N\right| < {eps:g}$?"
    why = rf"The error is at most the first omitted term, for $n = N + 1$. On a calculator, for $N = {N - 1}$ that term is about ${f(N):.5f}$, which is not less than ${eps:g}$. For $N = {N}$ it is about ${f(N + 1):.5f}$, which is less than ${eps:g}$."
    cands = [(N - 1, str(N - 1), rf"With ${N - 1}$ terms the first omitted term is about ${f(N):.5f}$, which is not less than ${eps:g}$."),
             (N + 1, str(N + 1), rf"${N}$ terms already guarantee an error less than ${eps:g}$."),
             (N + 2, str(N + 2), rf"${N}$ terms already guarantee an error less than ${eps:g}$."),
             (M, str(M), r"This is the first index whose term is less than the tolerance. The count of terms to add is one less, because the first omitted term is the one for $n = N + 1$.")]
    return it("difficult", "10.10", D(stem), (str(N), why), pick(r, N, cands), calc=True)

@T("10.11")
def t1011_calc_error(r):
    kind = r.choice(["exp", "sin", "cos", "ln1"]); n_ = r.choice([2, 3, 4]); hv = r.choice([0.5, 0.8, 1.0, 1.2, 1.5, 2.0])
    if kind == "exp": f = math.exp; fx_ = "e^{x}"; cs = [1 / math.factorial(k) for k in range(9)]
    elif kind == "sin": f = math.sin; fx_ = r"\sin x"; cs = [0, 1, 0, -1 / 6, 0, 1 / 120, 0, -1 / 5040, 0]
    elif kind == "cos": f = math.cos; fx_ = r"\cos x"; cs = [1, 0, -1 / 2, 0, 1 / 24, 0, -1 / 720, 0, 1 / 40320]
    else:
        f = lambda t: math.log(1 + t); fx_ = r"\ln(1 + x)"; cs = [0] + [(-1) ** (k + 1) / k for k in range(1, 9)]; hv = min(hv, 0.8)
    P = lambda m_: sum(cs[k] * hv ** k for k in range(m_ + 1))
    err = lambda m_: abs(f(hv) - P(m_))
    key = err(n_)
    if key < 0.0015 or err(n_ - 1) - key < 0.0015 or key - err(n_ + 1) < 0.0015: raise Skip("close")
    stem = rf"Let $P_{{{n_}}}$ be the Maclaurin polynomial of degree ${n_}$ for $f(x) = {fx_}$. What is the actual error $\left|f({hv:g}) - P_{{{n_}}}({hv:g})\right|$? Give the value to three decimal places."
    why = rf"On a calculator, $f({hv:g}) \approx {f(hv):.5f}$ and $P_{{{n_}}}({hv:g}) \approx {P(n_):.5f}$, so the error is about ${dec(key)}$."
    cands = [(dec(err(n_ - 1)), dec(err(n_ - 1)), rf"This is the error of the polynomial of degree ${n_ - 1}$."), (dec(err(n_ + 1)), dec(err(n_ + 1)), rf"This is the error of the polynomial of degree ${n_ + 1}$."),
             (dec(P(n_)), dec(P(n_)), r"This is the value of the polynomial, not the error."), (dec(abs(cs[n_ + 1] * hv ** (n_ + 1))), dec(abs(cs[n_ + 1] * hv ** (n_ + 1))), r"This is the size of the next term of the series, which is only an estimate of the error.")]
    return it("moderate", "10.11", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.12")
def t1012_calc_gap(r):
    kind = r.choice(["sin", "cos"]); n_ = r.choice([2, 3, 4, 5]); hv = r.choice([0.8, 1.0, 1.2, 1.5, 2.0])
    f = math.sin if kind == "sin" else math.cos; fx_ = r"\sin x" if kind == "sin" else r"\cos x"
    cs = [0, 1, 0, -1 / 6, 0, 1 / 120, 0, -1 / 5040, 0, 1 / 362880] if kind == "sin" else [1, 0, -1 / 2, 0, 1 / 24, 0, -1 / 720, 0, 1 / 40320, 0]
    P = sum(cs[k] * hv ** k for k in range(n_ + 1))
    actual = abs(f(hv) - P); bound = hv ** (n_ + 1) / math.factorial(n_ + 1)
    if bound - actual < 0.002 or actual < 0.002: raise Skip("close")
    key = bound - actual
    stem = rf"The Maclaurin polynomial $P_{{{n_}}}$ of degree ${n_}$ for $f(x) = {fx_}$ is used to approximate $f({hv:g})$. By how much does the Lagrange error bound, using $\left|f^{{({n_ + 1})}}(t)\right| \le 1$, exceed the actual error $\left|f({hv:g}) - P_{{{n_}}}({hv:g})\right|$? Give the value to three decimal places."
    why = rf"The bound is $\dfrac{{({hv:g})^{{{n_ + 1}}}}}{{{n_ + 1}!}} \approx {bound:.5f}$. The actual error is $\left|{f(hv):.5f} - {P:.5f}\right| \approx {actual:.5f}$. The difference is about ${dec(key)}$."
    cands = [(dec(bound), dec(bound), r"This is the Lagrange error bound itself, not its excess over the actual error."), (dec(actual), dec(actual), r"This is the actual error, not the difference from the bound."),
             (dec(bound + actual), dec(bound + actual), r"This adds the two numbers. The question asks by how much the bound exceeds the error."), (dec(abs(bound - hv ** n_ / math.factorial(n_) + actual)), dec(abs(bound - hv ** n_ / math.factorial(n_) + actual)), r"This mixes in the bound for the polynomial of degree one lower.")]
    return it("difficult", "10.12", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.13")
def t1013_calc(r):
    c = r.choice([2, 3, 4, 5]); h = r.choice([1, 2, 3, -1]); p = r.choice([1, 2]); N = r.choice([5, 6, 8])
    xv = h + r.choice([Rational(1, 2), 1, Rational(-1, 2), Rational(3, 2)]) * (c / 2 if False else 1)
    t = float(xv - h)
    if abs(t) >= c: raise Skip("outside")
    S = lambda M: sum(t ** k / (k ** p * c ** k) for k in range(1, M + 1))
    key = S(N)
    stem = rf"What is the sum of the first ${N}$ terms of the power series ${SD(term1013(p, False, c, h), 1)}$ evaluated at $x = {L(xv)}$? Give the value to three decimal places."
    why = rf"At $x = {L(xv)}$, $x {pm(-h)} = {L(xv - h)}$. Add the terms $\dfrac{{({L(xv - h)})^{{n}}}}{{{'n^{' + str(p) + '}' if p > 1 else 'n'}\,{c}^{{n}}}}$ for $n = 1$ through ${N}$: $S_{{{N}}} \approx {dec(key)}$."
    cands = [(dec(S(N - 1)), dec(S(N - 1)), rf"This is $S_{{{N - 1}}}$, one term short."), (dec(S(N + 1)), dec(S(N + 1)), rf"This is $S_{{{N + 1}}}$, one term too many."),
             (dec(sum(float(xv) ** k / (k ** p * c ** k) for k in range(1, N + 1))), "", rf"This uses $x = {L(xv)}$ instead of $x {pm(-h)}$ in each power."),
             (dec(sum(t ** k / (k ** p) for k in range(1, N + 1))), "", rf"This leaves out the factor ${c}^{{n}}$ in the denominator.")]
    cands = [(a_, a_, w) for a_, _, w in cands]
    return it("moderate", "10.13", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.14")
def t1014_calc(r):
    sp = rand_spec(r, ["exp", "sin", "cos", "ln1", "atan", "geoalt"])
    if sp["c"] > 1 or sp["s"] > 0: sp = mkspec(sp["base"], sp["k"], sp["m"], 1, 0)
    T_ = r.choice([3, 4]); hv = r.choice([0.3, 0.5, 0.8, 1.0, 1.2])
    if sp["base"] in ("ln1", "atan", "geoalt") and abs(sp["k"] * hv ** sp["m"]) >= 1: raise Skip("outside")
    val = lambda s_, M: float(sum(spec_coef(s_, i) * sympify(hv) ** (s_["A"] * i + s_["B"]) for i in range(s_["start"], s_["start"] + M)))
    key = val(sp, T_)
    fexact = float(spec_fsym(sp).subs(x, hv))
    stem = rf"The Maclaurin series for $f(x) = {spec_f(sp)}$ is used with its first {['', '', '', 'three', 'four'][T_]} nonzero terms to approximate $f({hv:g})$. What is the approximation? Give the value to three decimal places."
    why = key_why(sp) + rf" Adding the first {['', '', '', 'three', 'four'][T_]} terms at $x = {hv:g}$ gives about ${dec(key)}$."
    cands = [(dec(val(sp, T_ - 1)), dec(val(sp, T_ - 1)), rf"This uses only ${T_ - 1}$ terms."), (dec(val(sp, T_ + 1)), dec(val(sp, T_ + 1)), rf"This uses ${T_ + 1}$ terms."),
             (dec(fexact), dec(fexact), r"This is the exact value of the function, not the value of the first terms of the series.")]
    for lab, v, w in spec_variants(sp):
        if v["A"] == sp["A"] and v["B"] == sp["B"]:
            cands.append((dec(val(v, T_)), dec(val(v, T_)), w))
    return it("moderate", "10.14", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)

@T("10.15")
def t1015_calc_value(r):
    c = r.choice([1, 2, 3, 4, 5]); d = r.choice([3, 4, 5, 6, 8]); e = r.choice([1, 2, 3]); hv = r.choice([0.2, 0.3, 0.5, 0.4, -0.3]); T_ = r.choice([3, 4, 5])
    if abs(e * hv / d) >= 0.9: raise Skip("slow")
    first = c / d; rho = e / d
    S = lambda M: sum(first * (rho * hv) ** i for i in range(M))
    exact = c / (d - e * hv)
    key = S(T_)
    if abs(key - exact) < 0.0015 or abs(S(T_ + 1) - key) < 0.0015: raise Skip("close")
    stem = rf"The Maclaurin series for $f(x) = \dfrac{{{c}}}{{{d} - {e if e > 1 else ''}x}}$ is used with its first ${T_}$ nonzero terms to approximate $f({hv:g})$. What is the approximation? Give the value to three decimal places."
    why = rf"The series is $\dfrac{{{c}}}{{{d}}}\sum_{{n=0}}^{{\infty}} \left(\dfrac{{{e}x}}{{{d}}}\right)^{{n}}$. The first ${T_}$ terms at $x = {hv:g}$ add to about ${dec(key)}$."
    cands = [(dec(S(T_ - 1)), dec(S(T_ - 1)), rf"This uses only ${T_ - 1}$ terms."), (dec(S(T_ + 1)), dec(S(T_ + 1)), rf"This uses ${T_ + 1}$ terms."), (dec(exact), dec(exact), r"This is the exact value of $f$, not the value of the first terms."),
             (dec(sum(c * (rho * hv) ** i for i in range(T_))), dec(sum(c * (rho * hv) ** i for i in range(T_))), rf"This uses ${c}$ as the first term. After factoring ${d}$ from the denominator, the first term is $\dfrac{{{c}}}{{{d}}}$.")]
    return it("moderate", "10.15", D(stem), (dec(key), why), pick(r, dec(key), cands), calc=True)
