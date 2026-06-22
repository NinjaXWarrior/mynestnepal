"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ChevronUp } from "lucide-react";

const GsapFaq = ({ setActiveIndex, activeIndex, contentRefs, data, py, pr, lineColor, titleClassName = "text-[#111111]" }) => {
  const lineRefs = useRef([]);

  useEffect(() => {
    contentRefs.current.forEach((content, index) => {
      if (content) {
        if (index === activeIndex) {
          gsap.to(content, {
            height: "auto",
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          });
          if (lineRefs.current[index]) {
            gsap.fromTo(
              lineRefs.current[index],
              { scaleY: 0, transformOrigin: "top center" },
              { scaleY: 1, duration: 0.4, ease: "power2.out" }
            );
          }
        } else {
          gsap.to(content, {
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          });
          if (lineRefs.current[index]) {
            gsap.to(lineRefs.current[index], {
              scaleY: 0,
              transformOrigin: "top center",
              duration: 0.3,
              ease: "power2.in",
            });
          }
        }
      }
    });
  }, [activeIndex]);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <div className="space-y-3 w-full">
      {data.map((faq, index) => (
        <div
          key={index}
          className={`overflow-hidden border-b-[1.5px] border-gray-300 pb-4.5 ${pr || "pr-5 md:pr-10"}`}
        >
          <div className="flex gap-4">
            {/* Animated vertical line */}
            <div className="relative w-[3px] shrink-0 bg-transparent">
              <div
                ref={(el) => (lineRefs.current[index] = el)}
                className={`absolute top-0 left-0 w-full h-full ${lineColor}`}
                style={{ scaleY: activeIndex === index ? 1 : 0, transformOrigin: "top center" }}
              />
            </div>

            <div className="w-full">
              <div
                onClick={() => toggleFAQ(index)}
                className={`w-full flex justify-between items-center transition-colors cursor-pointer ${py || "py-1.5 sm:py-2"}`}
              >
                <span className={`text-start font-medium text-lg md:text-[22px] leading-[125%] sm:leading-9 cursor-pointer tracking-[0px] ${titleClassName || ""}`}>
                  {faq.question}
                </span>
                <ChevronUp
                  className={`h-6 text-right ml-auto transition-all duration-200 ease-out ${activeIndex === index ? "" : "rotate-180"} ${titleClassName || ""}`}
                />
              </div>
              <div
                ref={(el) => (contentRefs.current[index] = el)}
                className="overflow-hidden"
                style={{ height: 0, opacity: 0 }}
              >
                <div className="text-sm sm:text-base leading-6 mt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GsapFaq;