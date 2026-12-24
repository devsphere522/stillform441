/* ===================================================
 * THREAD — Plans the hand-drawn line down the page
 * Reads where the headings, steps and cards are and strings a
 * line past them: down the left margin, across the gaps between
 * sections, never through the text.
 * =================================================== */

import { clamp, smooth, type Point } from './strokes';

export interface Leg { d: string; stop: HTMLElement[] } // `stop`: what the pen draws at the end of the leg

/* Smooth curve through points (Catmull-Rom), split into legs at `cuts` */
function curve(pts: Point[], cuts: { at: number; stop: HTMLElement[] }[]): Leg[] {
  const f = (v: number) => v.toFixed(1);
  const tangent = (i: number): Point => {
    const a = pts[Math.max(i - 1, 0)], b = pts[i], c = pts[Math.min(i + 1, pts.length - 1)];
    const u = Math.hypot(b.x - a.x, b.y - a.y) || 1, v = Math.hypot(c.x - b.x, c.y - b.y) || 1;
    // Weighted by distance, so uneven spacing doesn't cause overshoots
    return {
      x: (((b.x - a.x) / u) * v + ((c.x - b.x) / v) * u) / (u + v),
      y: (((b.y - a.y) / u) * v + ((c.y - b.y) / v) * u) / (u + v),
    };
  };
  let from = 0;
  return cuts.map(({ at, stop }) => {
    let d = `M${f(pts[from].x)} ${f(pts[from].y)}`;
    for (let i = from; i < at; i++) {
      const a = pts[i], b = pts[i + 1], s = tangent(i), e = tangent(i + 1), k = Math.hypot(b.x - a.x, b.y - a.y) / 3;
      d += `C${f(a.x + s.x * k)} ${f(a.y + s.y * k)} ${f(b.x - e.x * k)} ${f(b.y - e.y * k)} ${f(b.x)} ${f(b.y)}`;
    }
    from = at;
    return { d, stop };
  });
}

