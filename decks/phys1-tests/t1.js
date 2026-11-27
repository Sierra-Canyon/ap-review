// AP Physics 1, Unit 1 Test: Kinematics. Eighteen multiple choice (1.1: 3, 1.2: 3, 1.3: 3, 1.4: 2, 1.5: 7), then one Experimental Design and Analysis question (10 points).
import { graph } from "../../plot.js";
import { scene, incline } from "../../diagrams.js";

const r = String.raw;
const U = { skill: "u1" };
const pics = (word, svgs) => svgs.map((s, i) => ({ title: `${word} ${"ABCD"[i]}`, blocks: [{ svg: s }] }));

// ---------- drawings ----------
// 1.2: x = t^2 / 2 with two marked points
const xq = graph({ x: [0, 7], y: [0, 26], step: { x: 1, y: 4 }, xname: "t (s)", yname: "x (m)", fns: [{ f: (t) => 0.5 * t * t }], dots: [[2, 2, "closed"], [6, 18, "closed"]], labels: [[2.5, 4.5, "P"], [6.5, 19.5, "Q"]],
  alt: "Position versus time for an object. A smooth curve bends upward from the origin. Point P is at 2 seconds and 2 meters. Point Q is at 6 seconds and 18 meters." });
// 1.3: velocity graph with labeled points
const vPts = graph({ x: [0, 9], y: [-9, 7], step: 1, xname: "t (s)", yname: "v (m/s)", segments: [[0, 6, 3, 0], [3, 0, 4, -8], [4, -8, 7, -8], [7, -8, 9, 0]],
  dots: [[1, 4, "closed"], [3.5, -4, "closed"], [5.5, -8, "closed"], [8, -4, "closed"]], labels: [[1.4, 5, "P"], [3.9, -3.2, "Q"], [5.5, -6.6, "R"], [8.4, -3, "S"]],
  alt: "Velocity versus time for an object. The line falls from 6 meters per second at 0 seconds to 0 at 3 seconds, then falls steeply to negative 8 meters per second at 4 seconds. It stays at negative 8 until 7 seconds and rises to 0 at 9 seconds. Point P is at 1 second on the first segment, Q is at 3.5 seconds on the steep segment, R is at 5.5 seconds on the level segment, and S is at 8 seconds on the final segment." });
const vArea = graph({ x: [0, 6], y: [-5, 3], step: 1, xname: "t (s)", yname: "v (m/s)", segments: [[0, 2, 2, 2], [2, 2, 5, -4], [5, -4, 6, -4]],
  dots: [[0, 2, "closed"], [2, 2, "closed"], [5, -4, "closed"], [6, -4, "closed"]],
  alt: "Velocity versus time for a glider. The line stays at 2 meters per second from 0 to 2 seconds, falls in a straight line through zero at 3 seconds to negative 4 meters per second at 5 seconds, and stays at negative 4 until 6 seconds." });
// 1.2: a cart on a long ramp
const ramp = incline({ angle: 25, block: { label: "cart", pos: 0.5 }, forces: [], labels: { angle: "θ" },
  alt: "A cart on a long ramp that rises to the right at an angle theta above the horizontal." });
// 1.5: a skateboarder who tosses a ball straight up
const skater = scene({ width: 340, height: 170, alt: "A skateboarder on level ground. A green arrow to the right is labeled 3.0 meters per second. A green arrow pointing straight up from the skateboarder is labeled 4.9 meters per second.",
  items: [
    { ground: { from: [20, 40], to: [320, 40] } }, { circle: { x: 100, y: 47, r: 6 } }, { circle: { x: 140, y: 47, r: 6 } }, { rect: { x: 120, y: 75, w: 60, h: 36, label: "S" } },
    { arrow: { from: [160, 75], to: [235, 75], kind: "velocity", label: "3.0 m/s" } }, { arrow: { from: [120, 100], to: [120, 148], kind: "velocity", label: "4.9 m/s" } },
  ] });
