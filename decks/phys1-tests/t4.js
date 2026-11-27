// AP Physics 1 Unit 4 Test: Linear Momentum (4.1 to 4.4). 18 multiple choice (4.1: 2, 4.2: 5, 4.3: 6, 4.4: 5), then one QQT free-response question.
import { graph, bars } from "../../plot.js";
import { scene, carts } from "../../diagrams.js";
const R = String.raw;
const pics = (word, svgs) => svgs.map((s, i) => ({ title: `${word} ${"ABCD"[i]}`, blocks: [{ svg: s }] }));
const one = (blocks, title = "") => [{ title, blocks }];

const barsPQR = () => bars({ labels: ["Cart P", "Cart Q", "Cart R"], values: [6, -12, 3], y: [-16, 8], step: 4, yname: "Momentum (kg·m/s)", width: 380, height: 260,
  alt: "Bar chart of momentum in kilogram meters per second. Cart P is 6, cart Q is negative 12, and cart R is 3." });
const fKick = () => graph({ x: [0, 60], y: [0, 90], step: { x: 10, y: 10 }, labelEvery: 1, xname: "t (ms)", yname: "F (N)", segments: [[0, 0, 25, 72], [25, 72, 50, 0]],
  alt: "Graph of the force on the ball in newtons versus time in milliseconds. The force rises in a straight line from 0 at 0 milliseconds to 72 at 25 milliseconds, then falls in a straight line to 0 at 50 milliseconds." });
const fPicks = [
  { segs: [[0, 0, 0, 4], [0, 4, 3, 4], [3, 4, 3, 0]], alt: "Force versus time for object A. The force is a constant 4 newtons from 0 to 3 seconds, then 0." },
  { segs: [[0, 0, 2, 8], [2, 8, 4, 0]], alt: "Force versus time for object B. The force rises in a straight line from 0 to 8 newtons at 2 seconds, then falls in a straight line to 0 at 4 seconds." },
  { segs: [[0, 0, 1.5, 6], [1.5, 6, 3, 0]], alt: "Force versus time for object C. The force rises in a straight line from 0 to 6 newtons at 1.5 seconds, then falls in a straight line to 0 at 3 seconds." },
].map((o) => graph({ x: [0, 5], y: [0, 9], step: { x: 1, y: 2 }, xname: "t (s)", yname: "F (N)", segments: o.segs, alt: o.alt }));
const puckCircle = () => scene({ width: 300, height: 230, alt: "Top view of a puck moving in a horizontal circle. At point P on the right side of the circle, the puck's velocity arrow points up the page. At point Q on the left side, directly opposite, the velocity arrow points down the page.", items: [
  { circle: { x: 150, y: 115, r: 78, fill: "dash" } }, { dot: { x: 150, y: 115, r: 2.5 } },
  { circle: { x: 228, y: 115, r: 9, fill: "acc" } }, { arrow: { from: [228, 115], to: [228, 180], kind: "velocity", label: "v", dx: 14 } }, { label: { x: 250, y: 100, text: "P" } },
  { circle: { x: 72, y: 115, r: 9, fill: "acc" } }, { arrow: { from: [72, 115], to: [72, 50], kind: "velocity", label: "v", dx: -14 } }, { label: { x: 50, y: 130, text: "Q" } }] });
const pCartA = () => graph({ x: [0, 4], y: [0, 12], step: { x: 1, y: 2 }, xname: "t (s)", yname: "p (kg·m/s)", segments: [[0, 9, 2, 9], [2, 3, 4, 3]], vlines: [{ x: 2, dash: true }],
  alt: "Graph of the momentum of cart A in kilogram meters per second versus time in seconds. The momentum is 9 until 2 seconds, then 3 after the collision. A dashed vertical line marks the collision at 2 seconds." });
const springPull = () => {
  const items = [{ ground: { from: [10, 40], to: [430, 40] } }];
  for (const x of [150, 320]) items.push({ circle: { x: x - 20, y: 47, r: 7 } }, { circle: { x: x + 20, y: 47, r: 7 } });
  items.push({ rect: { x: 150, y: 68, w: 76, h: 28, label: "X", mass: "2.0 kg" } }, { rect: { x: 320, y: 68, w: 76, h: 28, label: "Y", mass: "3.0 kg" } },
    { spring: { from: [188, 68], to: [282, 68], coils: 8, amp: 7 } }, { arrow: { from: [112, 68], to: [50, 68], kind: "force", label: "10 N", dy: 16 } });
  return scene({ width: 440, height: 130, alt: "Cart X of mass 2.0 kilograms and cart Y of mass 3.0 kilograms sit on a level track, joined by a light spring between them. A force arrow of 10 newtons points to the left, away from cart Y, and acts on cart X.", items });
};
const rampDiagram = () => scene({ width: 440, height: 200, alt: "A smooth ramp slopes down to the right from a height of 0.80 meters to a level floor. Block 1 sits at the top of the ramp. Block 2 rests on the floor to the right of the base of the ramp.", items: [
  { poly: { points: [[110, 40], [110, 160], [270, 40]] } }, { ground: { from: [20, 40], to: [420, 40] } },
  { rect: { x: 129, y: 148, w: 34, h: 24, rot: -36.9, label: "1" } }, { rect: { x: 360, y: 54, w: 34, h: 28, label: "2" } },
  { line: { from: [86, 40], to: [86, 160], dash: true } }, { label: { x: 80, y: 100, text: "0.80 m", anchor: "end" } }] });
