// AP Physics 1 Unit 7 Test: Oscillations. 18 multiple choice, then one QQT free-response question (8 points).
import { graph } from "../../plot.js";
import { scene, pendulum, springMass } from "../../diagrams.js";
const R = String.raw;
const one = (blocks, title = "") => [{ title, blocks }];

// m01: a pendulum at the right end of its swing
const pend1 = pendulum({ angle: 25, length: 170, label: "m", alt: "A pendulum. A bob of mass m hangs from a light string attached to a fixed support at the top. The string is pulled to the right of the vertical dashed line through the support, making an angle theta of about 25 degrees with the vertical. The bob is at the right end of its swing." });
// m03: F = -30 (x - 0.10)
const fOff = graph({ width: 400, height: 250, x: [-0.2, 0.4], y: [-12, 12], step: { x: 0.1, y: 4 }, xname: "x (m)", yname: "F (N)", segments: [[-0.2, 9, 0.4, -9]],
  alt: "Net force versus position for an object. A straight line with negative slope runs from positive 9 newtons at x equal to negative 0.20 meters to negative 9 newtons at x equal to positive 0.40 meters. It crosses the axis at F equal to 0, at x equal to 0.10 meters, and has a force of positive 3 newtons at x equal to 0." });
// m07: two pendulums, lengths L and 4L
const th = (25 * Math.PI) / 180, s10 = Math.sin(0.17453), c10 = Math.cos(0.17453), top = 250;
const two = scene({ width: 360, height: 270, alt: "Two simple pendulums hang side by side from a ceiling. Pendulum 1 on the left has a short string of length L, and pendulum 2 on the right has a string four times as long, labeled 4L. Each bob is pulled to the right of its vertical dashed line by the same small angle.",
  items: [{ ground: { from: [330, top + 3], to: [40, top + 3] } },
    { line: { from: [110, top], to: [110, top - 205], dash: true } }, { line: { from: [250, top], to: [250, top - 205], dash: true } },
    { rope: { points: [[110, top], [110 + 50 * s10, top - 50 * c10]] } }, { circle: { x: 110 + 50 * s10, y: top - 50 * c10, r: 11, fill: "acc", label: "1" } },
    { rope: { points: [[250, top], [250 + 200 * s10, top - 200 * c10]] } }, { circle: { x: 250 + 200 * s10, y: top - 200 * c10, r: 11, fill: "acc", label: "2" } },
    { label: { x: 96, y: top - 28, text: "L", anchor: "end" } }, { label: { x: 236, y: top - 100, text: "4L", anchor: "end" } }] });
// m11: position of a block at five times
// m12: x = -0.20 sin(2 pi t / 3.0)
const fT = graph({ width: 400, height: 240, x: [0, 4], y: [-0.8, 0.8], step: { x: 0.5, y: 0.2 }, xname: "t (s)", yname: "F (N)", fns: [{ f: (t) => 0.6 * Math.cos(Math.PI * t) }],
  alt: "Net force on a block versus time. The curve is a cosine that starts at the maximum of 0.60 newtons at 0 seconds, crosses 0 at 0.5 seconds, reaches negative 0.60 newtons at 1.0 second, and returns to 0.60 newtons at 2.0 seconds. It repeats once more through 4.0 seconds." });
// m16: a pendulum bob 0.45 m above the lowest point
const ang = 30 * Math.PI / 180, ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux; // up-slope and normal
const P = (d, h) => [40 + d * ux + h * nx, 40 + d * uy + h * ny];
const inc = scene({ width: 420, height: 250, alt: "A block of mass m on a frictionless incline that makes an angle theta with the horizontal. A spring with spring constant k lies along the incline. Its lower end is attached to a fixed stop at the bottom of the incline and its upper end is attached to the block, which is above the spring on the slope.",
  items: [{ ground: { from: [30, 40], to: [360, 40 + 330 * Math.tan(ang)] } }, { ground: { from: [30, 40], to: [360, 40] } }, { line: { from: P(0, 0), to: P(0, 40) } },
    { spring: { from: P(0, 20), to: P(170, 20), label: "k" } }, { rect: { x: P(205, 20)[0], y: P(205, 20)[1], w: 70, h: 40, rot: 30, label: "m" } },
    { arc: { x: 40, y: 40, r: 75, from: 0, to: 30, label: "θ" } }] });

