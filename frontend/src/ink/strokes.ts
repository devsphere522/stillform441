/* ===================================================
 * STROKES — Turns SVG paths into timed pen moves
 * =================================================== */

export interface Point { x: number; y: number }
export interface Stroke { el: SVGPathElement; length: number; start: Point; end: Point; ease: number[]; cost: number }
/* A move is a stroke being drawn, or the pen lifted from one point to the next */
export type Move = { t0: number; t1: number } & ({ stroke: Stroke } | { from: Point; to: Point });

const CURVE_DRAG = 26; // how much curves slow the pen down

export const gap = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y);
export const clamp = (min: number, max: number, v: number) => Math.min(max, Math.max(min, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);

/* Reads a stroke once: its length, and the share of time needed to reach each
 * point when curves are written slower than straight runs. */
export function measure(el: SVGPathElement): Stroke {
  const length = el.getTotalLength();
  const steps = Math.max(4, Math.ceil(length / 5));
  const pts = Array.from({ length: steps + 1 }, (_, i) => el.getPointAtLength((length * i) / steps));
  const angle = (i: number) => Math.atan2(pts[i + 1].y - pts[i].y, pts[i + 1].x - pts[i].x);
  const drag = pts.slice(1).map((_, i) => {
    if (i === 0) return 1;
    const turn = angle(i) - angle(i - 1);
    return 1 + Math.min(((Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn))) * steps) / length) * CURVE_DRAG, 3);
  });
  // Averaged with the neighbours so the pen speeds up and slows down smoothly
  const ease = [0];
  drag.forEach((_, i) => {
    const near = drag.slice(Math.max(0, i - 3), i + 4);
    ease.push(ease[i] + near.reduce((a, b) => a + b) / near.length);
  });
  const total = ease[steps];
  return { el, length, start: pts[0], end: pts[steps], ease: ease.map((c) => c / total), cost: (total * length) / steps };
}

/* Length drawn after `t` (0–1) of the stroke's time */
export function drawnAt({ ease, length }: Stroke, t: number) {
  if (t >= 1) return length;
  let i = 1;
  while (ease[i] < t) i++;
  return ((i - 1 + (t - ease[i - 1]) / (ease[i] - ease[i - 1])) / (ease.length - 1)) * length;
}

export function reveal({ el, length }: Pick<Stroke, 'el' | 'length'>, drawn: number) {
  el.style.visibility = 'visible';
  el.style.strokeDasharray = `${length} ${length + 1}`;
  el.style.strokeDashoffset = String(length - drawn);
}

/* Back to the plain, fully drawn path */
export function clearStroke(el: SVGPathElement) {
  el.style.visibility = el.style.strokeDasharray = el.style.strokeDashoffset = '';
}

/* Fits strokes, and the lifts between them, into `span` seconds. `liftTime` gives
 * the seconds a lift over a distance should take; 0 keeps the pen down. */
export function schedule(strokes: Stroke[], from: number, span: number, before: Point | null, liftTime: (distance: number) => number) {
  const lifts = strokes.map((s, i) => {
    const prev = i ? strokes[i - 1].end : before;
    return prev ? liftTime(gap(prev, s.start)) : 0;
  });
  const lifted = lifts.reduce((a, b) => a + b, 0);
  const scale = Math.min(1, (span * 0.6) / (lifted || 1)); // always leave time to write
  const perCost = (span - lifted * scale) / strokes.reduce((a, s) => a + s.cost, 0);
  const moves: Move[] = [];
  let t = from;
  strokes.forEach((stroke, i) => {
    if (lifts[i]) moves.push({ t0: t, t1: (t += lifts[i] * scale), from: i ? strokes[i - 1].end : before!, to: stroke.start });
    moves.push({ t0: t, t1: (t += stroke.cost * perCost), stroke });
  });
  return moves;
}

/* Where the pen is on a lift, `p` from 0 to 1: a small arc over the paper */
export function liftAt(from: Point, to: Point, p: number) {
  const e = smooth(p);
  const lift = Math.sin(Math.PI * p);
  return { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e - lift * (8 + gap(from, to) * 0.1), lift };
}

/* Plays moves against a clock. Returns the nib's point, in the strokes' own units. */
export function player(moves: Move[]) {
  let next = 0;
  return (t: number) => {
    while (next < moves.length - 1 && t >= moves[next].t1) {
      const done = moves[next++];
      // Also shows strokes so short that no frame landed inside them
      if ('stroke' in done) reveal(done.stroke, done.stroke.length);
    }
    const move = moves[next];
    const p = clamp(0, 1, (t - move.t0) / (move.t1 - move.t0));
    if (!('stroke' in move)) return { ...liftAt(move.from, move.to, p), el: null };
    const drawn = drawnAt(move.stroke, p);
    reveal(move.stroke, drawn);
    const { x, y } = move.stroke.el.getPointAtLength(drawn);
    return { x, y, lift: 0, el: move.stroke.el };
  };
}