const skaters = () => scene({ width: 440, height: 150, alt: "Skater A of mass M stands on ice holding a ball of mass m. Skater B of mass M stands to the right of skater A. Both skaters are at rest.", items: [
  { ground: { from: [10, 30], to: [430, 30] } }, { rect: { x: 100, y: 70, w: 34, h: 80, label: "A", mass: "M" } }, { circle: { x: 138, y: 78, r: 8, label: "" } }, { label: { x: 138, y: 100, text: "m" } },
  { rect: { x: 330, y: 70, w: 34, h: 80, label: "B", mass: "M" } }, { label: { x: 220, y: 120, text: "Both skaters at rest" } }] });

const cartsXY = () => carts({ carts: [{ label: "X", mass: "m", v: 3, vlabel: "3v" }, { label: "Y", mass: "2m", v: 1, vlabel: "v" }],
  alt: "Cart X of mass m moves to the right with a long velocity arrow labeled 3v. Cart Y of mass 2m moves to the right with a short velocity arrow labeled v." });
const snowSled = () => scene({ width: 420, height: 150, alt: "A snowball of mass 0.50 kilograms moves east with a velocity arrow labeled 6.0 meters per second toward a sled of mass 2.5 kilograms at rest on ice.", items: [
  { ground: { from: [10, 40], to: [410, 40] } }, { circle: { x: 70, y: 58, r: 9 } }, { label: { x: 70, y: 82, text: "0.50 kg" } }, { arrow: { from: [84, 58], to: [160, 58], kind: "velocity", label: "6.0 m/s" } },
  { rect: { x: 300, y: 58, w: 90, h: 36, label: "sled", mass: "2.5 kg" } }] });
const ballWall = () => scene({ width: 420, height: 190, alt: "Two panels of a 0.50 kilogram ball and a wall attached to Earth. Before: the ball moves east toward the wall with a velocity arrow labeled 6.0 meters per second. After: the ball moves west, away from the wall, with a velocity arrow labeled 6.0 meters per second.", items: [
  { label: { x: 14, y: 168, text: "Before", anchor: "start" } }, { ground: { from: [300, 100], to: [300, 175] } }, { circle: { x: 120, y: 140, r: 11 } }, { arrow: { from: [136, 140], to: [220, 140], kind: "velocity", label: "6.0 m/s" } },
  { label: { x: 14, y: 78, text: "After", anchor: "start" } }, { ground: { from: [300, 10], to: [300, 85] } }, { circle: { x: 240, y: 50, r: 11 } }, { arrow: { from: [224, 50], to: [140, 50], kind: "velocity", label: "6.0 m/s" } }] });
const cradle = () => {
  const items = [{ ground: { from: [280, 170], to: [90, 170] } }], xs = [130, 158, 186, 214, 242], L = 110, a = (40 * Math.PI) / 180, bx = xs[0] - L * Math.sin(a), by = 170 - L * Math.cos(a);
  items.push({ line: { from: [xs[0], 170], to: [bx, by] } });
  xs.slice(1).forEach((x) => items.push({ line: { from: [x, 170], to: [x, 60] } }));
  items.push({ circle: { x: bx, y: by, r: 14 } });
  xs.slice(1).forEach((x) => items.push({ circle: { x, y: 60, r: 14 } }));
  items.push({ label: { x: 296, y: 100, text: "four balls at rest", anchor: "start" } });
  return scene({ width: 440, height: 190, alt: "Five identical steel balls hang side by side from strings of equal length attached to a support. The ball on the left end is pulled aside and up to the left, and the other four balls hang at rest touching one another.", items });
};
const cartsAB = () => carts({ title: "Before", carts: [{ label: "A", mass: "2.0 kg", v: 4, vlabel: "4.0 m/s", x: 80 }, { label: "B", mass: "4.0 kg", v: -1, vlabel: "1.0 m/s", x: 360 }],
  alt: "Cart A of mass 2.0 kilograms moves to the right with a velocity arrow labeled 4.0 meters per second. Cart B of mass 4.0 kilograms is to its right and moves to the left with a shorter velocity arrow labeled 1.0 meter per second." });