// 1.3 difficult: stopping distance versus initial speed squared, best-fit line through the origin
const stopData = [[4, 0.52], [9, 1.10], [16, 2.05], [25, 3.10], [36, 4.5]];
const stopGraph = graph({ x: [0, 40], y: [0, 5], step: { x: 5, y: 1 }, xname: "v₀² (m²/s²)", yname: "d (m)", segments: [[0, 0, 36, 4.5]], dots: stopData.map(([a, b]) => [a, b, "closed"]),
  alt: "Stopping distance d versus the square of the initial speed. Five data points lie close to a straight best-fit line through the origin. The line passes through the point at 36 square meters per square second and 4.5 meters." });
// 1.4: three road users, velocities relative to the ground at 5 px per m/s
const road = scene({ width: 480, height: 150, alt: "A truck, a car, and a cyclist on a straight road. A green arrow above the truck points right and is labeled 18 meters per second. A longer green arrow above the car points right and is labeled 24 meters per second. A short green arrow above the cyclist points left and is labeled 6.0 meters per second.",
  items: [
    { ground: { from: [20, 30], to: [460, 30] } },
    { rect: { x: 70, y: 50, w: 70, h: 32, label: "truck" } }, { rect: { x: 230, y: 50, w: 60, h: 32, label: "car" } }, { circle: { x: 410, y: 44, r: 12, label: "C" } },
    { arrow: { from: [70, 98], to: [160, 98], kind: "velocity" } }, { label: { x: 115, y: 114, text: "18 m/s" } },
    { arrow: { from: [230, 98], to: [350, 98], kind: "velocity" } }, { label: { x: 290, y: 114, text: "24 m/s" } },
    { arrow: { from: [410, 98], to: [380, 98], kind: "velocity" } }, { label: { x: 410, y: 114, text: "6.0 m/s" } },
  ] });
// 1.5: balloon, velocity components at 10 px per m/s
const balloon = scene({ width: 320, height: 150, alt: "A balloon drawn as a circle. A green arrow pointing straight up is labeled 5.0 meters per second relative to the air. A longer green arrow pointing to the right is labeled wind, 12 meters per second east.",
  items: [
    { circle: { x: 60, y: 40, r: 9, label: "B" } },
    { arrow: { from: [60, 52], to: [60, 102], kind: "velocity" } }, { label: { x: 60, y: 116, text: "5.0 m/s relative to the air", anchor: "start" } },
    { arrow: { from: [74, 40], to: [194, 40], kind: "velocity" } }, { label: { x: 134, y: 24, text: "wind, 12 m/s east" } },
  ] });
// EDA data
const tbl = (head, rows) => ({ table: { head, rows } });

export const sets = {
  "t1-s01": { name: "Four reports", label: "Table", intro: r`A student writes four reports about a lab cart that moves along a straight track.`,
    sources: [{ title: "", blocks: [tbl(["Report", "Statement"], [["A", "The cart moved $3.0$ m."], ["B", "The cart moved $3.0$ m to the left."], ["C", "The cart's speed was $3.0$ m/s."], ["D", "The cart's velocity was $3.0$ m/s to the left."]])] }] },
  "t1-s02": { name: "Position of an object", label: "Graph", intro: r`The graph shows the position $x$ of an object that moves along a straight line.`, sources: [{ title: "", blocks: [{ svg: xq }] }] },
  "t1-s03": { name: "Velocity of an object", label: "Graph", intro: r`The graph shows the velocity $v$ of an object that moves along a straight line. Positive is to the right.`, sources: [{ title: "", blocks: [{ svg: vPts }] }] },
  "t1-s05": { name: "Velocity of a glider", label: "Graph", intro: r`A glider moves along a straight air track. The graph shows its velocity $v$ as a function of time $t$.`, sources: [{ title: "", blocks: [{ svg: vArea }] }] },
  "t1-s08": { name: "Stopping distance", label: "Graph", intro: r`Students slide a puck across a rough, level floor at several initial speeds $v_0$ and measure the stopping distance $d$ each time. They plot $d$ versus $v_0^2$. The best-fit line passes through the origin and the point $(36 \text{ m}^2/\text{s}^2, 4.5 \text{ m})$.`, sources: [{ title: "", blocks: [{ svg: stopGraph }] }] },
  "t1-s09": { name: "Three road users", label: "Diagram", intro: r`A truck, a car, and a cyclist move along a straight road. The arrows show their velocities relative to the ground.`, sources: [{ title: "", blocks: [{ svg: road }] }] },
  "t1-s10": { name: "A weather balloon", label: "Diagram", intro: r`A weather balloon rises at $5.0$ m/s relative to the air while a steady wind carries it east at $12$ m/s, as shown.`, sources: [{ title: "", blocks: [{ svg: balloon }] }] },
  "t1-s12": { name: "A cart on a ramp", label: "Diagram", intro: r`A cart is pushed up a long, smooth ramp. It rolls up, stops for an instant near the top, and rolls back down. The direction up the ramp is positive. Air resistance is negligible.`, sources: [{ title: "", blocks: [{ svg: ramp }] }] },
  "t1-s13": { name: "A skateboarder and a ball", label: "Diagram", intro: r`A skateboarder rolls at a constant $3.0$ m/s on level ground. She tosses a ball straight up at $4.9$ m/s relative to herself and catches it at the same height. Air resistance is negligible.`, sources: [{ title: "", blocks: [{ svg: skater }] }] },
  "t1-s11": { name: "Range and launch angle", label: "Free response", frq: "EDA",
    intro: r`A launcher fires a foam ball from ground level. The launch speed $v_0$ is the same for every launch, and the launch angle $\theta$ above the horizontal can be changed. The ball lands on level ground at a horizontal distance $R$ from the launcher. Air resistance is negligible. Students want to determine $v_0$.`,
    sources: [{ title: "Data for part (c)", blocks: [{ p: r`The students launch the ball at five angles and measure the range each time.` }, tbl(["$\theta$ (degrees)", "$5$", "$15$", "$25$", "$35$", "$45$"], [["$R$ (m)", "$0.65$", "$1.80$", "$2.85$", "$3.40$", "$3.70$"]])] }] },
};

