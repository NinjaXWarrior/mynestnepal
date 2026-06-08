"use client";

import Image from "next/image";

const centerIcon = "/revamp/google/gicon3.png";

// 1. Updated configuration array with optional custom widths and heights
const iconConfigs = [
  { img: "/revamp/google/gicon1.png", width: 40, height: 40 },
  { img: "/revamp/google/gicon7.png" },
  { img: "/revamp/google/gicon5.png", width: 50, height: 50 },
  { img: "/revamp/google/gicon2.png" },
  { img: "/revamp/google/gicon6.png" },
  { img: "/revamp/google/gicon7.png", width: 50, height: 50 },
  { img: "/revamp/google/gicon5.png" },
  { img: "/revamp/google/gicon6.png", width: 50, height: 50 },
  { img: "/revamp/google/gicon4.png", width: 50, height: 50 },
  { img: "/revamp/google/gicon8.png" },
];

export default function GAnimated() {
  const orbitCount = 2;
  const orbitGap = 8;
  const iconsPerOrbit = Math.ceil(iconConfigs.length / orbitCount); // Exactly 5 based on your 10 items!

  return (
    <section className="relative mx-auto h-screen flex items-center justify-center bg-transparent">
      <div className="relative  min-w-125 w-full h-full flex items-center justify-center overflow-hidden">
        {/* Center Circle */}
        <div className="w-34 h-34 rounded-full bg-gray-50 shadow-lg flex items-center justify-center z-10">
          <Image
            src={centerIcon}
            alt="center icon"
            width={78}
            height={78}
            className="w-20 h-20"
          />
        </div>

        {/* Generate Orbits */}
        {[...Array(orbitCount)].map((_, orbitIdx) => {
          const size = `${10 + orbitGap * (orbitIdx + 1)}rem`;
          const angleStep = (2 * Math.PI) / iconsPerOrbit;
          const duration = 12 + orbitIdx * 6; // Dynamically grab rotation duration

          return (
            <div
              key={orbitIdx}
              className="absolute rounded-full border-2 border-gray-200 dark:border-gray-200"
              style={{
                width: size,
                height: size,
                animation: `spinClockwise ${duration}s linear infinite`,
              }}
            >
              {iconConfigs
                .slice(
                  orbitIdx * iconsPerOrbit,
                  orbitIdx * iconsPerOrbit + iconsPerOrbit,
                )
                .map((cfg, iconIdx) => {
                  const angle = iconIdx * angleStep;

                  // Pulling multiplier down to 44% keeps them nicely bounded within the orbit container ring
                  const x = 50 + 50 * Math.cos(angle);
                  const y = 50 + 50 * Math.sin(angle);

                  // 2. Set dimensions dynamically, falling back to 48px if not provided
                  const finalWidth = cfg.width || 48;
                  const finalHeight = cfg.height || 48;

                  return (
                    <div
                      key={iconIdx}
                      // 3. Moved width and height to style so they override Tailwind's w-12 h-12 dynamically
                      className="absolute"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        width: `${finalWidth}px`,
                        height: `${finalHeight}px`,
                        // Keep the -50%, -50% centering, but let CSS animation handle the rotation counter-balance
                        transform: "translate(-50%, -50%)",
                        animation: `spinCounterClockwise ${duration}s linear infinite`,
                      }}
                    >
                      <Image
                        src={cfg.img}
                        alt={`Orbit ${orbitIdx} Icon ${iconIdx}`}
                        fill
                        sizes={`${finalWidth}px`}
                        className="object-contain"
                        priority={true}
                      />
                    </div>
                  );
                })}
            </div>
          );
        })}
      </div>

      {/* Counter-balanced Animation Keyframes */}
      <style jsx>{`
        @keyframes spinClockwise {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(350deg);
          }
        }

        @keyframes spinCounterClockwise {
          from {
            /* Must preserve the centering offset while counter-rotating */
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(-350deg);
          }
        }
      `}</style>
    </section>
  );
}
