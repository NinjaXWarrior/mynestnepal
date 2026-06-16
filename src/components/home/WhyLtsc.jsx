"use client";
import gsap from "gsap";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const Accordion = ({ accordionData }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const imageContainerRef = useRef(null);
  const contentRefs = useRef([]);
  const barRefs = useRef([]);
  const rowRefs = useRef([]);
  const prevIndexRef = useRef(0);

  const animateBarToRowHeight = useCallback((barEl, rowEl) => {
    if (!barEl || !rowEl) return;
    const rowHeight = rowEl.getBoundingClientRect().height;
    gsap.to(barEl, {
      height: rowHeight,
      backgroundColor: "#004275",
      duration: 0.3,
      ease: "power2.inOut",
    });
  }, []);

  const toggleAccordion = useCallback(
    (index) => {
      if (index === openIndex) return;

      const currentContent = contentRefs.current[openIndex];
      if (currentContent) {
        gsap.to(currentContent, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => {
            gsap.set(currentContent, { display: "none" });
          },
        });
      }

      const prevBar = barRefs.current[openIndex];
      if (prevBar) {
        gsap.to(prevBar, {
          height: 20,
          backgroundColor: "transparent",
          duration: 0.3,
          ease: "power2.inOut",
        });
      }

      const nextContent = contentRefs.current[index];
      if (nextContent) {
        gsap.set(nextContent, { display: "block", height: 0, opacity: 0 });
        gsap.to(nextContent, {
          height: "auto",
          opacity: 1,
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => {
            animateBarToRowHeight(
              barRefs.current[index],
              rowRefs.current[index],
            );
          },
        });
      }

      const nextBar = barRefs.current[index];
      if (nextBar) {
        gsap.to(nextBar, {
          height: 80,
          backgroundColor: "#004275",
          duration: 0.3,
          ease: "power2.inOut",
        });
      }

      setOpenIndex(index);
    },
    [openIndex, animateBarToRowHeight],
  );

  useEffect(() => {
    if (prevIndexRef.current !== openIndex && prevIndexRef.current !== null) {
      gsap.fromTo(
        imageContainerRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
        },
      );
    }
    prevIndexRef.current = openIndex;
  }, [openIndex]);

  useEffect(() => {
    contentRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === 0) {
        gsap.set(el, { display: "block", height: "auto", opacity: 1 });
      } else {
        gsap.set(el, { display: "none", height: 0, opacity: 0 });
      }
    });
    barRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === 0) {
        const rowHeight =
          rowRefs.current[0]?.getBoundingClientRect().height || 80;
        gsap.set(el, { height: rowHeight, backgroundColor: "#4580FF" });
      } else {
        gsap.set(el, { height: 20, backgroundColor: "transparent" });
      }
    });
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10  items-start">
      {/* LEFT — Accordion */}
      <div className="flex flex-col justify-center">
        <div className="space-y-3 md:space-y-6 lg:w-[96%]">
          {accordionData.map((item, index) => (
            <div
              onClick={() => toggleAccordion(index)}
              key={index}
              className="border-b border-gray-300 pb-3 md:pb-4 cursor-pointer"
            >
              <div className="flex items-stretch gap-5">
                <span
                  ref={(el) => (barRefs.current[index] = el)}
                  className="w-[3px] rounded-full flex-shrink-0"
                />
                <div
                  className="flex-1"
                  ref={(el) => (rowRefs.current[index] = el)}
                >
                  <button
                    className="flex justify-between items-center w-full"
                    aria-expanded={openIndex === index}
                  >
                    <h3 className=" text-[18px] lg:text-[22px] leading-[100%] text-left">
                      {item.title}
                    </h3>
                    <span className="ml-4 flex-shrink-0">
                      {openIndex === index ? (
                        <ChevronUp color="#4580FF" size={24} />
                      ) : (
                        <ChevronDown color="#303030" size={24} />
                      )}
                    </span>
                  </button>

                  <div
                    ref={(el) => (contentRefs.current[index] = el)}
                    className="overflow-hidden"
                    style={{ display: "none", height: 0, opacity: 0 }}
                  >
                    <p className="mt-4 font-[300] text-[14px] md:text-base leading-[130%] text-[#000000] max-w-2xl pr-5">
                      {item.content}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — Image */}
      <div className="flex justify-center items-start ">
        <div
          ref={imageContainerRef}
          className="relative w-full  h-[270px] sm:h-[300px] 2xl:h-[320px] rounded-2xl overflow-hidden"
        >
          <Image
            src={accordionData[openIndex].image}
            alt={accordionData[openIndex].title}
            fill
            className="object-contain  object-center ml-auto"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </div>
  );
};

const WhyLtsc = ({
  tabsData,
  title = "",
  customBg = true,
}) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative overflow-hidden">
      {customBg && (
        <div className="absolute inset-0">
          <div className="w-full h-full relative">
            <Image
              src="/revamp/microsoft/gradient-Why-Ltsc.webp"
              alt="Background"
              fill
              className="object-cover object-center blur-xl opacity-100"
              priority
            />
          </div>
        </div>
      )}

      <div className="container mp-4 sm:mp-8 lg:p-12 md:pb-20 relative">
        {/* Heading */}
        <div className="pb-16">
          <span className="badge bg-gradient-to-r from-[#0078D4]/12 to-[#BD75FD]/12 text-[#1C1C1C] inline-flex items-center w-fit px-3 py-0.5 sm:px-4 sm:py-1 rounded-full text-xs sm:text-sm font-normal tracking-wide"
          style={{
            background: "linear-gradient(90deg, rgba(0, 120, 212, 0.12) 0%, rgba(189, 117, 253, 0.12) 95.67%);"

          }}
          >Business Solutions</span>
          <h2 className="">{title}</h2>
        </div>

        {/* Accordion — key={activeTab} resets accordion state cleanly on tab switch */}
        <Accordion
          key={activeTab}
          accordionData={tabsData[activeTab].accordion}
        />
      </div>
    </section>
  );
};

export default WhyLtsc;
