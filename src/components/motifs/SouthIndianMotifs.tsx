import type { SVGProps } from 'react';

/**
 * Minimalist, reverent fine-line South Indian Ganesha / Shubha emblem.
 */
export function GaneshaMotif(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {/* Subtle outer halo arc */}
      <path
        d="M18 52C18 30 32.3 14 50 14C67.7 14 82 30 82 52"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeDasharray="2 3"
        opacity="0.55"
      />
      {/* Top shubha lotus dot */}
      <circle cx="50" cy="8" r="2" fill="currentColor" />
      <path d="M46 13L50 9.5L54 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />

      {/* Kirita (temple crown) */}
      <path
        d="M39 30C42 21 46 17 50 16C54 17 58 21 61 30"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M36 33H64" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M41 26H59" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" />
      <circle cx="50" cy="21" r="1.4" fill="currentColor" />

      {/* Tilak / Namam on forehead */}
      <path d="M50 37V44" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
      <path
        d="M45 38.5C45 43.5 55 43.5 55 38.5"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <circle cx="50" cy="40.5" r="1.1" fill="currentColor" />

      {/* Ears */}
      <path
        d="M36 39C26 36 21 45 25 56C27 62 33 63 37 59"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M64 39C74 36 79 45 75 56C73 62 67 63 63 59"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner ear curves */}
      <path
        d="M33 45C29 46 28 52 31 56"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M67 45C71 46 72 52 69 56"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Head & graceful curved trunk */}
      <path
        d="M36 38C36 47 39 54 44 57C47 59 48 63 47 68C46 74 41 79 36 79C31 79 29 74 32 70C34 67.5 38 69 37 72"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M64 38C64 47 61 54 57 58C54 61 54 67 52 73C50 80 44 85 37 85"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Gentle eyes */}
      <path d="M40.5 48C42 47 44 47 45 48" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M55 48C56 47 58 47 59.5 48" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />

      {/* Subtle tusks */}
      <path d="M42 58L38 64" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M58 58L60.5 61.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />

      {/* Base lotus pedestal stroke */}
      <path
        d="M28 91C36 87 44 86 50 89C56 86 64 87 72 91"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M36 96C42 93.5 58 93.5 64 96"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="50" cy="100" r="1.4" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

/**
 * Intertwined royal gold "HS" monogram with sweeping flourish and
 * delicate white-and-champagne orchid blossoms (transparent PNG).
 */
export function MonogramCrest({
  size = 240,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src="/images/hs-monogram.png"
      alt="Intertwined royal gold HS wedding monogram with white and champagne orchid blossoms"
      width={size}
      height={Math.round(size * (561 / 523))}
      draggable={false}
      className={`select-none object-contain ${className}`}
    />
  );
}

/**
 * Multi-layered concentric South Indian lotus mandala watermark for parallax depth.
 */
export function LotusMandala(props: SVGProps<SVGSVGElement>) {
  const outerPetals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <circle cx="200" cy="200" r="192" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="154" stroke="currentColor" strokeWidth="0.7" />

      {/* Outer 16 lotus petals */}
      {outerPetals.map((angle) => (
        <g key={`o-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 22C213 46 218 70 200 94C182 70 187 46 200 22Z"
            stroke="currentColor"
            strokeWidth="0.95"
          />
          <path
            d="M200 38C206 52 208 66 200 82C192 66 194 52 200 38Z"
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.7"
          />
          <circle cx="200" cy="14" r="2" fill="currentColor" />
        </g>
      ))}

      {/* Mid kolam scalloped ring */}
      <circle cx="200" cy="200" r="108" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="101" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" />

      {/* Inner 12 lotus petals */}
      {innerPetals.map((angle) => (
        <g key={`i-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 108C214 130 214 156 200 176C186 156 186 130 200 108Z"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="200" cy="100" r="1.6" fill="currentColor" opacity="0.8" />
        </g>
      ))}

      {/* Inner sacred center */}
      <circle cx="200" cy="200" r="40" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="28" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" />
      <circle cx="200" cy="200" r="10" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="3.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Ornate South Indian temple arch / gopuram prabhavali frame.
 */
export function TempleArchTop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
    >
      {/* Top Kalasha pinnacle */}
      <path d="M300 4L305 15L300 24L295 15L300 4Z" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="300" cy="4" r="2" fill="currentColor" />
      <path d="M286 24C291 18 296 18 300 24C304 18 309 18 314 24" stroke="currentColor" strokeWidth="1" />

      {/* Outer scalloped gopuram arch */}
      <path
        d="M24 126C24 88 54 68 92 64C132 60 162 46 196 38C236 28 268 28 300 24C332 28 364 28 404 38C438 46 468 60 508 64C546 68 576 88 576 126"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      {/* Inner delicate arch */}
      <path
        d="M36 126C36 94 64 76 100 72C138 68 168 55 202 47C239 38 270 38 300 34C330 38 361 38 398 47C432 55 462 68 500 72C536 76 564 94 564 126"
        stroke="currentColor"
        strokeWidth="0.85"
        opacity="0.7"
      />

      {/* Decorative cusp pearls along the arch */}
      {[100, 150, 200, 250, 350, 400, 450, 500].map((x) => {
        const dy = Math.abs(x - 300);
        const y = 30 + dy * 0.19;
        return <circle key={x} cx={x} cy={y} r="1.8" fill="currentColor" opacity="0.65" />;
      })}

      {/* Pillar capitals */}
      <path d="M16 126H44" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M556 126H584" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="30" cy="118" r="2.2" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="570" cy="118" r="2.2" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * Delicate repeating mango-leaf (torana) & jasmine hairline garland.
 */
export function ToranaBorder({ className = '' }: { className?: string }) {
  const leafCount = 12;
  const width = 720;
  const step = width / leafCount;

  return (
    <svg
      viewBox={`0 0 ${width} 44`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMin slice"
    >
      <path d={`M0 6H${width}`} stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <path d={`M0 10H${width}`} stroke="currentColor" strokeWidth="0.55" strokeDasharray="3 4" opacity="0.55" />

      {Array.from({ length: leafCount }, (_, i) => {
        const x = i * step + step / 2;
        return (
          <g key={i}>
            {/* Mango leaf */}
            <path
              d={`M${x} 10C${x + 11} 17 ${x + 10} 29 ${x} 37C${x - 10} 29 ${x - 11} 17 ${x} 10Z`}
              stroke="currentColor"
              strokeWidth="0.85"
              opacity="0.6"
            />
            <path
              d={`M${x} 12V32`}
              stroke="currentColor"
              strokeWidth="0.55"
              opacity="0.45"
            />
            {/* Hanging jasmine bud between leaves */}
            {i < leafCount - 1 && (
              <g>
                <line
                  x1={x + step / 2}
                  y1="10"
                  x2={x + step / 2}
                  y2="20"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  opacity="0.45"
                />
                <circle
                  cx={x + step / 2}
                  cy="22"
                  r="2.1"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  opacity="0.65"
                />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Minimal South Indian floral / temple corner flourish.
 */
export function CornerFlourish({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 60V12C4 7.5 7.5 4 12 4H60" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 50V14C10 11.8 11.8 10 14 10H50" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
      {/* Tiny corner lotus petal */}
      <path
        d="M12 12C17 12 22 15 24 20C19 20 14 17 12 12Z"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <path
        d="M12 12C12 17 15 22 20 24C20 19 17 14 12 12Z"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <circle cx="4" cy="58" r="1.4" fill="currentColor" opacity="0.7" />
      <circle cx="58" cy="4" r="1.4" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

/**
 * Symmetrical antique gold divider with lotus bud center.
 */
export function OrnateDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="8" y1="14" x2="126" y2="14" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      <line x1="194" y1="14" x2="312" y2="14" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      <circle cx="132" cy="14" r="1.6" fill="currentColor" opacity="0.75" />
      <circle cx="188" cy="14" r="1.6" fill="currentColor" opacity="0.75" />
      {/* Center lotus bud */}
      <path
        d="M160 4C165 10 165 18 160 24C155 18 155 10 160 4Z"
        stroke="currentColor"
        strokeWidth="1.05"
      />
      <path
        d="M160 19C154 19 148 16 144 14C148 12 154 9 160 9"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <path
        d="M160 19C166 19 172 16 176 14C172 12 166 9 160 9"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <circle cx="160" cy="14" r="1.8" fill="currentColor" />
    </svg>
  );
}

/**
 * Fine-line South Indian quarter-mandala / lotus corner watermark.
 */
export function CornerMandala({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="0" cy="0" r="168" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.65" />
      <circle cx="0" cy="0" r="154" stroke="currentColor" strokeWidth="0.85" opacity="0.75" />
      <circle cx="0" cy="0" r="120" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
      <circle cx="0" cy="0" r="82" stroke="currentColor" strokeWidth="0.8" opacity="0.75" />
      <circle cx="0" cy="0" r="46" stroke="currentColor" strokeWidth="0.75" opacity="0.7" />
      {[10, 22, 34, 46, 58, 70, 82].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 0 0)`}>
          <path
            d="M84 0 C102 -10 122 -10 144 0 C122 10 102 10 84 0 Z"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.6"
          />
          <circle cx="150" cy="0" r="1.5" fill="currentColor" opacity="0.55" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Fine-line South Indian brass diya / vilakku icon for the Reception card.
 */
export function DiyaMotif(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Flame */}
      <path
        d="M32 10C36 17 38 22 32 28C26 22 28 17 32 10Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M32 18C33.8 21 34 23.5 32 26C30 23.5 30.2 21 32 18Z"
        fill="currentColor"
        opacity="0.4"
      />
      {/* Lamp bowl */}
      <path
        d="M14 33C20 31 27 32 32 34C37 32 44 31 50 33C48 41 41 45 32 45C23 45 16 41 14 33Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Stem & pedestal */}
      <path d="M29 45L27 52H37L35 45" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M21 55H43" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      {/* Halo rays */}
      <path d="M32 4V7M22 10L24 12.5M42 10L40 12.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

/**
 * Fine-line auspicious kalasha & mango leaves motif for the Muhurtham card.
 */
export function KalashaMotif(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      {/* Coconut */}
      <path
        d="M32 9C37 14 39 20 36 25H28C25 20 27 14 32 9Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Mango leaves */}
      <path
        d="M27 25C19 20 13 21 12 26C17 29 22 29 27 26"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37 25C45 20 51 21 52 26C47 29 42 29 37 26"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Kalasha neck & pot */}
      <path d="M25 25H39L37 31H27L25 25Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      <path
        d="M27 31C19 35 17 44 21 50C24 53 28 54 32 54C36 54 40 53 43 50C47 44 45 35 37 31"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Sacred thread */}
      <path d="M22 42C27 44 37 44 42 42" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2" opacity="0.7" />
      <circle cx="32" cy="46" r="1.6" fill="currentColor" opacity="0.7" />
      {/* Base */}
      <path d="M24 56H40" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}