export const sets = {
  "t4-s02": { name: "Momenta of three carts", label: "Chart", intro: R`Three carts, P, Q, and R, move on a straight, level track. The bar chart shows the momentum of each cart, with the positive direction to the right.`, sources: one([{ svg: barsPQR() }]) },
  "t4-s03": { name: "A ball being kicked", label: "Graph", intro: R`A $0.15$ kg ball is at rest on a level field. A foot kicks it. The graph shows the horizontal force of the foot on the ball as a function of time. Ignore all other horizontal forces.`, sources: one([{ svg: fKick() }]) },
  "t4-s20": { name: "Two carts", label: "Diagram", intro: R`Cart X and cart Y move on a straight track, as shown. The mass of cart Y is twice the mass of cart X, and cart X moves three times as fast as cart Y.`, sources: [{ title: "", blocks: [{ svg: cartsXY() }] }] },
  "t4-s21": { name: "A snowball and a sled", label: "Diagram", intro: R`A $0.50$ kg snowball moving east at $6.0$ m/s hits a $2.5$ kg sled at rest on frictionless ice. The snowball sticks to the sled.`, sources: [{ title: "", blocks: [{ svg: snowSled() }] }] },
  "t4-s22": { name: "A ball and a wall", label: "Diagram", intro: R`A $0.50$ kg ball moving east at $6.0$ m/s hits a vertical wall that is attached to Earth. The ball bounces straight back, moving west at $6.0$ m/s. Treat the ball, the wall, and Earth as an isolated system.`, sources: [{ title: "", blocks: [{ svg: ballWall() }] }] },
  "t4-s23": { name: "Hanging steel balls", label: "Diagram", intro: R`Five identical steel balls hang side by side so that they touch. One ball is pulled aside and released, and it strikes the other four. The collisions are very nearly elastic.`, sources: [{ title: "", blocks: [{ svg: cradle() }] }] },
  "t4-s24": { name: "Two carts collide", label: "Diagram", intro: R`A $2.0$ kg cart moving to the right at $4.0$ m/s collides head-on with a $4.0$ kg cart moving to the left at $1.0$ m/s on a low-friction track. The collision is elastic. Take the positive direction to be to the right.`, sources: [{ title: "", blocks: [{ svg: cartsAB() }] }] },
  "t4-s07": { name: "A puck on a string", label: "Diagram", intro: R`A $0.50$ kg puck is attached to a string and moves in a horizontal circle at a constant speed of $4.0$ m/s on a frictionless table. The diagram shows the circle from above. Point Q is diametrically opposite point P.`, sources: one([{ svg: puckCircle() }]) },
  "t4-s08": { name: "Three forces on three objects", label: "Graphs", intro: R`Three objects start from rest on a frictionless surface. Object A has a mass of $2.0$ kg, object B has a mass of $4.0$ kg, and object C has a mass of $1.5$ kg. A horizontal force acts on each object. The graphs show the force on each object as a function of time.`, sources: pics("Object", fPicks) },
  "t4-s12": { name: "Momentum of cart A", label: "Graph", intro: R`Cart A moves on a low-friction track and collides with cart B, which is at rest. The graph shows the momentum of cart A as a function of time, with the positive direction to the right. After the collision, cart B moves to the right at $2.0$ m/s.`, sources: one([{ svg: pCartA() }]) },
  "t4-s15": { name: "Two carts joined by a spring", label: "Diagram", intro: R`Two carts are joined by a light spring on a level, frictionless track, as shown. A constant horizontal force of $10$ N is applied to cart X, as shown, for a time during which both carts move.`, sources: one([{ svg: springPull() }]) },
  "t4-s18": { name: "A block slides down a ramp", label: "Diagram", intro: R`Block 1 has a mass of $0.50$ kg. It is released from rest at the top of a smooth ramp, $0.80$ m above a level, frictionless floor. At the bottom, block 1 collides with block 2, which has a mass of $0.50$ kg and is at rest on the floor. The blocks stick together.`, sources: one([{ svg: rampDiagram() }]) },
  "t4-fs": { name: "Skaters and a ball", label: "Free response", frq: "QQT",
    intro: R`Skater A has a mass $M$ and stands at rest on a level sheet of frictionless ice. Skater A holds a ball of mass $m$, where $m$ is much less than $M$. Skater B, also of mass $M$, stands at rest on the ice to the right of skater A, as shown. Skater A throws the ball horizontally to the right so that it moves with speed $v$ relative to the ice. Skater B catches the ball and holds it. Express all algebraic answers in terms of $m$, $M$, and $v$.`, sources: one([{ svg: skaters() }]) },
};

