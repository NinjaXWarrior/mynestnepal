"use client";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const Accordion = ({ badge, heading, subheading, image, faqs }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  useEffect(() => {
    contentRefs.current.forEach((content, index) => {
      if (!content) return;
      if (index === activeIndex) {
        gsap.to(content, {
          height: "auto",
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
        });
      } else {
        gsap.to(content, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        });
      }
    });
  }, [activeIndex]);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <div className="bg-white">
      <div className="container py-[2rem] pb-[4rem]">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-stretch">
          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <span
                className={`inline-block ${badge.className} rounded-full py-2 px-4 text-sm font-medium w-fit`}
              >
                {badge.label}
              </span>
              <h2 className="font-semibold text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] leading-tight text-[#1D1E20]">
                {heading}
              </h2>
              <p className="text-[#1D1E20] opacity-80 text-lg">{subheading}</p>
            </div>

            {/* MOBILE IMAGE */}
            <div className="block lg:hidden relative w-full h-[300px] sm:h-[400px]">
              <Image
                fill
                className="rounded-xl object-cover"
                src={image.srcMobile}
                alt={image.mobileAlt}
              />
            </div>

            {/* ACCORDION */}
            <div className="space-y-2">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-4">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center py-3 text-left"
                  >
                    <span className="font-bold text-xl sm:text-2xl text-[#1D1E20]">
                      {faq.title}
                    </span>
                    <ChevronDown
                      className={`w-6 h-6 transition-transform duration-300 ${
                        activeIndex === index
                          ? "rotate-180"
                          : "rotate-0"
                      }`}
                    />
                  </button>
                  <div
                    ref={(el) => (contentRefs.current[index] = el)}
                    className="overflow-hidden"
                    style={{ height: 0, opacity: 0 }}
                  >
                    <p className="text-[#4A4A4A] text-base sm:text-lg py-2 leading-relaxed">
                      {faq.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: DESKTOP IMAGE */}
          <div className="hidden lg:block relative w-full min-h-[500px] h-full">
            <Image
              src={image.srcDesktop}
              alt={image.alt}
              fill
              priority
              className="rounded-2xl object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Accordion;