// m04: U = 100 x^2 and E = 1.0 J
const uxGraph = graph({ width: 400, height: 260, x: [-0.15, 0.15], y: [0, 1.5], step: { x: 0.05, y: 0.25 }, labelEvery: 1, xname: "x (m)", yname: "U (J)", fns: [{ f: (x) => 100 * x * x, from: -0.12, to: 0.12 }], hlines: [{ y: 1.0, dash: true }], labels: [[0.05, 1.1, "E = 1.0 J"]],
  alt: "Graph of the elastic potential energy of a block and spring in joules versus the position of the block in meters. A parabola opens upward with its lowest point at 0 at x equal to 0, passing through 0.25 joules at plus and minus 0.05 meters and through 1.0 joule at plus and minus 0.10 meters. A dashed horizontal line at 1.0 joule is labeled E equals 1.0 joules." });
// m12: v = 0.60 sin(pi t / 2)
const vtGraph = graph({ width: 400, height: 240, x: [0, 4], y: [-0.8, 0.8], step: { x: 0.5, y: 0.2 }, labelEvery: 2, xname: "t (s)", yname: "v (m/s)", fns: [{ f: (t) => 0.6 * Math.sin((Math.PI * t) / 2) }],
  alt: "Velocity versus time for a block. The curve starts at 0 at 0 seconds, rises to a maximum of 0.60 meters per second at 1.0 second, crosses 0 at 2.0 seconds, falls to a minimum of negative 0.60 meters per second at 3.0 seconds, and returns to 0 at 4.0 seconds." });
// m16: a block held 0.080 m from equilibrium on a spring
const heldBlock = springMass({ orientation: "horizontal", stretch: 50, mass: "0.50 kg", k: "200 N/m", eq: "x = 0", x: "0.080 m", alt: "A block of mass 0.50 kilograms on a frictionless horizontal surface is attached to a wall by a spring with spring constant 200 newtons per meter. A dashed line marks the equilibrium position, x equal to 0. The block is held 0.080 meters to the right of that line." });
export const sets = {
  "t7-s11": { name: "Velocity of a block", label: "Graph", intro: R`A block oscillates on a horizontal spring on a frictionless surface. The graph shows the velocity $v$ of the block as a function of time $t$. Positive velocity is to the right, and $x = 0$ is the equilibrium position.`, sources: one([{ svg: vtGraph }]) },
  "t7-s10": { name: "Potential energy of a block and spring", label: "Graph", intro: R`A block oscillates on a horizontal spring on a frictionless surface. The graph shows the elastic potential energy $U$ of the block-spring system as a function of the position $x$ of the block, where $x = 0$ is the equilibrium position. The dashed line shows the total mechanical energy $E$ of the system.`, sources: one([{ svg: uxGraph }]) },
  "t7-s1": { name: "A pendulum", label: "Diagram", intro: R`A pendulum bob of mass $m$ swings back and forth on a light string. The diagram shows the bob at the right end of its swing, where it is momentarily at rest. Air resistance is negligible.`, sources: one([{ svg: pend1 }]) },
  "t7-s2": { name: "Force on an object", label: "Graph", intro: R`The graph shows the net force $F$ on an object that moves along the $x$-axis as a function of its position $x$.`, sources: one([{ svg: fOff }]) },
  "t7-s3": { name: "Two pendulums", label: "Diagram", intro: R`Two simple pendulums hang side by side, as shown. Pendulum 1 has length $L$, and pendulum 2 has length $4L$. Both bobs are pulled to the right by the same small angle and released from rest at the same instant.`, sources: one([{ svg: two }]) },
  "t7-s4": { name: "Position of a block at five times", label: "Data table", intro: R`A block oscillates on a horizontal spring on a frictionless surface. A student records its position $x$ at several times, where $x = 0$ is the equilibrium position and positive $x$ is to the right. The block continues to oscillate with the same motion after the last time shown.`,
    sources: one([{ table: { head: ["$t$ (s)", "$0$", "$0.3$", "$0.6$", "$0.9$", "$1.2$"], rows: [["$x$ (cm)", "$+5.0$", "$0$", "$-5.0$", "$0$", "$+5.0$"]] } }]) },
  "t7-s6": { name: "Net force on a block", label: "Graph", intro: R`A $0.50$ kg block oscillates on a horizontal spring on a frictionless surface. The graph shows the net force on the block as a function of time.`, sources: one([{ svg: fT }]) },
  "t7-s7": { name: "Speeds at two positions", label: "Data table", intro: R`A $0.50$ kg block oscillates on a horizontal spring on a frictionless surface. A student measures the block's speed at two positions, where $x = 0$ is the equilibrium position.`,
    sources: one([{ table: { head: ["$x$ (m)", "$0$", "$0.050$"], rows: [["Speed $v$ (m/s)", "$1.00$", "$0.80$"]] } }]) },
  "t7-s8": { name: "A block held away from equilibrium", label: "Diagram", intro: R`A block is held at rest at the position shown and then released. The surface is frictionless.`, sources: one([{ svg: heldBlock }]) },
  "t7-s9": { name: "A block on a spring on an incline", label: "Free response", frq: "QQT",
    intro: R`A block of mass $m$ rests on a frictionless incline that makes an angle $\theta$ with the horizontal. The block is attached to a spring of spring constant $k$ that lies along the incline, with its lower end fixed to a stop at the bottom of the incline, as shown. When the block is at rest, the spring is compressed by a distance $d_0$ from its relaxed length. Express all algebraic answers in terms of $m$, $k$, $\theta$, $g$, and the distances given.`,
    sources: one([{ svg: inc }]) },
};

