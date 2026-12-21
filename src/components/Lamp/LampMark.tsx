import React from 'react';

// "The Lamp" mark from AACR's "The Lamp logo and page concepts" (December 2026): an oil lamp
// outlined in `ink`, its flame a DNA helix in `glow` (AACR Green).
const FLAME_STRAND_A =
  'M104.0 72 L105.7 71 L107.4 70 L109.0 69 L110.5 68 L111.9 67 L113.1 66 L114.1 65 L114.9 64 L115.5 63 L115.9 62 L116.0 61 L115.9 60 L115.5 59 L114.9 58 L114.1 57 L113.1 56 L111.9 55 L110.5 54 M97.5 46 L96.1 45 L94.9 44 L93.9 43 L93.1 42 L92.5 41 L92.1 40 L92.0 39 L92.1 38 L92.5 37 L93.1 36 L93.9 35 L94.9 34 L96.1 33 L97.5 32 L99.0 31 L100.6 30 L102.3 29 L104.0 28 L105.7 27 L107.4 26 L109.0 25 L110.5 24 L111.9 23 L113.1 22 L114.1 21 L114.9 20 L115.5 19 L115.9 18 L116.0 17 L115.9 16 L115.5 15 L114.9 14 L114.1 13 L113.1 12';
const FLAME_STRAND_B =
  'M104.0 72 L102.3 71 L100.6 70 L99.0 69 L97.5 68 L96.1 67 L94.9 66 L93.9 65 L93.1 64 L92.5 63 L92.1 62 L92.0 61 L92.1 60 L92.5 59 L93.1 58 L93.9 57 L94.9 56 L96.1 55 L97.5 54 L99.0 53 L100.6 52 L102.3 51 L104.0 50 L105.7 49 L107.4 48 L109.0 47 L110.5 46 L111.9 45 L113.1 44 L114.1 43 L114.9 42 L115.5 41 L115.9 40 L116.0 39 L115.9 38 L115.5 37 L114.9 36 L114.1 35 L113.1 34 L111.9 33 L110.5 32 M97.5 24 L96.1 23 L94.9 22 L93.9 21 L93.1 20 L92.5 19 L92.1 18 L92.0 17 L92.1 16 L92.5 15 L93.1 14 L93.9 13 L94.9 12';
const FLAME_RUNGS =
  'M95.5 66.5 H112.5 M92.0 61.0 H116.0 M95.5 55.5 H112.5 M95.5 44.5 H112.5 M92.0 39.0 H116.0 M95.5 33.5 H112.5 M95.5 22.5 H112.5 M92.0 17.0 H116.0';

interface LampMarkProps {
  size?: number;
  ink?: string;
  glow?: string;
  className?: string;
}

const LampMark = ({
  size = 64,
  ink = '#FFFFFF',
  glow = '#50B848',
  className,
}: LampMarkProps) => (
  <svg
    viewBox="0 0 128 128"
    width={size}
    height={size}
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <g
      fill="none"
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g stroke={ink}>
        <path d="M104 76 C92 84, 84 106, 58 106 C40 106, 26 100, 24 90 C40 88, 60 88, 74 84 C86 80, 94 76, 104 76 Z" />
        <path d="M38 88 C40 76, 58 76, 60 87" />
        <path d="M25 92 C10 92, 8 76, 20 74 C28 73, 30 80, 26 84" />
        <path d="M50 106 L46 116 H70 L66 106" />
      </g>
      <g stroke={glow}>
        <path d={FLAME_STRAND_A} />
        <path d={FLAME_STRAND_B} />
        <path strokeWidth={3} d={FLAME_RUNGS} />
      </g>
    </g>
  </svg>
);

export default LampMark;
