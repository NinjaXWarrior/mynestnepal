"use client";
import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import AccordionItem from "./AccordionItem";
import DesktopImagePanel from "./DesktopImagePanel";

const Accordion = ({
  accordionData,
  activeBarColor = "#4580FF",
  textColor = "text-black",
  imageBg = "bg-white/20",
  tabBorder = "divide-gray-300/30",
  minHeight = "lg:min-h-[500px]",
}) => {
  const [openIndex, setOpenIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  const imageContainerRef = useRef(null);
  const imageRefs = useRef([]);
  const contentRefs = useRef([]);
  const rowRefs = useRef([]);
  const autoRotateTimerRef = useRef(null);

  useEffect(() => {
    const checkScreen = () => setIsDesktop(window.innerWidth >= 1024);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const toggleAccordion = useCallback(
    (index, resetTimer = true) => {
      if (index === openIndex && isDesktop) return;

      if (!isDesktop) {
        setOpenIndex(openIndex === index ? -1 : index);
        return;
      }

      const currentContent = contentRefs.current[openIndex];
      if (currentContent) {
        gsap.to(currentContent, {
          height: 0,
          opacity: 0,
          duration: 0.6,
          ease: "power3.inOut",
          onComplete: () => gsap.set(currentContent, { display: "none" }),
        });
      }

      const currentImage = imageRefs.current[openIndex];
      const nextImage = imageRefs.current[index];

      if (currentImage) gsap.set(currentImage, { zIndex: 20 });
      if (nextImage) gsap.set(nextImage, { zIndex: 10, x: "0%" });

      if (currentImage) {
        gsap.to(currentImage, {
          x: "100%",
          duration: 0.6,
          ease: "linear",
          onComplete: () => gsap.set(currentImage, { x: "0%", zIndex: 1 }),
        });
      }

      const nextContent = contentRefs.current[index];
      if (nextContent) {
        gsap.set(nextContent, { display: "block", height: 0, opacity: 0 });
        gsap.to(nextContent, { height: "auto", opacity: 1, duration: 0.3, ease: "linear", delay: 0.1 });
      }

      setOpenIndex(index);

      if (resetTimer) {
        if (autoRotateTimerRef.current) clearInterval(autoRotateTimerRef.current);
        startAutoRotate();
      }
    },
    [openIndex, isDesktop]
  );

  const startAutoRotate = useCallback(() => {
    if (!isDesktop) return;
    autoRotateTimerRef.current = setInterval(() => {
      setOpenIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % accordionData.length;
        toggleAccordion(nextIndex, false);
        return nextIndex;
      });
    }, 4000);
  }, [accordionData.length, toggleAccordion, isDesktop]);

  useEffect(() => {
    if (!isDesktop) return;
    contentRefs.current.forEach((el, i) => {
      if (!el) return;
      i === 0
        ? gsap.set(el, { display: "block", height: "auto", opacity: 1 })
        : gsap.set(el, { display: "none", height: 0, opacity: 0 });
    });
    imageRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, { x: "0%", zIndex: i === 0 ? 10 : 1 });
    });
  }, [isDesktop, accordionData]);

  useEffect(() => {
    if (isDesktop) {
      startAutoRotate();
    } else if (autoRotateTimerRef.current) {
      clearInterval(autoRotateTimerRef.current);
    }
    return () => {
      if (autoRotateTimerRef.current) clearInterval(autoRotateTimerRef.current);
    };
  }, [startAutoRotate, isDesktop]);

  return (
    <div className={cn("relative grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-start lg:items-stretch w-full", minHeight)}>
      <div className={cn("flex flex-col w-full justify-center pb-4 lg:pb-0 z-10", textColor)}>
        <div className={`space-y-3 md:space-y-6 divide-y ${tabBorder}`}>
          {accordionData.map((item, index) => (
            <AccordionItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              isDesktop={isDesktop}
              activeBarColor={activeBarColor}
              textColor={textColor}
              imageBg={imageBg}
              rowRef={(el) => (rowRefs.current[index] = el)}
              contentRef={(el) => (contentRefs.current[index] = el)}
              onClick={() => toggleAccordion(index)}
            />
          ))}
        </div>
      </div>

      <DesktopImagePanel
        accordionData={accordionData}
        imageBg={imageBg}
        imageRefs={imageRefs}
        imageContainerRef={imageContainerRef}
      />
    </div>
  );
};

export default Accordion;
