"use client";
import gsap from "gsap";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// ─── Accordion (internal) ────────────────────────────────────────────────────

const Accordion = ({
  accordionData,
  activeBarColor = "#4580FF",
  textColor = "text-black",
  imageBg = "bg-white/20",
  imageBg = "bg-white/20",
  tabBorder = "divide-gray-300/30",
  minHeight = "lg:min-h-[500px]" // Fixed: Using standard arbitrary Tailwind value
  minHeight = "lg:min-h-[500px]" // Fixed: Using standard arbitrary Tailwind value
}) => {
  const [openIndex, setOpenIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  const imageContainerRef = useRef(null);
  const imageRefs = useRef([]);
  const contentRefs = useRef([]);
  const barRefs = useRef([]);
  const rowRefs = useRef([]);
  const autoRotateTimerRef = useRef(null);

  // Track screen size to safely toggle animations off on mobile
  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024); // 1024px is Tailwind's lg breakpoint
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const toggleAccordion = useCallback(
    (index, resetTimer = true) => {
      if (index === openIndex && isDesktop) return;

      // Mobile behavior: standard toggle behavior (can close itself)
      if (!isDesktop) {
        setOpenIndex(openIndex === index ? -1 : index);
        return;
      }

      // Desktop GSAP Animations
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

      barRefs.current.forEach((bar, i) => {
        if (bar && i !== index) {
          gsap.to(bar, {
            height: 20,
            backgroundColor: "transparent",
            duration: 0.6,
            ease: "power3.inOut",
          });
        }
      });

      const currentImage = imageRefs.current[openIndex];
      const nextImage = imageRefs.current[index];

      if (currentImage) {
        gsap.set(currentImage, { zIndex: 20 });
      }
      if (nextImage) {
        gsap.set(nextImage, { zIndex: 10, x: "0%" });
      }

      if (currentImage) {
        gsap.to(currentImage, {
          x: "100%",
          duration: 0.6,
          ease: "linear",
          onComplete: () => {
            gsap.set(currentImage, { x: "0%", zIndex: 1 });
          }
        });
      }

      const nextContent = contentRefs.current[index];
      if (nextContent) {
        gsap.set(nextContent, { display: "block", height: 0, opacity: 0 });
        gsap.to(nextContent, {
          height: "auto",
          opacity: 1,
          duration: 0.3,
          ease: "linear",
          delay: 0.1,
        });
      }

      setOpenIndex(index);

      if (resetTimer) {
        if (autoRotateTimerRef.current) {
          clearInterval(autoRotateTimerRef.current);
        }
        startAutoRotate();
      }
    },
    [openIndex, isDesktop]
    [openIndex, isDesktop]
  );

  // Auto-rotate function (Only active on desktop screen sizes)
  const startAutoRotate = useCallback(() => {
    if (!isDesktop) return;

    autoRotateTimerRef.current = setInterval(() => {
      setOpenIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % accordionData.length;
        toggleAccordion(nextIndex, false);
        return nextIndex;
        toggleAccordion(nextIndex, false);
        return nextIndex;
      });
    }, 4000);
  }, [accordionData.length, toggleAccordion, isDesktop]);

  // Initial GSAP State Setup for desktop
  useEffect(() => {
    if (!isDesktop) return;

    contentRefs.current.forEach((el, i) => {
      if (!el) return;
      i === 0
        ? gsap.set(el, { display: "block", height: "auto", opacity: 1 })
        : gsap.set(el, { display: "none", height: 0, opacity: 0 });
    });

    barRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === 0) {
        const rowHeight = rowRefs.current[0]?.getBoundingClientRect().height || 80;
        gsap.set(el, { height: rowHeight, backgroundColor: activeBarColor });
      } else {
        gsap.set(el, { height: 20, backgroundColor: "transparent" });
      }
    });

    imageRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, { x: "0%", zIndex: i === 0 ? 10 : 1 });
    });
  }, [activeBarColor, isDesktop, accordionData]);
}, [activeBarColor, isDesktop, accordionData]);