export function planThread(root: HTMLElement): Leg[] {
  const origin = root.getBoundingClientRect();
  const box = (el: Element) => {
    const r = el.getBoundingClientRect();
    const left = r.left - origin.left, top = r.top - origin.top;
    return { left, top, right: left + r.width, bottom: top + r.height, cx: left + r.width / 2, cy: top + r.height / 2 };
  };
  const width = origin.width;
  const pts: Point[] = [];
  const cuts: { at: number; stop: HTMLElement[] }[] = [];
  const go = (...p: [number, number][]) => p.forEach(([x, y]) => pts.push({ x, y }));
  const stop = (...els: HTMLElement[]) => {
    const last = cuts[cuts.length - 1];
    if (last?.at === pts.length - 1) last.stop.push(...els);
    else cuts.push({ at: pts.length - 1, stop: els });
  };
  /* From the last point to (x, y), swinging out sideways by `out`, with one round
   * loop of radius `r` halfway: a circle added to the path, eased in and out. */
  const swing = (x: number, y: number, out: number, r: number) => {
    const from = pts[pts.length - 1];
    for (let i = 1; i <= 80; i++) {
      const t = i / 80;
      const turn = smooth(clamp(0, 1, (t - 0.41) / 0.18)) * Math.PI * 2;
      go([
        from.x + (x - from.x) * smooth(t) + Math.sin(Math.PI * t) ** 1.5 * out - Math.sign(out) * r * (1 - Math.cos(turn)),
        from.y + (y - from.y) * t + r * Math.sin(turn),
      ]);
    }
  };

  // The margin lane, left of the text
  const container = root.querySelector('.container')!;
  const text = box(container).left + parseFloat(getComputedStyle(container).paddingLeft);
  const room = Math.min(text * 0.45, 64);
  const lane = text - room;
  const small = width < 760;

  /* From wherever the line is, wander down the margin to `y` */
  const down = (y: number) => {
    const from = pts[pts.length - 1].y;
    const n = Math.floor((y - from) / 340);
    for (let i = 1; i <= n; i++) go([lane + (i % 2 ? -1 : 1) * room * 0.16, from + ((y - from) * i) / (n + 1)]);
  };

  // Hero: from the ink dot where the big word begins, down its left side, one loop
  const art = root.querySelector<SVGSVGElement>('.ink-hero__art > svg')!;
  const word = box(art);
  const view = art.viewBox.baseVal;
  const dot = { x: word.left + ((78 - view.x) * (word.right - word.left)) / view.width, y: word.top + ((226 - view.y) * (word.bottom - word.top)) / view.height };
  const heroBottom = box(root.querySelector('.ink-hero')!).bottom;
  const fall = small ? lane : Math.max(word.left - 150, lane);
  go([dot.x, dot.y], [(dot.x + fall) / 2, dot.y + 12], [fall + 4, word.bottom - 60], [fall, word.bottom]);
  swing(fall + 6, heroBottom - (small ? 0 : 110), small ? 4 : -14, small ? 0 : 26); // no room for a loop on phones

  let end = pts[pts.length - 1].y; // bottom of the last block passed
  let turn = 0;

  const drawn = [...root.querySelectorAll<HTMLElement>('[data-ink]')];
  const kind = (el?: HTMLElement) => el?.dataset.ink;
  const steps = drawn.filter((el) => kind(el) === 'circle');
  const ticks = drawn.filter((el) => kind(el) === 'tick');

  drawn.forEach((el) => {
    const b = box(el);
    switch (kind(el)) {
      case 'heading': {
        if (el.closest('[data-ink-center]')) {
          // Closing line: come in from the left of the centred text
          const side = small ? 12 : Math.max(b.left - 30, lane + 6);
          down(b.top - 180);
          go([lane, b.top - 150], [(lane + side) / 2, b.top - 60], [side - (small ? 2 : 40), b.top + 20], [side - 4, b.top + 34]);
          stop(el);
          end = b.bottom;
          return;
        }
        // Every other gap between sections gets a wide swing with a loop in it
        const space = b.top - end;
        const last = pts[pts.length - 1];
        if (space > 200 && last.y < end + 20) {
          if (last.y < end - 5) {
            down(end + 10);
            go([lane, end + 10]);
          }
          swing(lane + room * 0.3, b.top - 60, width * (turn++ % 2 ? 0.3 : 0.44), small ? 12 : 30);
        }
        // The bracket-like swoop, with a small curl back into the margin
        go([lane - room * 0.2, b.top - 18], [lane - room * 0.3, b.top + 22], [lane + room * 0.1, b.top + 50], [text - room * 0.32, b.top + 40]);
        stop(el);
        go([text - room * (small ? 0.4 : 0.24), b.top + 18], [text - room * 0.6, b.top + 6], [lane - room * 0.05, b.top + 34], [lane - room * 0.16, b.top + 90]);
        end = box(el.closest('.container')!).bottom - parseFloat(getComputedStyle(el.closest('.container')!).paddingBottom);
        return;
      }
      case 'circle': {
        // Arrive on top of the circle, then leave round its outer side
        const step = el.closest('li')!;
        const s = box(step);
        const at = steps.indexOf(el);
        if (at === 0) { down(b.top - 40); go([lane + room * 0.1, b.top - 44]); }
        go([b.cx - 26, b.top - 24], [b.cx, b.top - 3]);
        stop(el, ...step.querySelectorAll<HTMLElement>('[data-ink]:not([data-ink="circle"])'));
        const outside = s.left - room * 0.75;
        go([b.left - 6, b.top + 8], [outside, b.cy + 20], [outside - 4, (b.cy + s.bottom) / 2 + 10], [outside + 14, s.bottom - 8]);
        const next = steps[at + 1];
        if (next) {
          const n = box(next);
          if (Math.abs(n.left - b.left) > 100) {
            const to = n.cx - outside;
            go([outside + to * 0.32, s.bottom + (n.top - s.bottom) * 0.42], [outside + to * 0.7, s.bottom + (n.top - s.bottom) * 0.38]);
          }
        }
        end = s.bottom;
        return;
      }
      case 'tick': {
        const at = ticks.indexOf(el);
        const card = box(el.closest('li')!);
        const row = Math.abs(box(ticks[0].closest('li')!).top - box(ticks[ticks.length - 1].closest('li')!).top) < 40;
        if (at === 0 || !row) {
          down(card.top - 20);
          go([lane - room * 0.1, card.top - 14], [lane + room * 0.12, card.top + 24]);
        }
        stop(el);
        if (at === ticks.length - 1) {
          // Slip behind the cards and come out from under the last one
          const first = row ? box(ticks[0].closest('li')!) : card;
          go([first.left + 40, first.top + 110]);
          if (row) go([width / 2, card.cy - 30]);
          go([card.cx - 30, card.cy + 40], [card.cx + 10, card.bottom - 40], [card.cx - 10, card.bottom + 30]);
          const space = small ? 40 : 90;
          go([text + (card.cx - text) * 0.6, card.bottom + space], [lane + room * 0.6, card.bottom + space + 40]);
          end = card.bottom + space + 40;
        }
        return;
      }
      case 'oval': {
        // Down past the paragraph under the closing line, not through it
        const p = box(el.closest('section')!.querySelector('p')!);
        const side = Math.max(p.left - (small ? 10 : 44), 8);
        go([side, p.top - 6], [side + 4, p.bottom], [(side + b.left) / 2, b.cy + 14], [b.left + 2, b.cy]);
        stop(el);
        return;
      }
      case 'heart': // starts where the oval ends
        stop(el);
    }
  });

  return curve(...withGallery(pts, cuts, root, box, width));
}

/* The dark 3D gallery covers the line: dip under its top edge, come out below it */
function withGallery(
  pts: Point[], cuts: { at: number; stop: HTMLElement[] }[], root: HTMLElement,
  box: (el: Element) => { top: number; bottom: number }, width: number,
): [Point[], { at: number; stop: HTMLElement[] }[]] {
  const gallery = root.querySelector('.exhibition');
  if (!gallery) return [pts, cuts];
  const { top, bottom } = box(gallery);
  const inside = pts.findIndex((p) => p.y > top - 20);
  if (inside < 0) return [pts, cuts];
  let after = inside;
  while (after < pts.length && pts[after].y < bottom + 20) after++;
  // A stop inside the hidden stretch would never be reached in view: there are none
  const pass = [{ x: width * 0.42, y: top - 24 }, { x: width * 0.5, y: top + 90 }, { x: width * 0.5, y: bottom - 90 }, { x: width * 0.44, y: bottom + 40 }];
  const shift = pass.length - (after - inside);
  return [
    [...pts.slice(0, inside), ...pass, ...pts.slice(after)],
    cuts.map((c) => (c.at >= after ? { ...c, at: c.at + shift } : c)),
  ];
}
