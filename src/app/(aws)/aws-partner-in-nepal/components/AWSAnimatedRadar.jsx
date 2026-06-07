// "use client";
// import React from "react";
// import "../index.css";

// export default function AWSAnimatedRadar() {
//   return (
//     <section className="radar-view-section">
//       <div className="radar-stage-container">
//         {/* --- 3D PERSPECTIVE LAYOUT STAGE --- */}
//         <div className="radar-perspective-floor">
//           <div className="radar-transform-matrix">
//             {/* The Actual Circular SVG Layout Trace */}
//             <CircleSVG />

//             {/* --- THE ROTATING SYSTEM CONTAINER --- */}
//             <div className="radar-orbit-rotation-track scale-100">
//               <div className="orbit-node pos-node-1">
//                 <div className="card-billboard">
//                   <img src="/revamp/aws/logo1.webp" alt="AWS Lambda" />
//                 </div>
//               </div>

//               <div className="orbit-node pos-node-2">
//                 <div className="card-billboard">
//                   <img src="/revamp/aws/logo2.webp" alt="AWS Security" />
//                 </div>
//               </div>

//               <div className="orbit-node pos-node-3">
//                 <div className="card-billboard">
//                   <img src="/revamp/aws/logo3.webp" alt="AWS Integration" />
//                 </div>
//               </div>

//               <div className="orbit-node pos-node-4">
//                 <div className="card-billboard">
//                   <img src="/revamp/aws/logo4.webp" alt="AWS Systems Manager" />
//                 </div>
//               </div>

//               <div className="orbit-node pos-node-5">
//                 <div className="card-billboard">
//                   <img src="/revamp/aws/logo5.webp" alt="AWS Auto Scaling" />
//                 </div>
//               </div>

//               <div className="orbit-node pos-node-6 z-20">
//                 <div className="card-billboard">
//                   <img src="/revamp/aws/logo6.webp" alt="AWS Batch" />
//                 </div>
//               </div>

//               <div className="orbit-node pos-node-7 z-20">
//                 <div className="card-billboard">
//                   <img src="/revamp/aws/logo7.webp" alt="AWS S3" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* --- STATIC CENTERPIECE OVERLAY --- */}
//         {/* Mounted outside the rotating track to remain stationary and legible */}
//         <div className="radar-static-centerpiece">
//           <div className="aws-core-hub w-40 h-25">
//             <img
//               src="/revamp/aws/AWS-cloud-logo.webp"
//               alt="AWS Cloud Platform"
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// const CircleSVG = () => {
//   return (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       version="1.1"
//       viewBox="0 0 1036 1036"
//       className="absolute inset-0 w-full h-full pointer-events-none"
//     >
//       <g style={{ isolation: "isolate" }}>
//         <g id="Layer_1">
//           <g>
//             <g>
//               <path
//                 fill="#fa8432"
//                 strokeWidth="0"
//                 d="M518,2c69.66,0,137.24,13.64,200.85,40.55,61.44,25.99,116.63,63.19,164.02,110.58,47.39,47.39,84.6,102.57,110.58,164.02,26.91,63.61,40.55,131.19,40.55,200.85s-13.64,137.24-40.55,200.85c-25.99,61.44-63.19,116.63-110.58,164.02-47.39,47.39-102.57,84.6-164.02,110.58-63.61,26.91-131.19,40.55-200.85,40.55s-137.24-13.64-200.85-40.55c-61.44-25.99-116.63-63.19-164.02-110.58-47.39-47.39-84.6-102.57-110.58-164.02C15.64,655.24,2,587.66,2,518s13.64-137.24,40.55-200.85c25.99-61.44,63.19-116.63,110.58-164.02,47.39-47.39,102.57-84.6,164.02-110.58C380.76,15.64,448.34,2,518,2M518,0C231.92,0,0,231.92,0,518s231.92,518,518,518,518-231.92,518-518S804.08,0,518,0h0Z"
//               />
//             </g>
//           </g>
//         </g>
//       </g>
//     </svg>
//   );
// };

