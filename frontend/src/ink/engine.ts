/* ===================================================
 * INK ENGINE — One pen for the whole page
 * Scrolling draws the thread. Where the thread meets something
 * marked data-ink, it waits while the pen draws that at its own
 * speed, then the pen glides back and the thread goes on.
 * =================================================== */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INK } from '../data/constants';
import { playIntro } from './intro';
import { clamp, clearStroke, gap, liftAt, measure, player, reveal, schedule, smooth, type Point } from './strokes';
import { planThread } from './thread';

gsap.registerPlugin(ScrollTrigger);

const TILT = 30; // degrees from vertical, top pointing up and right
const UPRIGHT = 6; // tilt in the margin of phones and tablets, so the pen isn't resting on the text
const READING = 0.7; // where the nib sits on screen, as a share of its height
const SPREAD = 90; // px of scrolling over which loops and sweeps are spread (at most a tenth of the screen)
/* Seconds each kind of drawing takes (at speed 1) */
const SECONDS: Record<string, number> = { heading: 0.8, name: 0.5, circle: 0.35, icon: 0.4, tick: 0.2, oval: 0.5, heart: 0.8 };

interface Drawing { el: HTMLElement; at: number; done: boolean }
interface Leg { el: SVGPathElement; from: number; length: number; drawn: number }

