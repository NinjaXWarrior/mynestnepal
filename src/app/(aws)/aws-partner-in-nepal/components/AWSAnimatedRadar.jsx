"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Image from "next/image";

// Register the MotionPathPlugin
gsap.registerPlugin(MotionPathPlugin);

export default function AWSAnimatedRadar() {
  const iconConfigs = [
    { img: "/revamp/aws/logo1.webp", width: 70, height: 70, text: "EC2 Instance" },
    { img: "/revamp/aws/logo2.webp", width: 70, height: 70, text: "S3 Bucket" },
    { img: "/revamp/aws/logo3.webp", width: 70, height: 70, text: "Lambda Function" },
    { img: "/revamp/aws/logo4.webp", width: 70, height: 70, text: "DynamoDB" },
    { img: "/revamp/aws/logo5.webp", width: 70, height: 70, text: "RDS Database" },
    { img: "/revamp/aws/logo6.webp", width: 70, height: 70, text: "IAM Security" },
    { img: "/revamp/aws/logo7.webp", width: 70, height: 70, text: "CloudWatch" },
    { img: "/revamp/aws/logo1.webp", width: 70, height: 70, text: "EC2 Instance" },
    { img: "/revamp/aws/logo2.webp", width: 70, height: 70, text: "S3 Bucket" },
    { img: "/revamp/aws/logo3.webp", width: 70, height: 70, text: "Lambda Function" },
    { img: "/revamp/aws/logo4.webp", width: 70, height: 70, text: "DynamoDB" },
    { img: "/revamp/aws/logo5.webp", width: 70, height: 70, text: "RDS Database" },
    { img: "/revamp/aws/logo6.webp", width: 70, height: 70, text: "IAM Security" },
    { img: "/revamp/aws/logo7.webp", width: 70, height: 70, text: "CloudWatch" },
  ];

  const iconRefs = useRef([]);

  useEffect(() => {
    const icons = iconRefs.current;

    // Calculate equal spacing for each icon (in percentage)
    const totalIcons = iconConfigs.length;
    const spacing = 1 / totalIcons;

    icons.forEach((icon, index) => {
      if (!icon) return;

      // Calculate starting position for each icon (equally distributed)
      const startPosition = index * spacing;

      gsap.to(icon, {
        motionPath: {
          path: "#motionPath",
          align: "#motionPath",
          alignOrigin: [0.5, 0.5],
          start: startPosition,
          end: startPosition + 1,
        },
        duration: 20, // Duration for one complete rotation
        repeat: -1, // Infinite loop
        ease: "none", // Linear motion for smooth continuous rotation
      });
    });

    // Cleanup function
    return () => {
      gsap.killTweensOf(icons);
    };
  }, [iconConfigs.length]);

  return (
    /* 1. Controlled layout height step-downs so the hero doesn't show huge empty vertical spaces.
       2. Set overflow-hidden on the parent boundary container to prevent floating scaled icons from triggering window scrolls.
       2. Set overflow-hidden on the parent boundary container to prevent floating scaled icons from triggering window scrolls.
    */
    <div className="flex justify-center items-center h-[320px] sm:h-[420px] md:h-[500px] xl:h-[600px] py-6 md:py-12 overflow-hidden w-full">

      {/* 3. Scaled down sequentially from base screens up until 'xl'.
         4. Added an origin point at top/center/left so layout rendering scales from its internal core center.
      {/* 3. Scaled down sequentially from base screens up until 'xl'.
          4. Added an origin point at top/center/left so layout rendering scales from its internal core center.
      */}
      <div className="relative w-[616px] h-[415px] shrink-0 scale-[0.5] min-[400px]:scale-[0.6] sm:scale-[0.75] md:scale-[0.85] lg:scale-[0.75] xl:scale-100 origin-center transition-transform duration-300">

        <div className="absolute inset-0 flex justify-center items-center">
          <div>
            <Image height={190} width={190} src="/revamp/aws/AWS-cloud-logo.webp" alt="aws logo" />
          </div>
        </div>

        <svg width="616" height="415" viewBox="0 0 616 415" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
          <path
            id="motionPath"
            d="M236.704 54.1704C319.348 15.7378 402.141 -1.85449 469.177 0.751569C536.242 3.35879 587.383 26.1658 607 68.3491C626.617 110.532 611.103 164.336 569.881 217.301C528.677 270.243 461.873 322.219 379.229 360.651C296.585 399.084 213.793 416.676 146.757 414.07C79.6913 411.463 28.5506 388.656 8.93372 346.473C-10.6831 304.289 4.83057 250.485 46.0528 197.52C87.2569 144.579 154.06 92.6031 236.704 54.1704Z"
            stroke="#F18C46"
            strokeOpacity="0.46"
          />
        </svg>

        {/* Container for animated icons */}
        {iconConfigs.map((config, index) => (
          <div
            key={index}
            ref={(el) => (iconRefs.current[index] = el)}
            className="absolute left-0 top-0 group cursor-pointer"
            className="absolute left-0 top-0 group cursor-pointer"
            style={{
              width: `${config.width}px`,
              height: `${config.height}px`,
            }}
          >
            {/* Speech Bubble Tooltip (Appears ABOVE the icon) */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-[115%] bg-[#E9E9E9] text-[#374151] font-medium text-sm px-4 py-2 rounded-[20px] opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-10 before:content-[''] before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:border-[8px] before:border-transparent before:border-t-[#E9E9E9]">
              {config.text}
            </div>

            {/* Speech Bubble Tooltip (Appears ABOVE the icon) */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-[115%] bg-[#E9E9E9] text-[#374151] font-medium text-sm px-4 py-2 rounded-[20px] opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-10 before:content-[''] before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:border-[8px] before:border-transparent before:border-t-[#E9E9E9]">
              {config.text}
            </div>

            <Image
              src={config.img}
              alt={`Icon ${index + 1}`}
              width={config.width}
              height={config.height}
              className="object-contain transition-transform duration-200 group-hover:scale-110"
              className="object-contain transition-transform duration-200 group-hover:scale-110"
            />

            {/* Hover Tooltip (Appears below the icon) */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[110%] bg-slate-900/90 text-white text-xs px-2 py-1 rounded shadow-md opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-10">
              {config.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}