const mc = (id, topic, difficulty, o) => ({ id: `t7-${id}`, type: "mcq", skill: "u7", topic, difficulty, ...o, answer: 0 });
const items = [
  // ---- 7.1 ----
  mc("m01", "7.1", "moderate", { set: "t7-s1", question: R`Which statement describes the net force on the bob at the instant shown?`,
    choices: ["It is perpendicular to the string and directed toward the lowest point", "It is along the string and directed toward the point of support", "It is directed vertically downward and has magnitude $mg$", "It is zero, because the bob is momentarily at rest at this point"],
    why: [R`The bob is at rest, so it has no centripetal acceleration, and the tension along the string balances the component of the weight along the string. The component of the weight perpendicular to the string is left over. It is the net force, and it points toward the lowest point.`,
      R`The bob is at rest, so it has no centripetal acceleration and the net force has no component along the string. The tension equals the component of the weight along the string.`,
      R`The weight is $mg$ downward, but the tension also acts on the bob, so the net force is not simply $mg$ downward.`,
      R`The bob is at rest for only an instant. The net force is not zero, and it accelerates the bob back toward the lowest point.`] }),
  mc("m02", "7.1", "easy", { stem: R`A student studies an object that moves along the $x$-axis and has an equilibrium position at $x = 0$. The net force $F$ on the object, in newtons, is given for each choice below as a function of the object's position $x$, in meters.`, question: "Which net force makes the object undergo simple harmonic motion?",
    choices: [R`$F = -12x$`, R`$F = -12x^2$`, R`$F = +12x$`, R`$F = -12$`],
    why: [R`Simple harmonic motion needs a restoring force that is proportional to the displacement and opposite to it, which is $F = -kx$ with $k = 12$ N/m.`, R`This force points toward $x = 0$ on both sides, but it is not proportional to the displacement, so the motion is not simple harmonic. It also points in the same direction when $x$ is negative as when it is positive.`, R`This force is proportional to the displacement but points away from equilibrium, so it pushes the object farther away instead of restoring it.`, R`This force has a constant size and direction, so it does not restore the object toward $x = 0$ from both sides.`] }),
  mc("m03", "7.1", "difficult", { set: "t7-s2", stem: R`The object is released from rest at $x = 0.30$ m.`, question: R`Between which two positions does the object oscillate?`,
    choices: [R`$x = -0.10$ m and $x = 0.30$ m`, R`$x = -0.30$ m and $x = 0.30$ m`, R`$x = 0$ and $x = 0.30$ m`, R`$x = 0.10$ m and $x = 0.30$ m`],
    why: [R`The net force is zero at $x = 0.10$ m, so that is the equilibrium position, and the force is a restoring force proportional to $x - 0.10$. The amplitude is $0.30 - 0.10 = 0.20$ m, so the object oscillates from $0.30$ m to $0.10 - 0.20 = -0.10$ m.`,
      R`This takes $x = 0$ as the equilibrium position. The net force at $x = 0$ is $+3$ N, not zero.`,
      R`This takes $x = 0$ as the other turning point. The turning points are the same distance on either side of the equilibrium position, $0.10$ m.`,
      R`This takes the equilibrium position as the other turning point. The object passes through equilibrium and continues to the other side.`] }),
  // ---- 7.2 ----
  mc("m04", "7.4", "easy", { set: "t7-s10", question: "What is the kinetic energy of the block when it is at $x = +0.050$ m?",
    choices: [R`$0.75$ J`, R`$0.25$ J`, R`$1.0$ J`, R`$0.50$ J`],
    why: [R`The graph gives $U = 0.25$ J at $x = 0.050$ m, and the total energy is $E = 1.0$ J. Energy is conserved, so $K = E - U = 1.0 - 0.25 = 0.75$ J.`, R`This is the potential energy at $x = 0.050$ m, read from the curve, not the kinetic energy.`, R`This is the total mechanical energy, which would be the kinetic energy only at $x = 0$.`, R`This takes the kinetic energy to fall linearly with position, so it is half of $E$ at half of the amplitude. The potential energy depends on $x^2$, so the kinetic energy does not fall linearly.`] }),
  mc("m05", "7.4", "moderate", { stem: R`Two blocks of equal mass oscillate on frictionless horizontal springs with the same amplitude. Spring 1 has spring constant $k$, and spring 2 has spring constant $4k$.`, question: "Which statement correctly compares the maximum speeds of the blocks, and gives the reason?",
    choices: ["The block on spring 2 is twice as fast, because it stores four times the energy.", "The block on spring 2 is four times as fast, because its spring constant is four times as great.", "The two blocks are equally fast, because the blocks have equal masses and equal amplitudes.", "The block on spring 2 is half as fast, because its stiffer spring gives it a shorter period."],
    why: [R`The energy at the amplitude is $\tfrac12 kA^2$, so spring 2 stores four times as much. All of it becomes kinetic energy, $\tfrac12 mv_{max}^2$, and the masses are equal, so $v_{max}$ is $\sqrt4 = 2$ times as great.`, R`The maximum speed is proportional to $\sqrt{k}$, not to $k$, because the kinetic energy, not the speed, is proportional to the stored energy.`, R`Equal masses and amplitudes are not enough. The energy stored at the amplitude, $\tfrac12 kA^2$, depends on the spring constant.`, R`A shorter period means the block covers the same distance, $A$, in less time, so it is faster, not slower.`] }),
  mc("m06", "7.2", "moderate", { stem: R`A simple pendulum of length $L$ and a block of mass $M$ attached to a spring with spring constant $k$ have the same period, at a location where the gravitational field strength is $g$.`,
    question: R`Which expression gives $L$?`,
    choices: [R`$\dfrac{Mg}{k}$`, R`$\dfrac{kg}{M}$`, R`$\dfrac{Mk}{g}$`, R`$\dfrac{Mg}{4\pi^2 k}$`],
    why: [R`Setting $2\pi\sqrt{L/g} = 2\pi\sqrt{M/k}$ gives $L/g = M/k$, so $L = Mg/k$.`,
      R`This inverts the ratio $M/k$. A stiffer spring gives a shorter period, so it needs a shorter pendulum, not a longer one.`,
      R`This puts $g$ in the denominator. A larger $g$ shortens a pendulum's period, so it needs a longer pendulum to match.`,
      R`The factors of $2\pi$ appear on both sides of the period equation and cancel, so no $4\pi^2$ remains.`] }),
  mc("m07", "7.2", "difficult", { set: "t7-s3", question: R`How many complete periods of pendulum 1 pass before both pendulums are first again at their starting positions at the same instant?`,
    choices: [R`$2$`, R`$4$`, R`$1$`, R`$16$`],
    why: [R`The period is proportional to $\sqrt{L}$, so $T_2 = \sqrt{4}\,T_1 = 2T_1$. At $t = 2T_1$ pendulum 1 has completed two periods and pendulum 2 has completed one, so both are back at the start.`,
      R`This uses the length ratio, $4$, as the period ratio. The period depends on $\sqrt{L}$.`,
      R`After one period of pendulum 1, pendulum 2 has completed only half of its period and is at the far left.`,
      R`This squares the length ratio. The period is proportional to $\sqrt{L}$, so the period ratio is smaller than the length ratio.`] }),
  mc("m08", "7.2", "moderate", { stem: R`A block on a frictionless horizontal surface oscillates at $1.2$ Hz on a spring with spring constant $60$ N/m. A second spring with spring constant $140$ N/m is added beside the first, so both springs connect the block to the wall and stretch together as the block moves.`,
    question: R`What is the new frequency of oscillation?`,
    choices: [R`$2.2$ Hz`, R`$1.0$ Hz`, R`$1.5$ Hz`, R`$4.0$ Hz`],
    why: [R`Side by side, the spring constants add: $k = 60 + 140 = 200$ N/m. The frequency is proportional to $\sqrt{k}$, so $f = 1.2\sqrt{200/60} = 2.2$ Hz.`,
      R`This treats the springs as joined end to end, which gives $k = 42$ N/m and a lower frequency.`,
      R`This averages the two spring constants, $100$ N/m, instead of adding them.`,
      R`This multiplies the frequency by the ratio $200/60 = 3.3$ without taking the square root.`] }),
  mc("m09", "7.2", "moderate", { stem: R`A student uses a stopwatch to measure the period of a block oscillating on a spring. The period is about $0.5$ s, and the student's reaction time adds an uncertainty of about $0.2$ s to any time measured.`,
    question: R`Which procedure gives the smallest percent uncertainty in the measured period?`,
    choices: ["Time $20$ complete oscillations, then divide the total time by $20$", "Time one oscillation, repeat three times, and average the three results", "Time two complete oscillations, then divide the total time by $2$", "Time one oscillation, starting at the end point of the motion"],
    why: [R`The same $0.2$ s uncertainty applies to a total time of about $10$ s, which is $2\%$. Dividing by $20$ gives the period with a $2\%$ uncertainty.`,
      R`Each timing still has an uncertainty of $0.2$ s on a $0.5$ s interval, about $40\%$. Averaging three trials reduces it only to about $23\%$.`,
      R`The uncertainty is $0.2$ s on a time of about $1$ s, or $20\%$, much larger than for $20$ oscillations.`,
      R`Where the timing starts does not change the size of the reaction-time uncertainty on a single $0.5$ s interval.`] }),
  mc("m10", "7.4", "easy", { stem: R`A block oscillates on a horizontal spring on a frictionless surface. Consider the block at the equilibrium position and at the end of its motion.`, question: "Which row correctly gives the kinetic energy $K$ and the elastic potential energy $U$ at each position?",
    choices: ["At equilibrium: $K$ greatest, $U$ zero. At the end point: $K$ zero, $U$ greatest.", "At equilibrium: $K$ zero, $U$ greatest. At the end point: $K$ greatest, $U$ zero.", "At both positions: $K$ and $U$ are equal, each half of the total energy.", "At equilibrium: $K$ and $U$ equal. At the end point: $K$ zero, $U$ greatest."],
    why: [R`At equilibrium the spring is relaxed, so $U = 0$ and all of the energy is kinetic. At the end point the block is momentarily at rest, so $K = 0$ and all of the energy is stored in the spring.`, R`This swaps the two positions. The speed is greatest at equilibrium and zero at the end of the motion.`, R`The energy is shared equally only at the position $x = A/\sqrt2$, not at both of these positions.`, R`At equilibrium the spring is relaxed, so $U$ is zero there and the kinetic energy takes all of the energy. The end-point entry is correct, but the equilibrium entry is not.`] }),
  mc("m11", "7.3", "easy", { set: "t7-s4", question: R`What is the position of the block at $t = 5.1$ s?`,
    choices: [R`$0.0$ cm`, R`$+5.0$ cm`, R`$-5.0$ cm`, R`$+3.5$ cm`],
    why: [R`The block returns to $x = +5.0$ cm at $1.2$ s, so the period is $1.2$ s. Then $5.1 = 4(1.2) + 0.3$, and $0.3$ s after the start of a cycle the block is at $x = 0$, as in the table.`,
      R`The block is at $x = +5.0$ cm after a whole number of periods, at $4.8$ s, but $5.1$ s is a quarter of a period later.`,
      R`The block is at $x = -5.0$ cm half a period into a cycle, at $5.4$ s, not at $5.1$ s.`,
      R`This treats $1.2$ s as half a period, so the period would be $2.4$ s and $5.1$ s would be $2.125$ periods. The table shows the block back at $+5.0$ cm at $1.2$ s, so the period is $1.2$ s.`] }),
  mc("m12", "7.3", "moderate", { set: "t7-s11", question: "At what time is the block farthest to the right of its equilibrium position?",
    choices: [R`$t = 2.0$ s`, R`$t = 0.0$ s`, R`$t = 1.0$ s`, R`$t = 3.0$ s`],
    why: [R`The block moves right while $v$ is positive, from $0$ to $2.0$ s, and then moves left. It stops and turns around at $t = 2.0$ s, where it is at its greatest displacement to the right.`, R`At $t = 0$ the velocity is zero and is about to become positive, so the block is at the end of its motion on the left, at $x = -A$.`, R`At $t = 1.0$ s the speed is greatest, so the block is passing through the equilibrium position, $x = 0$.`, R`At $t = 3.0$ s the speed is greatest, in the leftward direction, so the block is passing through $x = 0$ again.`] }),
  mc("m13", "7.3", "moderate", { question: R`A block oscillates on a spring with a maximum speed of $1.2$ m/s and a period of $0.50$ s. What is the amplitude of the oscillation?`,
    choices: [R`$0.095$ m`, R`$0.60$ m`, R`$15$ m`, R`$0.19$ m`],
    why: [R`The maximum speed is $v_{\max} = A\omega$ with $\omega = 2\pi/T = 12.6$ rad/s, so $A = 1.2/12.6 = 0.095$ m.`,
      R`This multiplies the speed by the period, $vT$, which is the distance traveled at the maximum speed in one period, not the amplitude.`,
      R`This multiplies by $\omega$ instead of dividing: $(1.2)(12.6) = 15$.`,
      R`This uses $\omega = \pi/T$, which is half of the correct angular frequency, and doubles the amplitude.`] }),
  mc("m14", "7.3", "moderate", { set: "t7-s6", question: R`What is the amplitude of the block's oscillation?`,
    choices: [R`$0.12$ m`, R`$0.38$ m`, R`$1.2$ m`, R`$0.30$ m`],
    why: [R`The period is $2.0$ s, so $\omega = \pi$ rad/s. The maximum net force is $kA = m\omega^2 A = 0.60$ N, so $A = \dfrac{0.60}{(0.50)\pi^2} = 0.12$ m.`,
      R`This divides the maximum force by $m\omega$ instead of $m\omega^2$.`,
      R`This divides the maximum force by the mass only. That is the maximum acceleration, $1.2$ m/s², not a length.`,
      R`This uses the period, $2.0$ s, in place of $\omega$ in the denominator: $0.60/(0.50)(2.0)^2$.`] }),
  // ---- 7.4 ----
  mc("m15", "7.4", "moderate", { set: "t7-s7", question: R`What is the spring constant of the spring?`,
    choices: [R`$72$ N/m`, R`$36$ N/m`, R`$140$ N/m`, R`$8.0$ N/m`],
    why: [R`Energy is conserved: $\tfrac12 mv_0^2 = \tfrac12 mv^2 + \tfrac12 kx^2$. Then $k = m(v_0^2 - v^2)/x^2 = (0.50)(1.00 - 0.64)/(0.050)^2 = 72$ N/m.`,
      R`This drops the $\tfrac12$ from the elastic energy, using $U = kx^2$.`,
      R`This drops the $\tfrac12$ from the kinetic energy terms, so the change in kinetic energy is doubled.`,
      R`This squares the difference of the speeds, $(v_0 - v)^2$, instead of the difference of the squares.`] }),
  mc("m16", "7.4", "easy", { set: "t7-s8", question: "What is the speed of the block as it passes through the equilibrium position?",
    choices: [R`$1.6$ m/s`, R`$2.3$ m/s`, R`$5.7$ m/s`, R`$0.0040$ m/s`],
    why: [R`The energy stored at the release, $\tfrac12 kA^2$, becomes kinetic energy at equilibrium: $\tfrac12 kA^2 = \tfrac12 mv^2$, so $v = A\sqrt{k/m} = (0.080)\sqrt{200/0.50} = 1.6$ m/s.`, R`This leaves out the factor of $\tfrac12$ on the stored energy but keeps it on the kinetic energy: $kA^2 = \tfrac12 mv^2$.`, R`This uses $A$ instead of $A^2$ in the stored energy: $\tfrac12 kA = \tfrac12 mv^2$.`, R`This inverts the ratio under the root: $A\sqrt{m/k}$.`] }),
  mc("m17", "7.4", "moderate", { stem: R`A $0.30$ kg block is attached to a spring with spring constant $120$ N/m on a rough horizontal surface. The block is released from rest $0.10$ m from its equilibrium position. It slides across equilibrium and comes momentarily to rest $0.090$ m from equilibrium on the other side.`,
    question: R`How much mechanical energy was dissipated by friction during this motion?`,
    choices: [R`$0.11$ J`, R`$0.60$ J`, R`$0.23$ J`, R`$0.0060$ J`],
    why: [R`The block starts and ends at rest, so the loss is the change in elastic energy: $\tfrac12 k(A_1^2 - A_2^2) = \tfrac12 (120)(0.10^2 - 0.090^2) = 0.11$ J.`,
      R`This is the initial elastic energy, $\tfrac12 kA_1^2 = 0.60$ J. The block still has $0.49$ J at the end.`,
      R`This leaves out the factor of $\tfrac12$ in the elastic energy.`,
      R`This squares the difference of the amplitudes, $\tfrac12 k(A_1 - A_2)^2$, instead of the difference of the squares.`] }),
  mc("m18", "7.4", "difficult", { stem: R`A block of mass $m$ hangs at rest from a vertical spring with spring constant $k$. The block is pulled down a further distance $A$ and released from rest. Air resistance is negligible.`,
    question: R`Which expression gives the maximum speed of the block?`,
    choices: [R`$A\sqrt{\dfrac{k}{m}}$`, R`$\sqrt{\dfrac{kA^2}{m} + 2gA}$`, R`$\sqrt{\dfrac{kA^2}{m} - 2gA}$`, R`$A\sqrt{\dfrac{2k}{m}}$`],
    why: [R`The block is fastest at the equilibrium position, where $kd = mg$. From the lowest point to equilibrium, $\tfrac12 k(d + A)^2 = \tfrac12 kd^2 + \tfrac12 mv^2 + mgA$. Since $kd = mg$, the terms with $d$ cancel, leaving $\tfrac12 mv^2 = \tfrac12 kA^2$, so $v = A\sqrt{k/m}$.`,
      R`This adds a separate gravitational term. Measured from the equilibrium position, the change in gravitational energy and the extra spring energy from the weight cancel, so no term in $g$ remains.`,
      R`This subtracts a gravitational term. Because the spring is already stretched by $mg/k$ at equilibrium, gravity does not appear in the result.`,
      R`This drops the $\tfrac12$ from the elastic energy, using $\tfrac12 mv^2 = kA^2$.`] }),
  // ---- free response (QQT, 8 points) ----
  { id: "t7-f1a", type: "frq", skill: "u7", topic: "7.1", set: "t7-s9", part: "(a)",
    prompt: R`Write an expression for $d_0$, the distance the spring is compressed when the block is at rest.`,
    rows: [{ name: "Equilibrium", earns: R`Sets the force of the spring equal to the component of the weight along the incline, $kd_0 = mg\sin\theta$, and obtains $d_0 = \dfrac{mg\sin\theta}{k}$.` }],
    solution: R`At rest the net force along the incline is zero. The spring pushes up the incline with $kd_0$, and the weight has the component $mg\sin\theta$ down the incline. So $kd_0 = mg\sin\theta$ and $d_0 = \dfrac{mg\sin\theta}{k}$.` },
  { id: "t7-f1b", type: "frq", skill: "u7", topic: "7.1", set: "t7-s9", part: "(b)(i)",
    prompt: R`The block is moved along the incline to a position a distance $y$ from its equilibrium position, where $y$ is positive up the incline, and released from rest. Derive an expression for the net force on the block along the incline at the instant it is released, taking up the incline as positive. Start from a fundamental principle.`,
    rows: [{ name: "Forces", earns: R`Applies Newton's second law along the incline: the spring force $+k(d_0 - y)$ up the incline and the weight component $-mg\sin\theta$.` },
      { name: "Result", earns: R`Substitutes $d_0$ from part (a) to obtain $F_{net} = -ky$.` }],
    solution: R`At displacement $y$ (positive up the incline) the spring is compressed by $d_0 - y$, so $F_{net} = k(d_0 - y) - mg\sin\theta$. Substituting $kd_0 = mg\sin\theta$ from part (a), $F_{net} = mg\sin\theta - ky - mg\sin\theta = -ky$.` },
  { id: "t7-f1c", type: "frq", skill: "u7", topic: "7.2", set: "t7-s9", part: "(b)(ii)",
    prompt: R`Use your result to explain why the motion of the block is simple harmonic, and write an expression for the period of the oscillation.`,
    rows: [{ name: "Reason", earns: R`States that the net force is proportional to the displacement from equilibrium and directed opposite to it, so $a = -(k/m)y$, which is the condition for simple harmonic motion.` },
      { name: "Period", earns: R`Obtains $T = 2\pi\sqrt{m/k}$.` }],
    solution: R`The net force on the block is proportional to its displacement $y$ from the equilibrium position and is directed toward it, so $ma = -ky$ and $a = -(k/m)y$. A restoring force proportional to displacement means the motion is simple harmonic, with $\omega = \sqrt{k/m}$. The period is $T = \dfrac{2\pi}{\omega} = 2\pi\sqrt{\dfrac{m}{k}}$.` },
  { id: "t7-f1d", type: "frq", skill: "u7", topic: "7.2", set: "t7-s9", part: "(c)",
    prompt: R`The incline angle is increased to a larger angle, and the same block and spring are used. Predict how each of the following changes, and justify each prediction: the compression $d_0$ of the spring when the block is at rest, and the period of the oscillation.`,
    rows: [{ name: "Compression", earns: R`States that $d_0$ increases, because $d_0 = mg\sin\theta/k$ and $\sin\theta$ is larger at the larger angle.` },
      { name: "Period", earns: R`States that the period stays the same.` },
      { name: "Reason", earns: R`Justifies that the period $T = 2\pi\sqrt{m/k}$ depends only on $m$ and $k$, and the angle appears only in the equilibrium position, not in the restoring force $-ky$.` }],
    solution: R`The compression is $d_0 = mg\sin\theta/k$. A larger angle gives a larger $\sin\theta$, so a larger component of the weight along the incline, and $d_0$ increases. The period is $T = 2\pi\sqrt{m/k}$, which depends only on $m$ and $k$. The angle only shifts the equilibrium position, since the net force about that position is $-ky$ for any angle, so the period stays the same.` },
];

export default { forms: [{ id: "t7", group: "Unit 7: Oscillations", name: "Unit 7 Test", items }] };