"use client";

import Image from "next/image";

const centerIcon = "/revamp/google/gicon3.png";

const iconConfigs = [
  { img: "/revamp/google/gicon1.png", width: 40, height: 40 },
  { img: "/revamp/google/gicon7.png" },
  { img: "/revamp/google/gicon5.png", width: 50, height: 50 },
  { img: "/revamp/google/gicon2.png" },
  { img: "/revamp/google/gicon6.png" },
  { img: "/revamp/google/gicon7.png", width: 80, height: 80 },
  { img: "/revamp/google/gicon5.png" },
  { img: "/revamp/google/gicon6.png", width: 70, height: 70 },
  { img: "/revamp/google/gicon4.png", width: 90, height: 90 },
  { img: "/revamp/google/gicon8.png" },
];

export default function AWSAnimatedRadar() {
  const totalIcons = iconConfigs.length;
  const duration = 25; // Time in seconds for one full loop

  // Ellipse dimensions (half-width and half-height) in percentage of parent container
  const radiusX = 40;
  const radiusY = 22;

  return (
    <section className="relative mx-auto h-screen flex items-center justify-center bg-transparent w-full">
      {/* Container holding track and items */}
      <div className="relative w-full max-w-5xl aspect-2/1 flex items-center justify-center">
        
        {/* Center Static Icon */}
        <div className="w-44 h-44 rounded-full bg-gray-50 shadow-lg flex items-center justify-center z-10 absolute">
          <Image
            src={centerIcon}
            alt="center icon"
            width={78}
            height={78}
            className="w-28 h-28"
          />
        </div>

        {/* Visual Elliptical Ring (Completely Static) */}
        <div
          className="absolute border-2 border-gray-200 dark:border-gray-700 rounded-[50%]"
          style={{
            width: `${radiusX * 2}%`,
            height: `${radiusY * 2}%`,
          }}
        />

        {/* Revolving Icons */}
        {iconConfigs.map((cfg, iconIdx) => {
          // Calculate delay offset to stagger the icons uniformly along the track
          const delay = -(duration / totalIcons) * iconIdx;

          const finalWidth = cfg.width || 48;
          const finalHeight = cfg.height || 48;

          return (
            /* Outer Wrapper: 
              - Base position set exactly at the center (top: 50%, left: 50%)
              - Animates left/right using parent percentage boundaries via absolute positioning.
            */
            <div
              key={iconIdx}
              className="absolute pointer-events-none transition-all"
              style={{
                width: `${finalWidth}px`,
                height: `${finalHeight}px`,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)", // Keep structural alignment centered
                animation: `ellipseX ${duration}s ease-in-out infinite`,
                animationDelay: `${delay}s`,
                "--rx": `${radiusX}%`,
                "--ry": `${radiusY}%`,
              }}
            >
              {/* Inner Wrapper: 
                - Handles the vertical top/bottom displacement cycle.
                - Using margin-top ensures it keys off parent dimensions rather than element size.
              */}
              <div
                className="w-full h-full relative pointer-events-auto"
                style={{
                  animation: `ellipseY ${duration}s ease-in-out infinite`,
                  animationDelay: `${delay - duration / 4}s`,
                }}
              >
                <Image
                  src={cfg.img}
                  alt={`Ellipse Icon ${iconIdx}`}
                  fill
                  sizes={`${finalWidth}px`}
                  className="object-contain"
                  priority={true}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Math Animations: Shifting layout positions dynamically rather than relative element translation */}
      <style jsx>{`
        @keyframes ellipseX {
          0%, 100% {
            margin-left: calc(-1 * var(--rx));
          }
          50% {
            margin-left: var(--rx);
          }
        }

        @keyframes ellipseY {
          0%, 100% {
            margin-top: calc(-1 * var(--ry));
          }
          50% {
            margin-top: var(--ry);
          }
        }
      `}</style>
    </section>
  );
}