// Auto-rotate effect trigger
useEffect(() => {
  if (isDesktop) {
    startAutoRotate();
  } else if (autoRotateTimerRef.current) {
    clearInterval(autoRotateTimerRef.current);
  }

  return () => {
    if (autoRotateTimerRef.current) {
      clearInterval(autoRotateTimerRef.current);
    }
  };
}, [startAutoRotate, isDesktop]);

return (
  /* FIXED: Switched container to grid layout tracking with `lg:items-stretch` and explicit relative minHeight context */
  <div className={cn("relative grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-start lg:items-stretch w-full", minHeight)}>

    /* FIXED: Switched container to grid layout tracking with `lg:items-stretch` and explicit relative minHeight context */
    <div className={cn("relative grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-start lg:items-stretch w-full", minHeight)}>

      {/* LEFT — Title and Accordion list */}
      <div className={cn("flex flex-col w-full justify-center pb-4 lg:pb-0 z-10", textColor)}>
        <div className={cn("flex flex-col w-full justify-center pb-4 lg:pb-0 z-10", textColor)}>
          <div className={`space-y-3 md:space-y-6 divide-y ${tabBorder}`}>
            {accordionData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  onClick={() => toggleAccordion(index)}
                  className="py-3 md:py-6 cursor-pointer transition-all duration-500 first:pt-0"
                >
                  <div
                    className="flex items-stretch gap-5 md:pl-4"
                    style={{
                      borderLeft: isDesktop && isOpen ? `4px solid ${activeBarColor}` : '4px solid transparent'
                    borderLeft: isDesktop && isOpen ? `4px solid ${activeBarColor}` : '4px solid transparent'
                    }}
                  >
                    <div className="flex-1" ref={(el) => (rowRefs.current[index] = el)}>
                      <button
                        className="flex justify-between items-center w-full focus:outline-none"
                        className="flex justify-between items-center w-full focus:outline-none"
                        aria-expanded={isOpen}
                      >
<<<<<<< Updated upstream
<h3 className={cn("text-[16px] lg:text-[20px] leading-[120%] text-left font-semibold tracking-tight", textColor)}>
=======
                      <h3 className={cn("text-[18px] lg:text-[20px] leading-[120%] text-left font-semibold tracking-tight", textColor)}>
>>>>>>> Stashed changes
    {item.title}
  </h3>
  <span className="ml-4 shrink-0">
    {isOpen ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
    {isOpen ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
  </span>
</button>

{/* Accordion Content Block */ }
<div
  ref={(el) => (contentRefs.current[index] = el)}
  className={cn(
    "overflow-hidden transition-all duration-500 ease-in-out lg:transition-none",
    !isDesktop && (isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0")
  )}
  style={isDesktop ? { display: "none", height: 0, opacity: 0 } : undefined}
>
  <p className={cn("mt-4 text-[14px] md:text-base leading-[150%] max-w-xl pr-5 opacity-80", textColor)}>
    <p className={cn("mt-4 text-[14px] md:text-base leading-[150%] max-w-xl pr-5 opacity-80", textColor)}>
      {item.content}
    </p>

    {/* MOBILE/TABLET ONLY: Image displayed directly inside its item block */}
    {!isDesktop && isOpen && (
      <div className={cn("mt-6 w-full rounded-xl overflow-hidden shadow-sm transition-all duration-500 ease-in-out", imageBg)}>
        <div className="relative w-full h-52 sm:h-72">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover object-left"
            sizes="100vw"
          />
        </div>
      </div>
    )}
</div>
                  </div >
                </div >
              </div >
            );
          })}
        </div >
      </div >

  {/* DESKTOP ONLY — Sticky Image Stack right side */ }
{/* FIXED: Reconfigured to absolute layout grid tracking on desktop sizes to bypass content jiggle */ }
<div className="hidden lg:block relative w-full h-full">
  <div className={cn(`absolute inset-0 ${imageBg} rounded-2xl overflow-hidden shadow-md`)}>
    <div
      ref={imageContainerRef}
      className="relative w-full h-full rounded-2xl overflow-hidden"
    >
      {accordionData.map((item, index) => (
        <div
          key={index}
          ref={(el) => (imageRefs.current[index] = el)}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="h-full w-full object-cover object-left"
            sizes="50vw"
            priority={index === 0}
          />
        </div>
      ))}
    </div>
  </div>
</div>

{/* FIXED: Reconfigured to absolute layout grid tracking on desktop sizes to bypass content jiggle */ }
<div className="hidden lg:block relative w-full h-full">
  <div className={cn(`absolute inset-0 ${imageBg} rounded-2xl overflow-hidden shadow-md`)}>
    <div
      ref={imageContainerRef}
      className="relative w-full h-full rounded-2xl overflow-hidden"
    >
      {accordionData.map((item, index) => (
        <div
          key={index}
          ref={(el) => (imageRefs.current[index] = el)}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="h-full w-full object-cover object-left"
            sizes="50vw"
            priority={index === 0}
          />
        </div>
      ))}
    </div>
  </div>
</div>

    </div >
  );
};

