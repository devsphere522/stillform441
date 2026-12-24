# Your lettering

The two SVGs here are placeholders. `word.svg` is based on the Pinyon Script font
(SIL Open Font License). Replace both files with your own, keeping the names.

Use the same artboard for both, so the `viewBox` is identical.

## word.svg: the filled word

1. Write the word large, scan it, and trace it in Illustrator, Figma or Inkscape.
2. Outline everything: filled shapes only, no strokes, no transforms.
3. Include the "t" crossbar, the "i" dot, and the ink dot at the start.
   Leave out the flourish.

## strokes.svg: the path the nib follows

1. Put `word.svg` on a locked layer and draw over it with the Pen tool.
2. Follow the middle of each stroke, in the direction you would write it.
3. Set each stroke's width just wider than the ink it covers: about 30 for thick
   downstrokes and 12 for hairlines on a 1240-wide artboard. Use butt caps.
4. Start a new path wherever the width changes, or where a line crosses or loops
   back over itself. If a path starts where the last one ended, the pen stays
   down. Any gap over 4 units becomes a pen lift.
5. Only use `<path>` elements, with no transforms, and name each one in writing order:
   - `01-p-stem`, `02-p-bowl`, … for the letters
   - a name containing `cross` for the "t" bar, e.g. `31-t-cross`
   - a name containing `dot` for the "i" dot
   - a name containing `flourish` for the underline

## letters.json: section headings

Centrelines of the Caveat font's letters (SIL Open Font License), traced so the pen
can write any heading. You don't need to change it: edit the heading text in the
page and it is written automatically. Letters, digits and common punctuation are
included; accented letters use their base letter.
