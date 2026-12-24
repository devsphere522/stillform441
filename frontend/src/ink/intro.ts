/* ===================================================
 * INTRO — The pen writes the big word in the hero
 * =================================================== */

import gsap from 'gsap';
import { INK } from '../data/constants';
import { clearStroke, measure, player, schedule, type Move, type Point } from './strokes';

/* When each part of the word is written, in seconds (at speed 1) */
const PARTS = [
  { from: 0, to: 1.1, has: (id: string) => !/cross|dot|flourish/.test(id) },
  { from: 1.1, to: 1.4, has: (id: string) => id.includes('cross') },
  { from: 1.4, to: 1.6, has: (id: string) => id.includes('dot') },
  { from: 1.6, to: 2, has: (id: string) => id.includes('flourish') },
];
const WRITTEN = 2;

/* `pose` puts the nib on a point given in page pixels; `done` hands the pen on */
export function playIntro(hero: HTMLElement, pose: (p: Point, lift: number) => void, done: () => void) {
  const svg = hero.querySelector<SVGSVGElement>('.ink-hero__art > svg')!;
  const word = hero.querySelector('[data-word]')!;
  const els = [...hero.querySelectorAll<SVGPathElement>('[data-stroke]')];
  const nav = document.querySelector('.nav');
  const page = hero.offsetParent!;
  const view = svg.viewBox.baseVal;

  const moves: Move[] = [];
  let pen: Point | null = null;
  for (const part of PARTS) {
    const strokes = els.filter((el) => part.has(el.dataset.stroke!)).map(measure);
    if (!strokes.length) continue;
    // Strokes that continue where the last one ended need no lift
    moves.push(...schedule(strokes, part.from, part.to - part.from, pen, (d) => (d > 4 ? gsap.utils.clamp(0.08, 0.15, d / 3000) : 0)));
    pen = strokes[strokes.length - 1].end;
  }
  const play = player(moves);
  const render = (t: number) => {
    const at = play(t);
    const box = svg.getBoundingClientRect();
    const origin = page.getBoundingClientRect();
    const scale = box.width / view.width;
    pose({ x: box.left - origin.left + (at.x - view.x) * scale, y: box.top - origin.top + (at.y - view.y) * scale }, at.lift);
  };

  let stopped = false;
  const ctx = gsap.context(() => {
    gsap.set(els, { visibility: 'hidden' });
    gsap.set(['.ink-hero__greeting', '.ink-hero__fade', nav], { autoAlpha: 0 });
    const clock = { t: 0 };
    const rise = { y: 0, autoAlpha: 1, duration: 0.35, ease: 'power2.out', clearProps: 'all' };
    const tl = gsap.timeline({ paused: true });
    tl.to('.ink-hero__greeting', { autoAlpha: 1, duration: 0.4 }, 0)
      .to(clock, { t: WRITTEN, duration: WRITTEN, ease: 'none', onUpdate: () => render(clock.t) }, 0)
      // Written: drop the mask so the finished word is the plain shape
      .call(() => { word.removeAttribute('mask'); done(); }, undefined, WRITTEN)
      .fromTo(nav, { y: 8 }, rise, WRITTEN)
      .fromTo('.ink-hero__fade', { y: 8 }, { ...rise, stagger: 0.075 }, WRITTEN + 0.075);
    tl.timeScale(INK.speed);
    render(0);

    // Start once the greeting's font is in, but never wait long for a slow network
    Promise.race([
      document.fonts.load('1rem Caveat').catch(() => {}),
      new Promise((r) => setTimeout(r, 1500)),
    ]).then(() => { if (!stopped) tl.play(); });

    // Scrolling on before the word is finished completes it
    const skip = () => { if (window.scrollY > window.innerHeight * 0.25) { window.removeEventListener('scroll', skip); tl.progress(1); } };
    window.addEventListener('scroll', skip, { passive: true });
    return () => window.removeEventListener('scroll', skip);
  }, hero);

  return () => {
    stopped = true;
    ctx.revert();
    els.forEach(clearStroke);
    word.setAttribute('mask', 'url(#ink-mask)');
  };
}
