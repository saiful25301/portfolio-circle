import type { CSSProperties } from 'react';

interface StarDot {
  id: number;
  left: number;
  top: number;
  size: number;
  minOpacity: number;
  maxOpacity: number;
  duration: number;
  delay: number;
  color: string;
  glow: string;
  isSparkle: boolean;
}

// Deterministic pseudo-random helper so star positions never jump across renders
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

const palettes = [
  { color: '#ffffff', glow: '0 0 8px rgba(255, 255, 255, 0.8), 0 0 14px rgba(226, 232, 240, 0.45)' }, // crisp white
  { color: '#f1f5f9', glow: '0 0 7px rgba(241, 245, 249, 0.72)' }, // soft white
  { color: '#2DD4BF', glow: '0 0 8px rgba(45, 212, 191, 0.85), 0 0 14px rgba(45, 212, 191, 0.45)' }, // cyan/teal
  { color: '#A855F7', glow: '0 0 8px rgba(168, 85, 247, 0.82), 0 0 14px rgba(168, 85, 247, 0.45)' }, // soft purple
];

const STARS: StarDot[] = Array.from({ length: 115 }, (_, i) => {
  const r1 = seededRandom(i + 1);
  const r2 = seededRandom(i + 101);
  const r3 = seededRandom(i + 201);
  const r4 = seededRandom(i + 301);
  const r5 = seededRandom(i + 401);
  const r6 = seededRandom(i + 501);

  const isSparkle = i % 8 === 0; // ~15 crisp 4-point sparkle stars
  const isMediumDot = !isSparkle && r5 > 0.48;
  const palette = palettes[Math.floor(r6 * palettes.length)];

  const size = isSparkle
    ? Number((8 + r5 * 6).toFixed(1)) // 8px – 14px SVG sparkle stars
    : isMediumDot
      ? Number((2.5 + r4 * 1.0).toFixed(2)) // 2.5px – 3.5px glowing dots
      : 1.5; // 1.5px tiny dots

  const minOpacity = Number((0.35 + r3 * 0.12).toFixed(2)); // 0.35 – 0.47
  const maxOpacity = Number((0.8 + r4 * 0.2).toFixed(2)); // 0.80 – 1.00

  const dotGlow = isMediumDot
    ? palette.glow
    : `0 0 6px ${palette.color === '#ffffff' ? 'rgba(255,255,255,0.6)' : palette.color === '#2DD4BF' ? 'rgba(45,212,191,0.65)' : palette.color === '#A855F7' ? 'rgba(168,85,247,0.65)' : 'rgba(241,245,249,0.55)'}`;

  return {
    id: i,
    left: Number((r1 * 100).toFixed(2)),
    top: Number((r2 * 100).toFixed(2)),
    size,
    minOpacity,
    maxOpacity,
    duration: Number((2.5 + r4 * 3.0).toFixed(2)), // 2.5s – 5.5s smooth twinkling
    delay: Number((r3 * 4.5).toFixed(2)),
    color: palette.color,
    glow: isSparkle ? `0 0 10px ${palette.color === '#ffffff' ? 'rgba(255,255,255,0.9)' : palette.color}` : dotGlow,
    isSparkle,
  };
});

export function StarfieldBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {STARS.map((star) => {
        const style = {
          left: `${star.left}%`,
          top: `${star.top}%`,
          '--star-min-opacity': star.minOpacity,
          '--star-max-opacity': star.maxOpacity,
          '--star-duration': `${star.duration}s`,
          '--star-delay': `${star.delay}s`,
        } as CSSProperties;

        if (star.isSparkle) {
          return (
            <svg
              key={star.id}
              viewBox="0 0 24 24"
              width={star.size}
              height={star.size}
              style={{
                ...style,
                filter: `drop-shadow(${star.glow})`,
              }}
              className="star-twinkle absolute"
            >
              <path
                d="M12 0.5 L14.1 9.9 L23.5 12 L14.1 14.1 L12 23.5 L9.9 14.1 L0.5 12 L9.9 9.9 Z"
                fill={star.color}
              />
            </svg>
          );
        }

        return (
          <span
            key={star.id}
            style={{
              ...style,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              boxShadow: star.glow,
            }}
            className="star-twinkle absolute rounded-full"
          />
        );
      })}
    </div>
  );
}