const items = [
  { id: "t4-m01", type: "mcq", skill: "u4", topic: "4.1", difficulty: "easy", set: "t4-s20",
    question: R`How does the magnitude of the momentum of cart X compare with that of cart Y?`,
    choices: [R`It is $1.5$ times as great.`, R`It is $3.0$ times as great.`, R`It is $4.5$ times as great.`, R`It is $0.50$ times as great.`],
    why: [R`Momentum is $p = mv$. With $m_X = \dfrac{m_Y}{2}$ and $v_X = 3v_Y$, $p_X = \left(\dfrac{m_Y}{2}\right)(3v_Y) = 1.5\,m_Y v_Y$.`,
      R`This accounts for the tripled speed but not the halved mass.`,
      R`This multiplies by the square of the speed factor, $\dfrac{3^2}{2}$, as for kinetic energy. Momentum depends on the speed itself.`,
      R`This applies the change in mass but not the change in speed. The speed triples, which more than offsets the halved mass.`], answer: 0 },
  { id: "t4-m02", type: "mcq", skill: "u4", topic: "4.1", difficulty: "moderate", set: "t4-s02",
    stem: R`A fourth cart, S, with a mass of $3.0$ kg, is added to the track.`,
    question: R`What velocity of cart S makes the total momentum of all four carts zero?`,
    choices: [R`$+1.0$ m/s`, R`$-1.0$ m/s`, R`$+3.0$ m/s`, R`$+7.0$ m/s`],
    why: [R`The total momentum of P, Q, and R is $6 - 12 + 3 = -3$ kg·m/s. Cart S needs $+3.0$ kg·m/s, so $v = \dfrac{3.0}{3.0} = +1.0$ m/s.`,
      R`This gives S a momentum of $-3.0$ kg·m/s, which would make the total $-6.0$ kg·m/s. S must cancel the negative total, so it moves to the right.`,
      R`This is the momentum S needs, not its velocity. The momentum is divided by the $3.0$ kg mass.`,
      R`This adds the sizes of the three momenta, $6 + 12 + 3 = 21$, and divides by $3.0$. The momenta add as vectors, and the sign of Q's momentum is negative.`], answer: 0 },
  { id: "t4-m03", type: "mcq", skill: "u4", topic: "4.2", difficulty: "easy", set: "t4-s03",
    question: R`What is the speed of the ball just after the foot leaves it?`,
    choices: [R`$12$ m/s`, R`$3.6$ m/s`, R`$1.8$ m/s`, R`$480$ m/s`],
    why: [R`The impulse is the area under the graph, $\tfrac{1}{2}(0.050)(72) = 1.8$ N·s. Then $v = \dfrac{J}{m} = \dfrac{1.8}{0.15} = 12$ m/s.`,
      R`This leaves out the factor of $\tfrac{1}{2}$ in the area of the triangle, $(0.050)(72) = 3.6$ N·s, and reports the impulse as the speed.`,
      R`This is the impulse, $1.8$ N·s, reported as a speed. The impulse is divided by the mass.`,
      R`This is the peak force divided by the mass, $\dfrac{72}{0.15}$, an acceleration. The force changes during the kick, and the speed comes from the area.`], answer: 0 },
  { id: "t4-m04", type: "mcq", skill: "u4", topic: "4.2", difficulty: "easy",
    stem: R`A $50$ kg skater at rest on level ice pushes against a rail. The rail exerts an average horizontal force of $150$ N on the skater for $0.40$ s. Ignore friction.`,
    question: R`What is the skater's speed just after leaving the rail?`,
    choices: [R`$1.2$ m/s`, R`$60$ m/s`, R`$3.0$ m/s`, R`$7.5$ m/s`],
    why: [R`The impulse is $F\Delta t = (150)(0.40) = 60$ N·s. Then $v = \dfrac{J}{m} = \dfrac{60}{50} = 1.2$ m/s.`,
      R`This is the impulse, $60$ N·s, reported as the speed. The impulse is divided by the mass.`,
      R`This is the acceleration, $\dfrac{150}{50} = 3.0$ m/s², reported as the speed. The skater has that acceleration for $0.40$ s.`,
      R`This divides the force by the product of the mass and the time. The change in momentum is $F\Delta t$, which is divided by $m$ only.`], answer: 0 },
  { id: "t4-m05", type: "mcq", skill: "u4", topic: "4.4", difficulty: "easy", set: "t4-s23",
    question: "Which statement describes what is observed after the collision, and the reason?",
    choices: [R`One ball swings out at the speed of the ball that hit, because momentum and energy are both conserved.`, R`Two balls swing out at half the speed of the ball that hit, because momentum is conserved in the collision.`, R`All five balls swing out together at one fifth the speed, because the collision is perfectly inelastic.`, R`Two balls swing out at the speed of the ball that hit, because kinetic energy is conserved in the collision.`],
    why: [R`An elastic collision conserves both quantities. One ball of mass $m$ leaving at speed $v$ gives momentum $mv$ and kinetic energy $\tfrac{1}{2}mv^2$, the same as the incoming ball. No other outcome satisfies both conservation laws.`,
      R`Two balls at $\dfrac{v}{2}$ have the right momentum, $2m\dfrac{v}{2} = mv$, but only half of the kinetic energy, $\tfrac{1}{4}mv^2$. The collision is nearly elastic, so kinetic energy is conserved too.`,
      R`Five balls moving together would conserve momentum but would leave only one fifth of the kinetic energy. The balls bounce apart, so the collision is nearly elastic, not perfectly inelastic.`,
      R`Two balls at speed $v$ would have twice the original momentum and twice the original kinetic energy. Conserving kinetic energy alone is not enough, and this outcome violates both laws.`], answer: 0 },
  { id: "t4-m06", type: "mcq", skill: "u4", topic: "4.4", difficulty: "difficult", set: "t4-s24",
    question: R`What is the velocity of the $4.0$ kg cart just after the collision?`,
    choices: [R`$+2.3$ m/s`, R`$-2.7$ m/s`, R`$+0.67$ m/s`, R`$+3.0$ m/s`],
    why: [R`Momentum and kinetic energy are both conserved. With $v_{A}' = -2.67$ m/s and $v_{B}' = +2.33$ m/s, the momentum is $(2.0)(-2.67) + (4.0)(2.33) = +4.0$ kg·m/s, equal to the initial $(2.0)(4.0) + (4.0)(-1.0)$, and the kinetic energy is $18$ J before and after.`,
      R`This is the velocity of the $2.0$ kg cart after the collision, not the $4.0$ kg cart. The $4.0$ kg cart ends up moving to the right.`,
      R`This is the common velocity if the carts stuck together, $\dfrac{4.0}{6.0}$. The collision is elastic, so the carts separate and kinetic energy is not lost.`,
      R`This takes the initial velocity of the $4.0$ kg cart to be $+1.0$ m/s instead of $-1.0$ m/s. It moves to the left before the collision.`], answer: 0 },
  { id: "t4-m07", type: "mcq", skill: "u4", topic: "4.2", difficulty: "moderate", set: "t4-s07",
    question: R`What is the magnitude of the change in the puck's momentum as it moves from P to Q?`,
    choices: [R`$4.0$ kg·m/s`, R`$0.0$ kg·m/s`, R`$2.0$ kg·m/s`, R`$2.8$ kg·m/s`],
    why: [R`The momentum at P is $2.0$ kg·m/s up the page and at Q it is $2.0$ kg·m/s down the page. The change is $-2.0 - (+2.0) = -4.0$ kg·m/s, a magnitude of $4.0$ kg·m/s.`,
      R`This applies to the speed, which does not change. Momentum is a vector, and its direction reverses.`,
      R`This is the magnitude of the momentum at either point. The change in momentum is the difference between two opposite vectors.`,
      R`This is the change in momentum for a quarter of a revolution, $\sqrt{2}\,mv$. From P to Q is half a revolution.`], answer: 0 },
  { id: "t4-m08", type: "mcq", skill: "u4", topic: "4.2", difficulty: "difficult", set: "t4-s08",
    question: R`Which choice ranks the kinetic energies of the objects at $t = 5$ s from greatest to least?`,
    choices: [R`A > B > C`, R`B > A > C`, R`A = C > B`, R`C > A > B`],
    why: [R`The impulse is the area under each graph, and $K = \dfrac{J^2}{2m}$. A: $J = 12$ N·s, $K = \dfrac{144}{4.0} = 36$ J. B: $J = 16$ N·s, $K = \dfrac{256}{8.0} = 32$ J. C: $J = 9.0$ N·s, $K = \dfrac{81}{3.0} = 27$ J.`,
      R`This ranks by impulse, $16 > 12 > 9.0$ N·s. Kinetic energy also depends on the mass, and B has the greatest mass.`,
      R`This ranks by speed, $\dfrac{J}{m}$, which is $6.0$ m/s for both A and C and $4.0$ m/s for B. Kinetic energy depends on the mass as well as the speed.`,
      R`This ranks by the inverse of the mass, as if all the impulses were equal. The impulses differ, and the squared impulse matters.`], answer: 0 },
  { id: "t4-m09", type: "mcq", skill: "u4", topic: "4.2", difficulty: "difficult",
    stem: R`A $1200$ kg car moving at $20$ m/s hits a barrier and is brought to rest. The front of the car crumples $0.80$ m while the car slows at a constant rate.`,
    question: R`What is the magnitude of the average force of the barrier on the car?`,
    choices: [R`$3.0 \times 10^{5}$ N`, R`$6.0 \times 10^{5}$ N`, R`$3.0 \times 10^{4}$ N`, R`$1.5 \times 10^{5}$ N`],
    why: [R`For constant deceleration, the average speed is $10$ m/s, so the stopping time is $\Delta t = \dfrac{0.80}{10} = 0.080$ s. Then $F = \dfrac{m\Delta v}{\Delta t} = \dfrac{(1200)(20)}{0.080} = 3.0 \times 10^{5}$ N.`,
      R`This uses the initial speed, not the average speed, to find the time, $\Delta t = \dfrac{0.80}{20} = 0.040$ s. The speed decreases during the stop.`,
      R`This divides the change in momentum by the distance, $\dfrac{(1200)(20)}{0.80}$. The impulse-momentum theorem uses the time.`,
      R`This uses half of the change in momentum, $\dfrac{12000}{0.080}$. The car's momentum drops from $24000$ to $0$ kg·m/s.`], answer: 0 },
  { id: "t4-m10", type: "mcq", skill: "u4", topic: "4.3", difficulty: "easy", set: "t4-s21",
    question: R`What is the speed of the sled just after the collision?`,
    choices: [R`$1.0$ m/s`, R`$1.2$ m/s`, R`$3.0$ m/s`, R`$5.0$ m/s`],
    why: [R`Momentum is conserved: $(0.50)(6.0) = (0.50 + 2.5)v$, so $v = 1.0$ m/s.`,
      R`This leaves the snowball's mass out of the final mass, $\dfrac{3.0}{2.5}$. The snowball moves with the sled.`,
      R`This averages the initial speeds, $\dfrac{6.0 + 0}{2}$. The masses are very different.`,
      R`This inverts the mass ratio, $6.0 \times \dfrac{2.5}{3.0}$. The sled is much heavier than the snowball, so the speed after is small.`], answer: 0 },
  { id: "t4-m11", type: "mcq", skill: "u4", topic: "4.3", difficulty: "moderate",
    stem: R`A $3.0$ kg block moving to the right at $5.0$ m/s hits block B, which moves to the left at $2.0$ m/s, on a frictionless surface. The blocks stick together and move to the right at $1.0$ m/s.`,
    question: R`What is the mass of block B?`,
    choices: [R`$4.0$ kg`, R`$6.0$ kg`, R`$5.0$ kg`, R`$12$ kg`],
    why: [R`Momentum is conserved: $(3.0)(5.0) + m_B(-2.0) = (3.0 + m_B)(1.0)$. Then $15 - 2.0m_B = 3.0 + m_B$, so $m_B = 4.0$ kg.`,
      R`This uses only the $3.0$ kg block as the mass after the collision, $15 - 2.0m_B = 3.0$. Both blocks move together after the collision.`,
      R`This uses only block B as the mass after the collision, $15 - 2.0m_B = m_B$. The $3.0$ kg block moves with it.`,
      R`This stops before dividing by $3.0$, $15 - 3.0 = 12$. The equation $12 = 3.0m_B$ must still be solved.`], answer: 0 },
  { id: "t4-m12", type: "mcq", skill: "u4", topic: "4.3", difficulty: "moderate", set: "t4-s12",
    question: R`What is the mass of cart B?`,
    choices: [R`$3.0$ kg`, R`$4.5$ kg`, R`$1.5$ kg`, R`$6.0$ kg`],
    why: [R`Cart A's momentum drops from $9$ to $3$ kg·m/s, so it loses $6$ kg·m/s. Cart B gains $6$ kg·m/s, so $m_B = \dfrac{6}{2.0} = 3.0$ kg.`,
      R`This divides cart A's initial momentum, $9$ kg·m/s, by the speed of cart B. Cart B gains only the momentum that cart A loses.`,
      R`This divides cart A's final momentum, $3$ kg·m/s, by the speed of cart B. Cart A still has momentum after the collision.`,
      R`This is the momentum cart B gains, $6$ kg·m/s, reported as a mass. The momentum must be divided by $2.0$ m/s.`], answer: 0 },
  { id: "t4-m13", type: "mcq", skill: "u4", topic: "4.3", difficulty: "moderate",
    stem: R`A block of mass $m$ moving at speed $v$ hits a stationary block of mass $m$ on a frictionless surface and sticks to it. The blocks move off at $\dfrac{v}{2}$. In a second trial, the same block moving at speed $v$ hits and sticks to a stationary block of mass $2m$.`,
    question: R`What is the speed of the blocks just after the collision in the second trial?`,
    choices: [R`$\dfrac{v}{3}$`, R`$\dfrac{v}{4}$`, R`$\dfrac{2v}{3}$`, R`$\dfrac{v}{2}$`],
    why: [R`Momentum is conserved: $mv = (m + 2m)v'$, so $v' = \dfrac{v}{3}$.`,
      R`This halves the first result again, as if doubling the mass of the stationary block halved the speed. The speed depends on the ratio $\dfrac{m}{m + M}$.`,
      R`This uses the ratio of the stationary mass to the total mass, $\dfrac{2m}{3m}$. The moving block carries the momentum, so its mass goes in the numerator.`,
      R`This is the result of the first trial. The stationary block is heavier in the second trial, so the speed is smaller.`], answer: 0 },
  { id: "t4-m14", type: "mcq", skill: "u4", topic: "4.3", difficulty: "moderate", set: "t4-s22",
    question: R`Which statement gives the change in the momentum of the wall and Earth together, and the reason?`,
    choices: [R`$6.0$ kg·m/s east, because the ball's change is $6.0$ kg·m/s west and momentum is conserved.`, R`$6.0$ kg·m/s west, because the wall must move in the same direction as the ball bounces off the wall.`, R`$3.0$ kg·m/s east, because the wall receives only the ball's initial momentum from the ball itself.`, R`$0.0$ kg·m/s, because Earth is so much more massive than the ball that it cannot be moved at all.`],
    why: [R`The ball's momentum changes from $+3.0$ to $-3.0$ kg·m/s, a change of $-6.0$ kg·m/s. The momentum of the isolated system is conserved, so the wall and Earth change by $+6.0$ kg·m/s, to the east.`,
      R`This has the right size but the direction of the ball's change. The wall pushes the ball west, so the ball pushes the wall east, and the wall and Earth change in the opposite direction from the ball.`,
      R`This is the ball's initial momentum, east. The ball reverses its direction, so its change in momentum is twice as large.`,
      R`Earth's very large mass gives it a tiny velocity change, but its change in momentum is still $6.0$ kg·m/s. Momentum, not velocity, is conserved.`], answer: 0 },
  { id: "t4-m15", type: "mcq", skill: "u4", topic: "4.3", difficulty: "difficult", set: "t4-s15",
    question: R`What is the magnitude of the acceleration of the center of mass of the two carts?`,
    choices: [R`$2.0$ m/s²`, R`$5.0$ m/s²`, R`$3.3$ m/s²`, R`$4.2$ m/s²`],
    why: [R`The spring force is internal to the system of two carts. The only external horizontal force is $10$ N, so $a_{cm} = \dfrac{F_{net}}{M_{total}} = \dfrac{10}{2.0 + 3.0} = 2.0$ m/s².`,
      R`This divides the force by the mass of cart X alone. The force acts on the whole system through the spring, and both carts accelerate.`,
      R`This divides the force by the mass of cart Y alone. The force acts on cart X directly, and the center of mass depends on both carts.`,
      R`This averages the two single-cart accelerations, $\dfrac{5.0 + 3.3}{2}$. The center of mass accelerates at the net external force divided by the total mass.`], answer: 0 },
  { id: "t4-m16", type: "mcq", skill: "u4", topic: "4.4", difficulty: "easy",
    question: R`Which describes a collision that is inelastic but not perfectly inelastic?`,
    choices: [R`The objects separate, and the total kinetic energy decreases.`, R`The objects stick together, and move with the same velocity after.`, R`The objects separate, and the total kinetic energy is the same after as before.`, R`The objects separate, and the total momentum is less after than before.`],
    why: [R`In an inelastic collision, the total kinetic energy decreases. If the objects separate instead of sticking, the collision is not perfectly inelastic.`,
      R`Objects that stick together have a perfectly inelastic collision, in which the loss of kinetic energy is the greatest possible.`,
      R`When the total kinetic energy is the same before and after, the collision is elastic.`,
      R`The total momentum of an isolated system is conserved in every collision, whether it is elastic or inelastic.`], answer: 0 },
  { id: "t4-m17", type: "mcq", skill: "u4", topic: "4.4", difficulty: "moderate",
    stem: R`A block of mass $M$ moves at speed $v$ on a frictionless surface and hits a block of mass $M$ that moves in the same direction at speed $\dfrac{v}{3}$. The blocks stick together.`,
    question: R`What fraction of the initial total kinetic energy is converted to other forms?`,
    choices: [R`$\dfrac{1}{5}$`, R`$\dfrac{1}{9}$`, R`$\dfrac{4}{5}$`, R`$\dfrac{4}{9}$`],
    why: [R`The total momentum is $Mv + \dfrac{Mv}{3} = \dfrac{4Mv}{3}$, so the final speed is $\dfrac{2v}{3}$. Then $K_i = \tfrac{1}{2}Mv^2\left(1 + \dfrac{1}{9}\right) = \dfrac{5}{9}Mv^2$ and $K_f = \tfrac{1}{2}(2M)\left(\dfrac{2v}{3}\right)^2 = \dfrac{4}{9}Mv^2$. The fraction lost is $\dfrac{1/9}{5/9} = \dfrac{1}{5}$.`,
      R`This divides the kinetic energy lost, $\dfrac{1}{9}Mv^2$, by $Mv^2$ instead of by the initial total kinetic energy.`,
      R`This is the fraction of the kinetic energy that remains, $\dfrac{4/9}{5/9}$. The question asks for the fraction converted.`,
      R`This is the final kinetic energy in units of $Mv^2$, not a fraction of the initial kinetic energy.`], answer: 0 },
  { id: "t4-m18", type: "mcq", skill: "u4", topic: "4.4", difficulty: "difficult", set: "t4-s18",
    question: R`What is the kinetic energy of the blocks just after they stick together?`,
    choices: [R`$2.0$ J`, R`$3.9$ J`, R`$0.98$ J`, R`$7.8$ J`],
    why: [R`Block 1 reaches the bottom with $v = \sqrt{2gh} = 3.96$ m/s. Momentum is conserved in the collision, so $(0.50)(3.96) = (1.0)v'$ and $v' = 1.98$ m/s. Then $K = \tfrac{1}{2}(1.0)(1.98)^2 = 1.96 \approx 2.0$ J.`,
      R`This is the kinetic energy of block 1 just before the collision, $mgh = 3.9$ J. Some kinetic energy is converted when the blocks stick together.`,
      R`This uses only block 1's mass with the final speed, $\tfrac{1}{2}(0.50)(1.98)^2$. Both blocks move after the collision.`,
      R`This uses the mass of both blocks in $mgh$, $(1.0)(9.8)(0.80)$. Only block 1 falls down the ramp.`], answer: 0 },
  { id: "t4-f1a", type: "frq", skill: "u4", topic: "4.3", set: "t4-fs", part: "(a)",
    prompt: R`Skater A throws the ball. In words, state the direction of skater A's velocity just after the throw, and justify your answer using conservation of momentum for the system of skater A and the ball.`,
    rows: [{ name: "Direction with justification", earns: R`States that skater A moves to the left, because the total momentum of skater A and the ball was zero before the throw and stays zero (no net external horizontal force), so skater A's momentum must be opposite the ball's.` }],
    solution: R`Skater A moves to the left. The system of skater A and the ball has no net external horizontal force, so its total momentum is conserved. The total was zero before the throw. The ball moves to the right and has positive momentum, so skater A must have negative momentum, which is to the left.` },
  { id: "t4-f1bi", type: "frq", skill: "u4", topic: "4.3", set: "t4-fs", part: "(b)(i)",
    prompt: R`Derive an expression for the speed $v_A$ of skater A just after the throw. Begin with a fundamental physics principle.`,
    rows: [{ name: "Conservation of momentum", earns: R`Applies conservation of momentum to skater A and the ball with an initial total of zero: $0 = mv - Mv_A$, or equivalent.` },
      { name: "Expression", earns: R`Obtains $v_A = \dfrac{mv}{M}$.` }],
    solution: R`The total momentum of skater A and the ball is conserved. With the right as positive, $0 = mv + M(-v_A)$. Solving gives $v_A = \dfrac{mv}{M}$.` },
  { id: "t4-f1bii", type: "frq", skill: "u4", topic: "4.3", set: "t4-fs", part: "(b)(ii)",
    prompt: R`Derive an expression for the speed $v_B$ of skater B just after catching the ball. Begin with a fundamental physics principle.`,
    rows: [{ name: "Conservation of momentum", earns: R`Applies conservation of momentum to skater B and the ball: $mv = (M + m)v_B$, or equivalent.` },
      { name: "Expression", earns: R`Obtains $v_B = \dfrac{mv}{M + m}$.` }],
    solution: R`The total momentum of skater B and the ball is conserved in the catch. Before, only the ball has momentum, $mv$. After, the ball and skater B move together, so $mv = (M + m)v_B$ and $v_B = \dfrac{mv}{M + m}$.` },
  { id: "t4-f1c", type: "frq", skill: "u4", topic: "4.3", set: "t4-fs", part: "(c)",
    prompt: R`Is the speed of skater A just after the throw greater than, less than, or equal to the speed of skater B just after the catch? Justify your answer qualitatively, without using equations, and then by comparing your expressions from parts (b)(i) and (b)(ii).`,
    rows: [{ name: "Claim", earns: R`States that the speed of skater A is greater than the speed of skater B.` },
      { name: "Qualitative justification", earns: R`States that the system of skater A and the ball and the system of skater B and the ball each end with momentum of magnitude $mv$ (the ball's momentum is the same), and that skater B moves together with the ball, so a larger total mass has a smaller speed for the same momentum.` },
      { name: "Comparison of expressions", earns: R`Compares $\dfrac{mv}{M}$ with $\dfrac{mv}{M + m}$ and states that the first is greater because its denominator is smaller.` }],
    solution: R`The speed of skater A is greater. Qualitatively, the momentum involved is the same in both cases, $mv$, because the ball's momentum is given to skater B in the catch and was taken from skater A in the throw. Skater B moves with the ball, so a larger mass moves with that momentum, and the speed is smaller. With the expressions, $v_A = \dfrac{mv}{M}$ and $v_B = \dfrac{mv}{M + m}$. The numerators are equal and the denominator of $v_A$ is smaller, so $v_A > v_B$.` },
];
export default { forms: [{ id: "t4", name: "Unit 4 Test", group: "Unit 4: Linear Momentum", items }] };
