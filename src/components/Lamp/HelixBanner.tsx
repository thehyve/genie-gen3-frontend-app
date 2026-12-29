import React from 'react';

// The landing page's banner from AACR's concept: a DNA double helix, green and blue strands
// widening to the right, the rungs turning gold at the end. Computed here instead of the
// concept's 300 hard-coded points: centre line y=130, period 420, amplitude 39.5 + 0.0269·x.
const GREEN = '#50B848';
const BLUE = '#00A4E4';
const GOLD = '#FFC425';

const centre = 130;
const period = 420;
const amplitude = (x: number) => 39.54 + 0.0269 * x;
const offset = (x: number) =>
  amplitude(x) * Math.sin((2 * Math.PI * x) / period);
const r1 = (n: number) => Math.round(n * 10) / 10;

const strand = (sign: 1 | -1) => {
  const points: string[] = [];
  for (let x = -10; x <= 1210; x += 10) {
    points.push(`${points.length ? 'L' : 'M'}${x} ${r1(centre + sign * offset(x))}`);
  }
  return points.join(' ');
};

const rungs: Array<{ x: number; y1: number; y2: number; gold: boolean }> = [];
for (let x = 40; x <= 1180; x += 30) {
  // leave out a rung where the strands cross: it would be a dot
  if (Math.abs(offset(x)) < 7) continue;
  rungs.push({
    x,
    y1: r1(centre + offset(x)),
    y2: r1(centre - offset(x)),
    gold: x >= 910,
  });
}

const STRAND_GREEN = strand(1);
const STRAND_BLUE = strand(-1);

interface HelixBannerProps {
  className?: string;
}

const HelixBanner = ({ className }: HelixBannerProps) => (
  <svg
    viewBox="0 0 1200 260"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Illustration of a DNA double helix in green and blue, brightening to gold at one end"
    className={className}
  >
    <g fill="none" strokeWidth={2} strokeLinecap="round">
      {rungs.map(({ x, y1, y2, gold }) => (
        <path
          key={x}
          d={`M${x} ${y1} V${y2}`}
          stroke={gold ? GOLD : '#FFFFFF'}
          strokeOpacity={gold ? 0.9 : 0.35}
        />
      ))}
    </g>
    <g fill="none" strokeWidth={4} strokeLinecap="round">
      <path d={STRAND_GREEN} stroke={GREEN} />
      <path d={STRAND_BLUE} stroke={BLUE} />
    </g>
    {rungs.map(({ x, y1, y2 }) => (
      <React.Fragment key={x}>
        <circle cx={x} cy={y1} r={4} fill={GREEN} />
        <circle cx={x} cy={y2} r={4} fill={BLUE} />
      </React.Fragment>
    ))}
  </svg>
);

export default HelixBanner;