// ─── Background resolver ──────────────────────────────────────────────────────

const SectionBackground = ({ background }) => {
  if (!background) {
    return (
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)" }}
      />
    );
  }

  if (background.type === "custom") {
    return background.element;
  }

  if (background.type === "image") {
    return (
      <div className="absolute inset-0">
        <Image
          src={background.src}
          alt="Section background"
          fill
          className="object-cover object-top"
          priority
        />
        {background.overlay !== false && (
          <div
            className="absolute inset-0"
            style={{ background: background.overlay }}
          />
        )}
      </div>
    );
  }

  if (background.type === "gradient" || background.type === "solid") {
    return (
      <div
        className="absolute inset-0"
        style={{ background: background.value }}
      />
    );
  }

  return null;
};

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const Tabs = ({ tabs, activeTab, onTabChange, activeBarColor }) => (
  <div className="flex flex-wrap gap-2 mb-10">
    {tabs.map((tab, i) => (
      <button
        key={i}
        onClick={() => onTabChange(i)}
        className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
        style={{
          background: activeTab === i ? activeBarColor : "rgba(255,255,255,0.15)",
          color: "#fff",
          border: activeTab === i ? "none" : "1px solid rgba(255,255,255,0.2)",
        }}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

// ─── AccordionSection (main export) ──────────────────────────────────────────

const AccordionSection = ({
  badge = "Solutions",
  title = "Here's a list of features that Bigin offers for your business:",
  description,
  tabsData = [],
  background,
  activeBarColor = "#4580FF",
  badgeClassName = "",
  className = "",
  textColor = "text-black",
  imageBg,
  minHeight = "lg:min-h-[500px]", // Set safe standard baseline height value
  minHeight = "lg:min-h-[500px]", // Set safe standard baseline height value
  tabelBorder
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const hasTabs = tabsData.length > 1;

  return (
    <section
      className={cn("relative container sm:mx-auto rounded-none! sm:rounded-[30px]! my-12 overflow-hidden", textColor, className)}
    >
      {background && <SectionBackground background={background} />}

      <div className={cn("relative z-30", background && "p-4 py-12 sm:p-8 lg:p-12 md:pb-20")}>
        <div className="pb-10">
          {badge && (
            <span
              className={cn("bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide shadow-sm", badgeClassName, textColor)}
              className={cn("bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide shadow-sm", badgeClassName, textColor)}
            >
              {badge}
            </span>
          )}
<<<<<<< Updated upstream
  <h2 className={cn("mt-6 lg:leading-tight font-semibold! text-2xl lg:text-4xl tracking-tight", textColor)}>{title}</h2>
=======
          <h2 className={cn("mt-6 lg:leading-tight font-bold text-2xl lg:text-4xl tracking-tight", textColor)}>{title}</h2>
>>>>>>> Stashed changes
  { description && <p className="mt-2 text-sm opacity-80 max-w-2xl">{description}</p> }
        </div >

  { hasTabs && (
    <Tabs
      tabs={tabsData}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      activeBarColor={activeBarColor}
    />
  )}

{
  tabsData.length > 0 && (
    <Accordion
      key={activeTab}
      accordionData={tabsData[activeTab].accordion}
      activeBarColor={activeBarColor}
      textColor={textColor}
      imageBg={imageBg}
      tabBorder={tabelBorder}
      minHeight={minHeight}
    />
  )
}
      </div >
    </section >
  );
};

export default AccordionSection;