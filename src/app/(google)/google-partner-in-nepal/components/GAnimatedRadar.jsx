"use client";

/* cspell:ignore gdrive gicon */
import React from "react";
import Image from "next/image";

const centerIcon = "/revamp/google/gdrive.webp";

const iconConfigs = [
  { img: "/revamp/google/gicon1.png" },
  { img: "/revamp/google/gicon7.png" },
  { img: "/revamp/google/gicon5.png" },
  { img: "/revamp/google/gicon2.png" },
  { img: "/revamp/google/gicon6.png" },
  { img: "/revamp/google/gicon7.png" },
  { img: "/revamp/google/gicon5.png" },
  { img: "/revamp/google/gicon6.png" },
  { img: "/revamp/google/gicon4.png" },
  { img: "/revamp/google/gicon8.png" },

  // { img: "/revamp/google/gsvg1.svg" },
  // { img: "/revamp/google/gsvg2.svg" },
  // { img: "/revamp/google/gsvg3.svg" },
  // { img: "/revamp/google/gsvg4.svg" },
  // { img: "/revamp/google/gsvg5.svg" },
  // { img: "/revamp/google/gsvg6.svg" },
  // { img: "/revamp/google/gsvg7.svg" },
  // { img: "/revamp/google/gsvg8.svg" },
  // { img: "/revamp/google/gsvg9.svg" },
  // { img: "/revamp/google/gsvg10.svg" },

];

export default function GAnimated() {
  const orbitCount = 2;
  const orbitGap = 8;
  const iconsPerOrbit = Math.ceil(iconConfigs.length / orbitCount);

  return (
    <section className="relative mx-auto h-screen flex items-center justify-center bg-transparent">
      <style>{`
        @keyframes ferrisWheel {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(var(--orbit-radius)) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(var(--orbit-radius)) rotate(-360deg);
          }
        }
      `}</style>

      <div className="relative min-w-125 w-full h-full flex items-center justify-center overflow-hidden">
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
          const ringSize = `${10 + orbitGap * (orbitIdx + 1)}rem`;
          const radius = `${(10 + orbitGap * (orbitIdx + 1)) / 2}rem`;
          const duration = 12 + orbitIdx * 6;

          return (
            <div
              key={orbitIdx}
              className="absolute rounded-full border-2 border-gray-200 dark:border-gray-200"
              style={{
                width: ringSize,
                height: ringSize,
              }}
            >
              {iconConfigs
                .slice(
                  orbitIdx * iconsPerOrbit,
                  orbitIdx * iconsPerOrbit + iconsPerOrbit,
                )
                .map((cfg, iconIdx) => {
                  const finalWidth = cfg.width || 48;
                  const finalHeight = cfg.height || 48;
                  const delay = -((iconIdx * duration) / iconsPerOrbit);

                  return (
                    <div
                      key={iconIdx}
                      className="absolute"
                      style={{
                        left: "50%",
                        top: "50%",
                        width: `${finalWidth}px`,
                        height: `${finalHeight}px`,
                        animation: `ferrisWheel ${duration}s linear infinite`,
                        animationDelay: `${delay}s`,
                        "--orbit-radius": radius, 
                      }}
                    >
                      <Image
                        src={cfg.img}
                        alt={`Orbit ${orbitIdx} Icon ${iconIdx}`}
                        fill
                        sizes={`${finalWidth}px`}
                        className="object-contain"
                      />
                    </div>
                  );
                })}
            </div>
          );
        })}
      </div>
    </section>
  );
}