const items = [
  { id: "t1-m01", type: "mcq", ...U, topic: "1.1", difficulty: "easy",
    question: r`An object's speed is $5.0$ m/s. Which statement must be true?`,
    choices: [r`The magnitude of its velocity is $5.0$ m/s.`, r`Its velocity is $5.0$ m/s in the positive direction.`, "Its acceleration is zero, because its speed is constant.", r`Its displacement in every second is $5.0$ m.`],
    why: [r`Speed is the magnitude of the velocity vector, so the magnitude of the velocity is $5.0$ m/s.`, "The speed gives no direction. The object might move in the negative direction.", "A constant speed does not mean zero acceleration. An object moving at constant speed on a curve accelerates.", r`The displacement in a second is $5.0$ m only if the object moves in a straight line without turning around. The speed does not say that.`], answer: 0 },
  { id: "t1-m02", type: "mcq", ...U, topic: "1.1", difficulty: "easy", set: "t1-s01",
    question: "Which two reports describe vector quantities?",
    choices: ["B and D", "A and C", "B and C", "A and D"],
    why: ["Report B gives a distance with a direction, so it is a displacement. Report D gives a speed with a direction, so it is a velocity. Both are vectors.", "Reports A and C give a distance and a speed, which are scalars. They have no direction.", "Report B is a vector, but report C gives a speed with no direction, so it is a scalar.", "Report D is a vector, but report A gives a distance with no direction, so it is a scalar."], answer: 0 },
  { id: "t1-m03", type: "mcq", ...U, topic: "1.2", difficulty: "moderate",
    question: r`A glider on an air track moves with velocity $+0.60$ m/s. After a collision it moves with velocity $-0.40$ m/s. The collision lasts $0.50$ s. What is the glider's average acceleration during the collision?`,
    choices: [r`$-2.0$ m/s$^2$`, r`$+2.0$ m/s$^2$`, r`$-0.40$ m/s$^2$`, r`$+0.40$ m/s$^2$`],
    why: [r`$a_{avg} = \dfrac{-0.40 - 0.60}{0.50} = -2.0$ m/s$^2$.`, r`This subtracts in the wrong order, $\dfrac{0.60 - (-0.40)}{0.50}$, which gives the wrong sign.`, r`This subtracts the speeds, $\dfrac{0.40 - 0.60}{0.50}$, instead of the signed velocities.`, r`This adds the signed velocities, $\dfrac{0.60 + (-0.40)}{0.50}$, instead of subtracting.`], answer: 0 },
  { id: "t1-m04", type: "mcq", ...U, topic: "1.2", difficulty: "moderate", set: "t1-s02",
    question: "What is the object's average velocity from point P to point Q?",
    choices: [r`$4.0$ m/s`, r`$3.0$ m/s`, r`$6.0$ m/s`, r`$16$ m/s`],
    why: [r`$v_{avg} = \dfrac{\Delta x}{\Delta t} = \dfrac{18 - 2}{6 - 2} = 4.0$ m/s.`, r`This is the average velocity from the origin to Q, $\dfrac{18}{6}$, not from P to Q.`, r`This is the instantaneous velocity at Q, the slope of the tangent there. The question asks for the average between two points.`, r`This is the displacement from P to Q. It was not divided by the time interval.`], answer: 0 },
  { id: "t1-m05", type: "mcq", ...U, topic: "1.3", difficulty: "easy", set: "t1-s03",
    question: "At which labeled point is the object's speed the greatest?",
    choices: ["R", "P", "Q", "S"],
    why: ["Speed is the magnitude of the velocity. The greatest magnitude on the graph is $8$ m/s, along the level segment that contains R.", "Point P has the highest value of $v$, but $+4$ m/s is a smaller magnitude than the $-8$ m/s at R.", "Point Q is on the steepest part of the graph, but steepness is acceleration. The speed there is only $4$ m/s.", "At S the speed is $4$ m/s, less than $8$ m/s."], answer: 0 },
  { id: "t1-m06", type: "mcq", ...U, topic: "1.1", difficulty: "easy",
    question: r`A runner completes exactly one lap of a $400$ m oval track in $80$ s and stops at the starting line. Which statement about the lap is correct?`,
    choices: [r`The displacement is zero, because the runner ends at the starting point.`, r`The displacement is $400$ m, because it is the length of the path the runner took.`, r`The average speed is zero, because the displacement for the lap is zero.`, r`The average velocity is $5.0$ m/s, because the runner covers $400$ m in $80$ s.`],
    why: [r`Displacement is the change in position. The runner ends where the runner started, so the displacement is zero.`, r`The length of the path is the distance, $400$ m. Displacement depends only on the start and the end.`, r`Average speed is the distance divided by the time, $\dfrac{400}{80} = 5.0$ m/s. Only the average velocity is zero.`, r`$5.0$ m/s is the average speed. The average velocity is the displacement divided by the time, which is zero for a full lap.`], answer: 0 },
  { id: "t1-m07", type: "mcq", ...U, topic: "1.3", difficulty: "moderate", set: "t1-s05",
    question: r`What is the glider's displacement from $t = 0$ to $t = 6$ s?`,
    choices: [r`$-3.0$ m`, r`$+3.0$ m`, r`$13$ m`, r`$-6.0$ m`],
    why: [r`The displacement is the signed area: $(2)(2) + \tfrac{1}{2}(1)(2) - \tfrac{1}{2}(2)(4) - (1)(4) = 4 + 1 - 4 - 4 = -3.0$ m.`, r`This has the right size and the wrong sign.`, r`This adds the sizes of all the areas, $4 + 1 + 4 + 4$, which gives the distance traveled, not the displacement.`, r`This leaves out the factor $\tfrac{1}{2}$ for both triangles, $4 + 2 - 8 - 4$.`], answer: 0 },
  { id: "t1-m08", type: "mcq", ...U, topic: "1.2", difficulty: "easy", set: "t1-s12",
    question: r`Which choice gives the signs of the cart's velocity $v$ and acceleration $a$ at three moments?`,
    choices: [r`Rolling up: $v > 0$, $a < 0$. At the top: $v = 0$, $a < 0$. Rolling down: $v < 0$, $a < 0$.`, r`Rolling up: $v > 0$, $a < 0$. At the top: $v = 0$, $a = 0$. Rolling down: $v < 0$, $a > 0$.`, r`Rolling up: $v > 0$, $a > 0$. At the top: $v = 0$, $a = 0$. Rolling down: $v < 0$, $a < 0$.`, r`Rolling up: $v > 0$, $a < 0$. At the top: $v = 0$, $a < 0$. Rolling down: $v < 0$, $a > 0$.`],
    why: [r`Gravity pulls the cart down the ramp the whole time, so $a$ is negative (down the ramp) at every moment. The velocity is positive going up, zero at the top, and negative going down.`, r`The acceleration is not zero at the top, because the velocity is changing there. The acceleration is also not positive on the way down. It stays negative.`, r`This makes the acceleration point along the velocity, positive going up and negative going down. The cart slows down going up, so its acceleration is opposite to its velocity.`, r`The acceleration does not change sign when the cart turns around. Gravity pulls down the ramp the whole time, so $a$ is negative on the way down as well.`], answer: 0 },
  { id: "t1-m09", type: "mcq", ...U, topic: "1.5", difficulty: "easy",
    question: r`A ball is kicked from level ground and lands on level ground. Air resistance is negligible. How does the ball's speed just before it lands compare with its speed just after it is kicked?`,
    choices: [r`The speeds are equal, because $v_x$ is unchanged and $|v_y|$ has the same size.`, r`The speed before landing is less, because the ball loses speed while it rises and does not regain it.`, r`The speed before landing is greater, because gravity speeds the ball up while it falls toward the ground.`, r`The speeds are equal, because the velocity of a projectile does not change during the flight.`],
    why: [r`The horizontal component stays the same. The vertical component returns to the same size, pointing down instead of up, so the speed $\sqrt{v_x^2 + v_y^2}$ is the same.`, r`The ball does slow down on the way up, but it speeds up by the same amount on the way down. Over the whole flight the speed returns to its starting value.`, r`The ball does speed up on the way down, but it slowed down by the same amount on the way up. The speed at the landing equals the speed at the launch.`, r`The speeds are equal, but the velocity does change. The vertical component changes at the rate $g$ throughout the flight.`], answer: 0 },
  { id: "t1-m10", type: "mcq", ...U, topic: "1.5", difficulty: "difficult",
    stem: r`Ball X is launched from level ground at $30^\circ$ above the horizontal. Ball Y is launched from the same point with the same speed at $60^\circ$ above the horizontal. Air resistance is negligible.`,
    question: "Which statement compares the horizontal distances the balls travel before they land?",
    choices: [r`The distances are equal, because Y's longer flight offsets its smaller horizontal velocity.`, r`Ball X travels farther, because its horizontal velocity component is greater than that of ball Y.`, r`Ball Y travels farther, because it rises higher and stays in the air longer than ball X does.`, r`The distances are equal, because the two balls have the same launch speed from the same point.`],
    why: [r`Range is $\dfrac{v^2 \sin 2\theta}{g}$, and $\sin 60^\circ = \sin 120^\circ$, so the ranges are equal. Ball Y has a flight time $\sqrt{3}$ times as long and a horizontal velocity $\dfrac{1}{\sqrt{3}}$ times as great, so the product is the same.`, r`Ball X does have the greater horizontal velocity, but ball Y is in the air $\sqrt{3}$ times as long. The two effects exactly cancel.`, r`Ball Y does rise higher and stay up longer, but its horizontal velocity is smaller by the same factor. The distances are equal.`, r`The distances are equal, but the launch speed alone does not set the range. The angle matters too, and these two angles happen to give the same range.`], answer: 0 },
  { id: "t1-m11", type: "mcq", ...U, topic: "1.5", difficulty: "moderate", set: "t1-s13",
    question: "How far does the ball travel horizontally relative to the ground between the toss and the catch?",
    choices: [r`$3.0$ m`, r`$0.0$ m`, r`$1.5$ m`, r`$4.9$ m`],
    why: [r`The ball goes up and returns to the same height, so the time in the air is $t = \dfrac{2(4.9)}{9.8} = 1.0$ s. The ball keeps the skateboarder's horizontal velocity, so $\Delta x = (3.0)(1.0) = 3.0$ m relative to the ground.`, r`The ball does not move horizontally relative to the skateboarder, which is why she catches it. Relative to the ground it moves along with her.`, r`This uses only the time to reach the top, $0.50$ s. The ball is in the air for the whole trip up and down.`, r`This multiplies the toss speed by the time, $(4.9)(1.0)$. The horizontal distance depends on the horizontal velocity, $3.0$ m/s.`], answer: 0 },
  { id: "t1-m12", type: "mcq", ...U, topic: "1.3", difficulty: "difficult", set: "t1-s08",
    question: "What is the magnitude of the puck's acceleration?",
    choices: [r`$4.0$ m/s$^2$`, r`$8.0$ m/s$^2$`, r`$0.25$ m/s$^2$`, r`$0.13$ m/s$^2$`],
    why: [r`For a constant deceleration, $v^2 = v_0^2 - 2 a d$ with $v = 0$ gives $d = \dfrac{v_0^2}{2a}$. The slope is $\dfrac{1}{2a} = \dfrac{4.5}{36} = 0.125$ s$^2$/m, so $a = \dfrac{1}{2(0.125)} = 4.0$ m/s$^2$.`, r`This is $\dfrac{1}{\text{slope}}$. It leaves out the factor of $2$ in $d = v_0^2/(2a)$.`, r`This is $2 \times \text{slope}$. The slope is $\dfrac{1}{2a}$, so $a$ is $\dfrac{1}{2 \times \text{slope}}$.`, r`This is the slope itself, which equals $\dfrac{1}{2a}$, not $a$.`], answer: 0 },
  { id: "t1-m13", type: "mcq", ...U, topic: "1.4", difficulty: "easy",
    question: r`A runner jogs east at $3.0$ m/s relative to the ground. A bus drives east at $11$ m/s relative to the ground. What is the runner's velocity as measured by a passenger on the bus?`,
    choices: [r`$8.0$ m/s west`, r`$14$ m/s east`, r`$8.0$ m/s east`, r`$14$ m/s west`],
    why: [r`$v_{R/B} = v_R - v_B = 3.0 - 11 = -8.0$ m/s, which is $8.0$ m/s west. The bus passenger sees the runner fall behind.`, r`This adds the two speeds. Both move east, so the velocities are subtracted.`, r`This has the right size but the wrong direction. The bus is faster, so the runner moves backward relative to it.`, r`This adds the speeds and then reverses the direction.`], answer: 0 },
  { id: "t1-m14", type: "mcq", ...U, topic: "1.4", difficulty: "moderate", set: "t1-s09",
    question: "Which pair has the greatest speed relative to each other?",
    choices: ["The car and the cyclist", "The truck and the cyclist", "The car and the truck", "All three pairs have the same relative speed."],
    why: ["The car and the cyclist move in opposite directions, so the relative speed is $24 + 6.0 = 30$ m/s, the greatest of the three.", "The truck and the cyclist have a relative speed of $18 + 6.0 = 24$ m/s, which is less than $30$ m/s.", "The car and the truck move in the same direction, so the relative speed is $24 - 18 = 6.0$ m/s, the least of the three.", "The relative speed depends on both velocities, and the three pairs have different values: $30$, $24$, and $6.0$ m/s."], answer: 0 },
  { id: "t1-m15", type: "mcq", ...U, topic: "1.5", difficulty: "easy",
    question: r`A ball is launched from level ground at an angle of $40^\circ$ above the horizontal. A second launch uses the same angle and twice the speed. Air resistance is negligible. The maximum height the ball reaches in the second launch is how many times the maximum height in the first launch?`,
    choices: [r`$4$ times`, r`$2$ times`, r`$8$ times`, r`$\sqrt{2}$ times`],
    why: [r`The height is $H = \dfrac{v^2 \sin^2\theta}{2g}$, which is proportional to $v^2$. Doubling the speed multiplies the height by $2^2 = 4$.`, r`This treats the height as proportional to the speed. The vertical component doubles, but the height depends on the square of that component.`, r`This uses $v^3$. The height is proportional to the square of the speed, not the cube.`, r`This uses the square root of the speed factor. Doubling the speed multiplies the height by the square of $2$, not the square root.`], answer: 0 },
  { id: "t1-m16", type: "mcq", ...U, topic: "1.5", difficulty: "moderate",
    question: r`A fountain nozzle sprays a stream of water at $18$ m/s at an angle of $40^\circ$ above the horizontal. Air resistance is negligible. How long does a drop of water take to reach the highest point of its path?`,
    choices: [r`$1.2$ s`, r`$1.4$ s`, r`$1.8$ s`, r`$2.4$ s`],
    why: [r`The vertical velocity is zero at the highest point. $t = \dfrac{v_{0y}}{g} = \dfrac{18\sin 40^\circ}{9.8} = 1.2$ s.`, r`This uses the horizontal component, $\dfrac{18\cos 40^\circ}{9.8}$. Sine and cosine were swapped.`, r`This uses the full speed as the vertical component, $\dfrac{18}{9.8}$.`, r`This is the total time in the air, $2 \times 1.2$ s. The question asks for the time to the highest point.`], answer: 0 },
  { id: "t1-m17", type: "mcq", ...U, topic: "1.5", difficulty: "difficult",
    question: r`A ball is launched from level ground with speed $v$ at an angle $\theta$ above the horizontal. Air resistance is negligible. Which expression gives the maximum height the ball reaches above the ground?`,
    choices: [r`$\dfrac{v^2 \sin^2\theta}{2g}$`, r`$\dfrac{v^2 \sin\theta}{2g}$`, r`$\dfrac{v^2 \sin^2\theta}{g}$`, r`$\dfrac{v^2 \cos^2\theta}{2g}$`],
    why: [r`At the top the vertical velocity is zero, so $0 = (v\sin\theta)^2 - 2 g H$ and $H = \dfrac{v^2\sin^2\theta}{2g}$.`, r`This does not square the sine. The whole vertical component is squared in $v_y^2$.`, r`This leaves out the factor of $2$ in $v_y^2 = 2 g H$.`, r`This uses the horizontal component $v\cos\theta$. The height depends on the vertical component.`], answer: 0 },
  { id: "t1-m18", type: "mcq", ...U, topic: "1.5", difficulty: "moderate", set: "t1-s10",
    question: "What are the magnitude and direction of the balloon's velocity relative to the ground?",
    choices: [r`$13$ m/s, $23^\circ$ above the horizontal`, r`$13$ m/s, $67^\circ$ above the horizontal`, r`$17$ m/s, $23^\circ$ above the horizontal`, r`$17$ m/s, $67^\circ$ above the horizontal`],
    why: [r`The components are perpendicular. The speed is $\sqrt{12^2 + 5.0^2} = 13$ m/s, and the angle above the horizontal is $\tan^{-1}\left(\dfrac{5.0}{12}\right) = 23^\circ$.`, r`The speed is correct, but $\tan^{-1}(12/5.0) = 67^\circ$ is the angle from the vertical, not from the horizontal.`, r`The direction is correct, but $17$ m/s is the sum $12 + 5.0$ of the components. Perpendicular components add as a vector sum.`, r`This adds the components for the speed and uses the angle from the vertical.`], answer: 0 },
  { id: "t1-f1a", type: "frq", ...U, topic: "1.5", set: "t1-s11", part: "(a)", prompt: r`Describe an experimental procedure to collect data on how the range $R$ depends on the launch angle $\theta$. Identify the independent and dependent variables, and state the equipment used to measure each.`,
    rows: [{ name: "Independent variable", earns: r`Identifies the launch angle $\theta$ as the independent variable and states that it is measured with a protractor (or an angle gauge).` }, { name: "Dependent variable", earns: r`Identifies the range $R$ as the dependent variable and states that it is measured with a meter stick or a measuring tape (and that the launch speed is kept the same).` }],
    solution: r`Set the launcher to a chosen angle $\theta$, measured with a protractor, and fire the ball from ground level. Measure the horizontal distance $R$ from the launcher to the landing point with a meter stick or tape measure. Keep the launch speed the same for every launch, repeat each angle several times and average the ranges, and then change the angle and repeat.` },
  { id: "t1-f1b", type: "frq", ...U, topic: "1.5", set: "t1-s11", part: "(b)", prompt: r`Starting from the kinematic equations, derive an expression for the range $R$ in terms of $v_0$, $\theta$, and $g$.`,
    rows: [{ name: "Time of flight", earns: r`Uses the vertical motion with zero net vertical displacement to find the time of flight, $t = \dfrac{2 v_0 \sin\theta}{g}$.` }, { name: "Range", earns: r`Substitutes the time into the horizontal motion $R = v_0 \cos\theta \, t$ to obtain $R = \dfrac{2 v_0^2 \sin\theta \cos\theta}{g}$.` }],
    solution: r`Vertically, the ball starts and ends at ground level: $0 = (v_0 \sin\theta) t - \tfrac{1}{2} g t^2$, so $t = \dfrac{2 v_0 \sin\theta}{g}$. Horizontally, the velocity is constant: $R = (v_0 \cos\theta) t = \dfrac{2 v_0^2 \sin\theta \cos\theta}{g}$.` },
  { id: "t1-f1ci", type: "frq", ...U, topic: "1.5", set: "t1-s11", part: "(c)(i)", prompt: r`The students will use a graph to determine $v_0$ from their data. Indicate which quantities should be plotted on the vertical and horizontal axes so that the data fall on a straight line. Explain how $v_0$ can be determined from the slope of the line.`,
    rows: [{ name: "Quantities to plot", earns: r`Indicates that $R$ is plotted on one axis and $\sin\theta\cos\theta$ on the other (either assignment is accepted).` }, { name: "Linear relationship", earns: r`Uses the expression from part (b) to show that $R = \left(\dfrac{2 v_0^2}{g}\right)\sin\theta\cos\theta$ has the form of a straight line through the origin, with slope $\dfrac{2 v_0^2}{g}$ when $R$ is on the vertical axis (or its inverse when the axes are reversed).` }, { name: "Slope gives the speed", earns: r`States that $v_0 = \sqrt{\dfrac{g \times \text{slope}}{2}}$, consistent with the axes chosen.` }],
    solution: r`Plot $R$ on the vertical axis and $\sin\theta\cos\theta$ on the horizontal axis. From part (b), $R = \left(\dfrac{2 v_0^2}{g}\right)\sin\theta\cos\theta$, which has the form $y = m x$ with slope $m = \dfrac{2 v_0^2}{g}$. The speed is $v_0 = \sqrt{\dfrac{g\,m}{2}}$.` },
  { id: "t1-f1cii", type: "frq", ...U, topic: "1.5", set: "t1-s11", part: "(c)(ii)", prompt: r`On a sheet of paper, calculate $\sin\theta\cos\theta$ for each angle in the table. Plot the data on a grid, with the quantities from part (c)(i) on the axes, and draw a best-fit straight line.`,
    rows: [{ name: "Axes and points", earns: r`The axes are labeled with the quantities and units ($R$ in m, and $\sin\theta\cos\theta$ with no units), the scales use more than half of each axis, and the five points are plotted correctly.` }, { name: "Best-fit line", earns: "A straight best-fit line is drawn through the data, passing at or near the origin, with points on both sides of the line." }],
    solution: r`The values of $\sin\theta\cos\theta$ are $0.087$, $0.250$, $0.383$, $0.470$, and $0.500$ for $5^\circ$, $15^\circ$, $25^\circ$, $35^\circ$, and $45^\circ$. The graph has $\sin\theta\cos\theta$ from $0$ to $0.5$ on the horizontal axis and $R$ in meters from $0$ to $4$ on the vertical axis. The five points are $(0.087, 0.65)$, $(0.250, 1.80)$, $(0.383, 2.85)$, $(0.470, 3.40)$, and $(0.500, 3.70)$. The best-fit line is straight, passes near the origin, and rises to about $3.7$ m at $0.5$.` },
  { id: "t1-f1ciii", type: "frq", ...U, topic: "1.5", set: "t1-s11", part: "(c)(iii)", prompt: r`Use the best-fit line to determine the launch speed $v_0$.`,
    rows: [{ name: "Launch speed", earns: r`Calculates the slope from two points on the best-fit line (not data points), about $7.4$ m, and obtains $v_0 \approx 6.0$ m/s (any value from $5.7$ to $6.3$ m/s is accepted), with units.` }],
    solution: r`Take two points on the best-fit line, for example $(0, 0)$ and $(0.50, 3.7)$ m. The slope is $\dfrac{3.7 - 0}{0.50 - 0} = 7.4$ m. Then $v_0 = \sqrt{\dfrac{g \times \text{slope}}{2}} = \sqrt{\dfrac{(9.8)(7.4)}{2}} = 6.0$ m/s.` },
];

export default { forms: [{ id: "t1", name: "Unit 1 Test", group: "Unit 1: Kinematics", items }] };
