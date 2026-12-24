/* ===================================================
 * PEN — The one fountain pen on the page
 * A zero-size anchor whose origin is the nib tip: move the
 * anchor to a point and the nib touches that point.
 * =================================================== */

/* The pen points straight up here, nib tip at (0, 0); ink/engine.ts tilts it */
const OUTLINE = 'M0 0C-3 -9 -7 -22 -7 -34L-7.5 -40L-8.5 -82L-10 -92L-10 -290Q-10 -302 0 -302Q10 -302 10 -290L10 -92L8.5 -82L7.5 -40L7 -34C7 -22 3 -9 0 0Z';

export default function Pen() {
  return (
    <div className="pen" aria-hidden="true">
      <svg className="pen__shadow" viewBox="-20 -302 40 302">
        <path d={OUTLINE} />
      </svg>
      <svg className="pen__body" viewBox="-20 -302 40 302">
        <defs>
          <linearGradient id="pen-barrel">
            <stop offset="0" stopColor="#0b1030" />
            <stop offset="0.28" stopColor="#4a5699" />
            <stop offset="0.42" stopColor="#1b2456" />
            <stop offset="1" stopColor="#070a1f" />
          </linearGradient>
          <linearGradient id="pen-silver">
            <stop offset="0" stopColor="#7d828c" />
            <stop offset="0.3" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#b4b9c2" />
            <stop offset="1" stopColor="#5f646e" />
          </linearGradient>
        </defs>
        {/* Nib, with its slit and breather hole */}
        <path d="M0 0C-3 -9 -7 -22 -7 -34L-6 -42H6L7 -34C7 -22 3 -9 0 0Z" fill="url(#pen-silver)" />
        <path d="M0 -1V-25" stroke="#2b2f3a" strokeWidth="0.7" />
        <circle cy="-26" r="1.7" fill="#2b2f3a" />
        {/* Grip, silver band, barrel, end cap */}
        <path d="M-7.5 -40L-8.5 -82H8.5L7.5 -40Q0 -36 -7.5 -40Z" fill="url(#pen-barrel)" />
        <path d="M-8.5 -82L-10 -92H10L8.5 -82Z" fill="url(#pen-silver)" />
        <path d="M-10 -92V-290Q-10 -302 0 -302Q10 -302 10 -290V-92Z" fill="url(#pen-barrel)" />
        <path d="M-10 -168H10V-171H-10ZM-10 -284H10V-287H-10Z" fill="url(#pen-silver)" />
      </svg>
    </div>
  );
}
