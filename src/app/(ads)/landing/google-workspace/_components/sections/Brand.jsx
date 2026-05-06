"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const DURATION = 10000;

const items = [
  {
    title: "Your files, all in one place",
    content: null,
  },
  {
    title: "Annotate PDFs",
    content: "Add highlights, comments, and drawings directly on any PDF without switching apps.",
  },
  {
    title: "AI-powered search",
    content: "Find anything instantly with smart search that understands the content of your files.",
  },
  {
    title: "Activity view",
    content: "See who viewed, edited, or commented on your files with a complete activity timeline.",
  },
];

export default function Brand() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef(Date.now());
  const rafRef = useRef(null);

  useEffect(() => {
    startTimeRef.current = Date.now();
    setProgress(0);

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / DURATION) * 100, 100);
      setProgress(pct);

      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setActive((prev) => (prev + 1) % items.length);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [active]);

  const handleSelect = (idx) => {
    setActive(idx);
  };

  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-20 lg:px-20 lg:py-28 bg-white">

      <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
        <h2
          className="
         
          font-helvetica-display font-semibold sm:font-medium
          text-xl sm:text-2xl md:text-3xl lg:text-4xl
           tracking-[-0.015em] 
          text-gray-900 
        "
        >
          Brands using Google Workspace to succeed online,<span className="text-google-gradient py-1">कसरी?</span>
        </h2>
        <p className="text-gray-800 mt-4 text-lg font-medium">
          कसरी smart teams ले Google Workspace प्रयोग गरेर daily work faster र simpler बनाउँछन्
        </p>
      </div>


      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">

          <div className="relative flex items-center justify-center lg:justify-start h-72 sm:h-80 md:h-96 lg:h-auto">
            <Image
              src="/ads/partners.svg"
              alt="Product showcase - unified files"
              width={560}
              height={420}
              className="object-contain max-w-full drop-shadow-xl"
              priority
            />
          </div>

          <div className="space-y-4 sm:space-y-5 lg:space-y-6 text-center lg:text-left">
            {items.map((item, idx) => {
              const isActive = active === idx;
              return (
                <div
                  key={idx}
                  className="relative pl-5 sm:pl-6 md:pl-7 cursor-pointer text-left"
                  onClick={() => handleSelect(idx)}
                >
                  {/* Side bar with progress */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="absolute top-0 left-0 w-full bg-blue-500 rounded-full"
                      style={{ height: isActive ? `${progress}%` : "0%" }}
                    />
                  </div>

                  {/* Title */}
                  <p
                    className={`font-semibold transition-all duration-300 ${isActive
                      ? "text-2xl sm:text-3xl  text-blue-600"
                      : "text-lg sm:text-xl text-gray-500"
                      }`}
                  >
                    {item.title}
                  </p>

                  {/* Expandable content */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
                      }`}
                  >
                    {idx === 0 ? (
                      <p className="text-sm sm:text-base md:text-lg text-gray-700">
                        Edit and organize{" "}
                        <span className="text-blue-600 font-semibold">
                          Google Docs, Sheets, Slides
                        </span>
                        , Microsoft Office files, and PDFs in real-time. Plus, access over 100 other file types!
                      </p>
                    ) : (
                      <p className="text-sm sm:text-base text-gray-600 md:text-lg">{item.content}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