export function startInk(root: HTMLElement, { skipIntro, still }: { skipIntro: boolean; still: boolean }) {
  const svg = root.querySelector<SVGSVGElement>('.ink-thread')!;
  const drawings: Drawing[] = [...root.querySelectorAll<HTMLElement>('[data-ink]')].map((el) => ({ el, at: Infinity, done: false }));
  let legs: Leg[] = [];
  let total = 0;
  let samples: { y: number; length: number }[] = []; // lowest point reached so far → thread length

  /* ----- Thread ----- */
  const layout = () => {
    svg.setAttribute('viewBox', `0 0 ${root.clientWidth} ${root.clientHeight}`);
    svg.replaceChildren();
    total = 0;
    samples = [];
    let lowest = 0;
    legs = planThread(root).map(({ d, stop }) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      el.setAttribute('d', d);
      svg.append(el);
      const leg = { el, from: total, length: el.getTotalLength(), drawn: -1 };
      const steps = still ? 0 : Math.ceil(leg.length / 8);
      for (let i = 1; i <= steps; i++) {
        const along = (leg.length * i) / steps;
        const { y } = el.getPointAtLength(along);
        if (y > lowest) samples.push({ y: (lowest = y), length: total + along });
      }
      total += leg.length;
      stop.forEach((s) => { drawings.find((x) => x.el === s)!.at = total; });
      return leg;
    });
  };

  if (still) {
    // Reduced motion: everything finished, no pen
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(root);
    return () => { observer.disconnect(); svg.replaceChildren(); };
  }

  const drawThread = (upTo: number) => {
    for (const leg of legs) {
      const drawn = clamp(0, leg.length, upTo - leg.from);
      if (drawn === leg.drawn) continue;
      leg.drawn = drawn;
      reveal(leg, drawn);
      if (drawn === 0) leg.el.style.visibility = 'hidden';
    }
  };
  const threadPoint = (at: number): Point => {
    const leg = legs.find((l) => at <= l.from + l.length) ?? legs[legs.length - 1];
    return leg.el.getPointAtLength(at - leg.from);
  };

  /* Thread length at which the line first gets down to `y` */
  const lengthAtY = (y: number) => {
    let lo = 0, hi = samples.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].y < y) lo = mid + 1; else hi = mid;
    }
    return lo < samples.length ? samples[lo].length : total;
  };
  const wanted = (scrollY: number) => {
    const vh = window.innerHeight;
    const top = root.offsetTop;
    const spread = Math.min(SPREAD, vh * 0.1);
    const reach = ScrollTrigger.maxScroll(window) + vh * READING - top; // lowest the nib can get
    const need = samples[samples.length - 1].y + spread + 2;
    // On phones the pen first rests lower down, clear of the hero's text
    const lower = root.clientWidth < 760 ? 0.24 * (1 - smooth(clamp(0, 1, scrollY / (vh * 0.6)))) : 0;
    let y = scrollY + vh * (READING + lower) - top;
    if (need > reach) y += (need - reach) * smooth(clamp(0, 1, (y - reach + vh) / vh));
    // Averaged over a stretch of page, so loops and sweeps play out instead of jumping
    let sum = 0;
    for (let i = -4; i <= 4; i++) sum += lengthAtY(y + (i / 4) * spread);
    return sum / 9;
  };

  /* ----- Pen ----- */
  const pen = root.querySelector<HTMLElement>('.pen')!;
  const body = pen.querySelector<SVGElement>('.pen__body')!;
  const shadow = pen.querySelector<SVGElement>('.pen__shadow')!;
  const at = { x: 0, y: 0 };
  let vx = 0, speed = 0, lift = 0, moved = false, blur = 0;
  const pose = (p: Point, l: number) => { at.x = p.x; at.y = p.y; lift = l; moved = true; };
  let last = { x: 0, y: 0 };
  const paintPen = (dt: number, time: number) => {
    if (!moved) return;
    const jump = gap(last, at) > window.innerHeight; // the pen was moved on, not dragged along
    const ease = Math.min(1, dt * 12);
    vx += ((jump ? 0 : (at.x - last.x) / dt) - vx) * ease;
    speed += ((jump ? 0 : gap(last, at) / dt) - speed) * ease;
    if (speed < 2) speed = vx = 0;
    last = { ...at };
    const lean = clamp(-6, 6, (vx / 2500) * 6);
    const wobble = Math.sin(time * 9) * 1.2 * Math.min(speed / 500, 1);
    const width = root.clientWidth;
    const margin = width < 760 ? 48 : width * 0.085; // the page's left padding, see .ink-page .container
    const tilt = width > 1080 ? TILT : UPRIGHT + (TILT - UPRIGHT) * smooth(clamp(0, 1, (at.x - margin * 0.7) / margin));
    gsap.set(pen, { x: at.x, y: at.y, rotation: tilt + lean + wobble, scale: 1 + lift * 0.05 });
    const soft = Math.min(speed / 6000, 1);
    gsap.set(shadow, { x: 5 + lift * 14, y: 3 + lift * 8, opacity: 0.3 - lift * 0.14 - soft * 0.1 });
    const b = Math.round(clamp(0, 2, (speed - 2500) / 2000) * 4) / 4;
    if (b !== blur) body.style.filter = (blur = b) ? `blur(${b}px)` : '';
  };

  /* ----- Drawing what the thread meets ----- */
  const finish = (d: Drawing) => {
    d.done = true;
    d.el.classList.add('is-inked');
    d.el.querySelectorAll('path').forEach(clearStroke);
  };
  const toPage = (p: Point, el: SVGElement): Point => {
    const s = (el.ownerSVGElement ?? el) as SVGSVGElement;
    const box = s.getBoundingClientRect();
    const origin = root.getBoundingClientRect();
    const view = s.viewBox.baseVal;
    const shift = Number(/translate\(([\d.]+)/.exec(el.parentElement?.getAttribute('transform') ?? '')?.[1] ?? 0);
    return {
      x: box.left - origin.left + ((p.x + shift - view.x) * box.width) / view.width,
      y: box.top - origin.top + ((p.y - view.y) * box.height) / view.height,
    };
  };

  /* Returns a function that draws up to `t` seconds and says whether it is finished */
  const begin = (d: Drawing) => {
    // Letters sit in one SVG per word, so strokes are timed in pixels on the page
    const paths = [...d.el.querySelectorAll('path')];
    const strokes = paths.map((el) => {
      const s = measure(el);
      return { ...s, start: toPage(s.start, el), end: toPage(s.end, el) };
    });
    const glide = clamp(0.12, 0.2, gap(at, strokes[0].start) / 2500);
    const span = SECONDS[d.el.dataset.ink!] / INK.speed;
    const moves = schedule(strokes, glide, span, null, (px) => (px > 3 ? 0.006 + px / 9000 : 0));
    const play = player(moves);
    const from = { ...at };
    let t = 0;
    return (dt: number) => {
      t += dt;
      if (t < glide) {
        const p = liftAt(from, toPage(paths[0].getPointAtLength(0), paths[0]), t / glide);
        pose(p, p.lift);
        return false;
      }
      const p = play(t);
      pose(p.el ? toPage(p, p.el) : p, p.lift * 0.5);
      return t >= glide + span;
    };
  };

  /* ----- Main loop ----- */
  const scroll = { y: 0 };
  let active: { drawing: Drawing; draw: (dt: number) => boolean } | null = null;
  let back: { from: Point; t: number; span: number } | null = null; // gliding back to the thread
  let parked = false; // resting where the last drawing ended
  const glideFrom = () => { back = { from: { ...at }, t: 0, span: 0.18 }; };
  const restingPoint = () => {
    const path = [...drawings[drawings.length - 1].el.querySelectorAll('path')].pop()!;
    return toPage(path.getPointAtLength(path.getTotalLength()), path);
  };
  let shown = 0;
  let pull = 4; // how fast the thread catches up; gentle for the first stretch
  let live = false;

  const tick = (time: number, delta: number) => {
    const dt = clamp(0.001, 0.05, delta / 1000);
    if (live) {
      const target = wanted(scroll.y);

      // Whatever the visitor has already scrolled past is completed at once
      const waiting = drawings.filter((d) => !d.done && d.at <= target);
      for (const d of waiting) {
        const passed = waiting.some((o) => o.at > d.at + 1) || d.el.getBoundingClientRect().top < window.innerHeight * 0.15;
        if (!passed) continue;
        finish(d);
        if (active?.drawing === d) { active = null; glideFrom(); }
      }

      if (active) {
        const gone = active.drawing.el.getBoundingClientRect().top > window.innerHeight; // scrolled back up
        if (active.draw(dt) || gone) {
          finish(active.drawing);
          active = null;
          const more = drawings.some((d) => !d.done && d.at <= shown + 1);
          if (!more) glideFrom();
        }
      }

      if (!active) {
        const next = drawings.find((d) => !d.done);
        const goal = Math.min(target, next?.at ?? total);
        const step = goal - shown;
        shown = Math.abs(step) < 0.5 || Math.abs(step) > window.innerHeight * 4 ? goal : shown + step * (1 - Math.exp(-dt * pull));
        if (Math.abs(goal - shown) < 40) pull = 22;
        // At the very end the pen rests on the last drawing instead of the thread
        const end = !next && goal >= total - 1 && shown >= total - 1;
        if (end !== parked) { parked = end; glideFrom(); }
        const tip = parked ? restingPoint() : threadPoint(shown);
        if (back) {
          back.t += dt;
          const p = liftAt(back.from, tip, Math.min(1, back.t / back.span));
          pose(p, p.lift);
          if (back.t >= back.span) back = null;
        } else {
          pose(tip, 0);
        }
        if (next && target >= next.at && next.at - shown < 1) {
          shown = next.at;
          back = null;
          active = { drawing: next, draw: begin(next) };
        }
      }
      drawThread(shown);
    }
    paintPen(dt, time);
  };

  /* ----- Start ----- */
  root.classList.add('ink-page--live');
  layout();
  drawThread(0);
  gsap.set(pen, { autoAlpha: 1 });
  const trigger = gsap.to(scroll, {
    y: () => ScrollTrigger.maxScroll(window),
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.6, invalidateOnRefresh: true },
  });
  gsap.ticker.add(tick);

  const takeOver = () => {
    live = true;
    glideFrom();
  };
  let stopIntro = () => {};
  if (skipIntro) {
    pose(threadPoint(0), 0);
    takeOver();
  } else {
    stopIntro = playIntro(root.querySelector<HTMLElement>('.ink-hero')!, pose, takeOver);
  }

  // The page changed size: plan the thread again and pick up where the visitor is
  let timer = 0;
  let size = `${root.clientWidth}x${root.clientHeight}`;
  const observer = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      const now = `${root.clientWidth}x${root.clientHeight}`;
      if (now === size) return;
      size = now;
      ScrollTrigger.refresh();
      layout();
      shown = live ? Math.min(wanted(scroll.y), drawings.find((d) => !d.done)?.at ?? total) : 0;
      drawThread(shown);
    }, 120);
  });
  observer.observe(root);

  return () => {
    clearTimeout(timer);
    observer.disconnect();
    gsap.ticker.remove(tick);
    trigger.scrollTrigger?.kill();
    trigger.kill();
    stopIntro();
    svg.replaceChildren();
    drawings.forEach((d) => { finish(d); d.el.classList.remove('is-inked'); });
    gsap.set([pen, shadow], { clearProps: 'all' });
    body.style.filter = '';
    root.classList.remove('ink-page--live');
  };
}
