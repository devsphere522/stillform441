/* ===================================================
 * INK TEXT — Text the pen can write, stroke by stroke
 * letters.json holds the centreline of every Caveat letter, on a
 * 100-unit em with the baseline at 0: [width, stroke, stroke…]
 * Screen readers and search engines get the real text.
 * =================================================== */

import letters from '../assets/handwriting/letters.json';

const LETTERS = letters as unknown as Record<string, [number, ...string[]]>;

function Word({ word }: { word: string }) {
  let x = 0;
  const glyphs = [...word].map((ch, i) => {
    // A letter outside the set (e.g. an accent) falls back to its base letter
    const [width, ...strokes] = LETTERS[ch] ?? LETTERS[ch.normalize('NFD')[0]] ?? [25];
    const glyph = <g key={i} transform={`translate(${x} 0)`}>{strokes.map((d) => <path key={d} d={d} />)}</g>;
    x += width;
    return glyph;
  });
  return <svg viewBox={`0 -95 ${x} 135`} style={{ width: `${x / 100}em` }}>{glyphs}</svg>;
}

interface InkTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  id?: string;
  /** 'name' is a short title inside a section, written faster */
  kind?: 'heading' | 'name';
}

export default function InkText({ text, as: Tag = 'h2', className = '', id, kind = 'heading' }: InkTextProps) {
  return (
    <Tag className={`ink-text ${className}`} id={id}>
      <span className="sr-only">{text}</span>
      <span data-ink={kind} aria-hidden="true">
        {text.split(' ').map((word, i) => <Word key={i} word={word} />)}
      </span>
    </Tag>
  );
}
