/* ===================================================
 * EXHIBITION GALLERY — Scroll-driven walk through a dark 3D room
 * The stage stays pinned while scrolling moves a camera forward
 * past framed photographs hung at different depths.
 * Visitors who ask for reduced motion get a plain image grid.
 * =================================================== */

import { useRef, useState } from 'react';
import {
  motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import Img from './Img';

/* `link` is optional: the page the photograph opens */
export interface GalleryItem { id: number; src: string; title: string; category: string; link?: string }

const DEPTH = 1400; // px between two artworks (the stage's perspective is 1200px)
const HANG = [ // where each artwork hangs: x in vw, y in svh
  { x: 26, y: 0 },
  { x: -26, y: -6 },
  { x: 24, y: 4 },
  { x: -28, y: -3 },
];
const FOLLOW = 0.6; // how far the camera turns its path towards each artwork

const hang = (i: number) => HANG[i % HANG.length];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* `camera` is the viewer's position, in artworks: 0 = at the first, 1 = at the second… */
function Artwork({ item, index, count, camera, active }: {
  item: GalleryItem; index: number; count: number; camera: MotionValue<number>; active: boolean;
}) {
  // Distance still to walk: 0 = in front of the viewer, below 0 = walked past
  const distance = useTransform(camera, (c) => index - c);

  const transform = useTransform(camera, (c) => {
    const from = Math.min(Math.max(Math.floor(c), 0), count - 1);
    const to = Math.min(from + 1, count - 1);
    const x = hang(index).x - FOLLOW * mix(hang(from).x, hang(to).x, c - from);
    const y = hang(index).y - FOLLOW * mix(hang(from).y, hang(to).y, c - from);
    const d = Math.max(index - c, -0.75); // never reaches the viewer's eye
    const turn = -Math.sign(hang(index).x) * Math.min(Math.abs(d), 2) * 9;
    return `translate3d(calc(${x}vw * var(--spread)), calc(${y}svh - ${d} * var(--lift)), ${-d * DEPTH}px) rotateY(${turn}deg)`;
  });
  const opacity = useTransform(distance, [-0.6, -0.2, 0, 1, 2, 3], [0, 1, 1, 0.9, 0.6, 0]);
  const visibility = useTransform(distance, (d) => (d <= -0.6 || d >= 3 ? 'hidden' : 'visible'));
  const filter = useTransform(distance, [-0.6, 0, 1, 2], [
    'blur(8px) brightness(0.7)', 'blur(0px) brightness(1)', 'blur(5px) brightness(0.45)', 'blur(12px) brightness(0.28)',
  ]);
  const captionOpacity = useTransform(distance, [-0.3, -0.08, 0.08, 0.3], [0, 1, 1, 0]);
  const captionY = useTransform(distance, [-0.3, 0.3], [-36, 36]);

  const image = <Img src={item.src} alt={item.title.trim()} sizes="(max-width: 760px) 84vw, (orientation: portrait) 84vw, 54vw" />;

  return (
    <figure className="exhibit">
      <motion.div className="exhibit__frame" style={{ transform, opacity, visibility, filter, zIndex: count - index }}>
        {/* Only the artwork in front of the viewer can be opened */}
        {item.link ? <Link to={item.link} inert={!active}>{image}</Link> : image}
      </motion.div>
      <motion.figcaption
        className={`exhibit__caption ${hang(index).x < 0 ? 'exhibit__caption--right' : ''}`}
        style={{ opacity: captionOpacity, y: captionY }}
      >
        <span className="exhibit__label">{item.category}</span>
        <h3 className="exhibit__title">{item.title.trim()}</h3>
      </motion.figcaption>
    </figure>
  );
}

function Walk({ items }: { items: GalleryItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const last = items.length - 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Slows down at each artwork and speeds up between them, without snapping
  const target = useTransform(scrollYProgress, (p) => {
    const at = Math.floor(p * last);
    const t = p * last - at;
    return at + t * t * (3 - 2 * t);
  });
  const camera = useSpring(target, { stiffness: 70, damping: 22 });
  useMotionValueEvent(camera, 'change', (c) => setActive(Math.min(Math.max(Math.round(c), 0), last)));

  const walkTo = (i: number) => {
    const el = ref.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / last) * (el.offsetHeight - window.innerHeight) });
  };

  return (
    <div ref={ref} className="exhibition" style={{ height: `${100 + last * 130}svh` }}>
      <div className="exhibition__stage">
        {items.map((item, i) => (
          <Artwork key={item.src} item={item} index={i} count={items.length} camera={camera} active={i === active} />
        ))}
        {last > 0 && (
          <nav className="exhibition__rail" aria-label="Gallery">
            {items.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => walkTo(i)}
                aria-label={`Go to ${item.title.trim()}`}
                aria-current={i === active ? 'true' : undefined}
              >
                {String(i + 1).padStart(2, '0')}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}

function StaticGrid({ items }: { items: GalleryItem[] }) {
  const single = items.length === 1;
  return (
    <div className="container">
      <div className={`gallery ${single ? 'gallery--single' : ''}`}>
        {items.map((item) => {
          const image = <Img src={item.src} alt={item.title.trim()} sizes={single ? '100vw' : '(max-width: 760px) 100vw, 50vw'} />;
          return (
            <figure key={item.src}>
              <div className="gallery__frame">{item.link ? <Link to={item.link}>{image}</Link> : image}</div>
              <figcaption>
                <span className="gallery__title">{item.title.trim()}</span>
                <span className="mono">{item.category}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

export default function ExhibitionGallery({ items }: { items: GalleryItem[] }) {
  return useReducedMotion() ? <StaticGrid items={items} /> : <Walk items={items} />;
}
