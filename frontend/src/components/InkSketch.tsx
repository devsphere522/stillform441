/* ===================================================
 * INK SKETCH — Small drawings the pen makes along the way
 * Each path is one stroke, listed in drawing order.
 * =================================================== */

const SKETCHES = {
  // Around a step number
  circle: { size: [72, 72], paths: ['M44 7C24 2 6 16 6 37C6 56 21 67 38 66C56 65 67 51 66 34C65 17 52 6 34 8'] },
  // On a card's corner
  tick: { size: [40, 40], paths: ['M5 22C9 25 13 30 15 35C20 23 27 12 37 4'] },
  // Around the main button; stretches with it
  oval: { size: [240, 90], paths: ['M10 50C6 20 60 6 124 6C190 6 234 22 233 46C232 72 178 85 116 84C54 83 8 72 9 44C10 30 24 20 42 15'] },
  // From the button up to a heart beside the heading
  heart: {
    size: [200, 190],
    paths: ['M2 176C44 192 84 188 92 160C97 136 68 132 66 154C65 182 132 184 158 142C168 124 172 106 169 86C158 68 138 58 140 40C142 24 160 24 168 40C174 22 195 24 196 42C196 60 179 72 170 87'],
  },
  chat: { size: [64, 64], paths: ['M22 47C11 45 5 38 6 28C7 15 18 9 33 9C48 9 58 16 58 28C58 41 47 48 31 47L17 57C19 53 20 50 20 46', 'M22 28L22.5 28.6', 'M32 28L32.5 28.6', 'M42 28L42.5 28.6'] },
  pencil: { size: [64, 64], paths: ['M9 55L13 40L44 9C48 5 59 15 55 20L24 51L9 55', 'M13 40C18 41 23 46 24 51', 'M38 15L49 26'] },
  palette: { size: [64, 64], paths: ['M33 8C16 8 6 19 6 32C6 46 17 56 30 56C38 56 36 49 34 45C32 40 36 37 42 38C51 39 58 36 58 28C58 16 47 8 33 8', 'M18 31C16 28 20 25 22 28C23 31 20 33 18 31', 'M28 20C26 17 30 14 32 17C33 20 30 22 28 20', 'M43 22C41 19 45 16 47 19C48 22 45 24 43 22'] },
  laptop: { size: [64, 64], paths: ['M12 43L12 16C12 13 13 12 16 12L48 12C51 12 52 13 52 16L52 43', 'M4 44L60 44C60 49 58 51 54 51L10 51C6 51 4 49 4 44', 'M26 22L20 28L26 34', 'M38 22L44 28L38 34', 'M34 20L30 36'] },
  rocket: { size: [64, 64], paths: ['M22 40C22 26 32 12 54 9C52 31 38 41 24 42L22 40', 'M24 29C16 28 11 33 9 40L20 38', 'M35 40C36 48 31 53 24 55L26 44', 'M36 25C33 21 39 16 43 20C46 25 40 29 36 25', 'M17 45C12 47 10 51 9 56C14 55 18 53 20 48'] },
};

export type Sketch = keyof typeof SKETCHES;

/* `kind` sets how long the pen takes; every icon counts as 'icon' */
export default function InkSketch({ name, className = '' }: { name: Sketch; className?: string }) {
  const { size: [w, h], paths } = SKETCHES[name];
  const kind = ['circle', 'tick', 'oval', 'heart'].includes(name) ? name : 'icon';
  return (
    <svg className={`ink-sketch ${className}`} data-ink={kind} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
