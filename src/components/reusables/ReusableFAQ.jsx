"use client";
import gsap from "gsap";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// ─── Accordion (internal) ────────────────────────────────────────────────────

const Accordion = ({ accordionData, activeBarColor = "#4580FF", textColor = "text-black", element, imageBg="bg-white/20",tabBorder = " divide-gray-300/30"}) => {
  const [openIndex, setOpenIndex] = useState(0);
  const imageContainerRef = useRef(null);
  const imageRefs = useRef([]);
  const contentRefs = useRef([]);
  const barRefs = useRef([]);
  const rowRefs = useRef([]);
  const prevIndexRef = useRef(0);
  const autoRotateTimerRef = useRef(null);



  const toggleAccordion = useCallback(
    (index, resetTimer = true) => {
      if (index === openIndex) return;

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

      // Reset ALL bars first to ensure only one is active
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

      // Set z-index: current image needs to be on TOP to slide over the next one
      if (currentImage) {
        gsap.set(currentImage, { zIndex: 20 }); // Put current on top
      }
      if (nextImage) {
        gsap.set(nextImage, { zIndex: 10, x: "0%" }); // Next image ready underneath
      }

      // Slide the CURRENT (top) image to the right
      if (currentImage) {
        gsap.to(currentImage, {
          x: "100%",
          duration: 0.6,
          ease: "linear",
          onComplete: () => {
            // Reset position and move to back of stack after animation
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

      // Reset auto-rotate timer when user manually clicks
      if (resetTimer) {
        if (autoRotateTimerRef.current) {
          clearInterval(autoRotateTimerRef.current);
        }
        startAutoRotate();
      }
    },
    [openIndex, activeBarColor]
  );

  // Auto-rotate function
  const startAutoRotate = useCallback(() => {
    autoRotateTimerRef.current = setInterval(() => {
      setOpenIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % accordionData.length;
        // Call toggle without resetting timer (to avoid recursive resets)
        requestAnimationFrame(() => {
          toggleAccordion(nextIndex, false);
        });
        return prevIndex; // Return prev to avoid state update here
      });
    }, 4000);
  }, [accordionData.length, toggleAccordion]);

  // Image slide-in on tab change
  useEffect(() => {
    if (prevIndexRef.current !== openIndex && prevIndexRef.current !== null) {
      // Image animations are now handled in toggleAccordion for better control
    }
    prevIndexRef.current = openIndex;
  }, [openIndex]);

  // Initial state
  useEffect(() => {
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
    // Initialize all images stacked with full opacity - proper z-index ordering
    imageRefs.current.forEach((el, i) => {
      if (!el) return;
      // All start at x: 0, first image on top (z-index 10)
      gsap.set(el, { x: "0%", zIndex: i === 0 ? 10 : 1 });
    });
  }, [activeBarColor]);

  // Auto-rotate effect
  useEffect(() => {
    startAutoRotate();

    return () => {
      if (autoRotateTimerRef.current) {
        clearInterval(autoRotateTimerRef.current);
      }
    };
  }, [startAutoRotate]);

  return (
    <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-10 items-start justify-center lg:items-center">
      {/* LEFT — Title and Accordion list */}
      <div className={cn("flex flex-col w-full lg:w-1/2", textColor)}>
        <div className={`space-y-3 md:space-y-6 divide-y  ${tabBorder}`}>
          {accordionData.map((item, index) => (
            <div
              key={index}
              onClick={() => toggleAccordion(index)}
              className="pb-8 cursor-pointer transition-all duration-500"
            >
              <div className={`flex items-stretch gap-5  pl-4  `}
              
              style={{
                borderLeft: openIndex === index && `3px solid ${activeBarColor}`
              }}>
      
                <div className="flex-1" ref={(el) => (rowRefs.current[index] = el)}>
                  <button
                    className="flex justify-between  items-center w-full"
                    aria-expanded={openIndex === index}
                  >
                    <h3 className={cn("text-[18px] lg:text-[20px] leading-[100%] text-left", textColor)}>
                      {item.title}
                    </h3>
                    <span className="ml-4 shrink-0">
                      {openIndex === index ? (
                        <ChevronUp size={24} />
                      ) : (
                        <ChevronDown size={24} />
                      )}
                    </span>
                  </button>

                  <div
                    ref={(el) => (contentRefs.current[index] = el)}
                    className="overflow-hidden  "
                    style={{ display: "none", height: 0, opacity: 0 }}
                  >
                    <p className={cn("mt-4 text-[14px] md:text-base leading-[130%] max-w-xl pr-5", textColor)}>
                      {item.content}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — Image Stack */}
      <div className={`flex ${imageBg} sm:rounded-xl overflow-hidden  justify-center items-center w-full lg:w-1/2 lg:sticky md:top-8`}>
        <div
          ref={imageContainerRef}
          className="relative w-full min-h-100   rounded-xl overflow-hidden "
        >
          {/* Render all images stacked on top of each other */}
          {accordionData.map((item, index) => (
            <div
              key={index}
              ref={(el) => (imageRefs.current[index] = el)}
              className="absolute inset-0 w-full  min-h-52!"
            >
              <Image
                src={item.image}
                alt={item.title}
              fill
                className="h-full w-full object-cover object-left   min-h-52"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={index === 0}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Background resolver ──────────────────────────────────────────────────────

/**
 * Renders the section background.
 *
 * background prop accepts:
 *   { type: "image",    src: "/path/to/image.webp" }
 *   { type: "gradient", value: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)" }
 *   { type: "solid",    value: "#0f172a" }
 *   { type: "custom",   element: <YourCustomComponent /> }
 *   undefined / null  →  falls back to defaultBg (dark navy)
 */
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
        {/* Optional dark overlay for readability */}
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

/**
 * AccordionSection — fully reusable
 *
 * Props:
 * ┌─────────────────┬──────────────────────────────────────────────────────────┐
 * │ badge           │ string — small pill above the title                      │
 * │ title           │ string / ReactNode — main heading                        │
 * │ description     │ string / ReactNode — optional subtext below the title    │
 * │ tabsData        │ Array<{ label: string, accordion: AccordionItem[] }>     │
 * │                 │   AccordionItem: { title, content, image }               │
 * │ background      │ BackgroundConfig (see SectionBackground above)           │
 * │ activeBarColor  │ string — hex/rgb for the active accordion bar & tab      │
 * │ badgeClassName  │ string — extra Tailwind classes for the badge pill       │
 * │ className       │ string — extra Tailwind classes on the outer <section>   │
 * └─────────────────┴──────────────────────────────────────────────────────────┘
 */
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
  minHeight="min-h-100",
  tabelBorder
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const hasTabs = tabsData.length > 1;

  return (
    <section
      className={cn("relative container    sm:mx-auto rounded-[30px]! my-12 overflow-hidden ", textColor, className)}
    >
      {background && <SectionBackground background={background} />}

      <div className={` ${background && "p-2 py-12 sm:p-8 lg:p-12 md:pb-20"} relative z-30`}>
              <div className="pb-10">
                {badge && (
                  <span
                    className={cn("bg-gradient-to-r from-[rgba(255,175,15,0.27)] to-[rgba(255,118,5,0.27)] px-4 py-1.5 rounded-full text-sm", badgeClassName, textColor)}
                  >
                    {badge}
                  </span>
                )}
                <h2 className={cn("mt-6! lg:leading-tight!", textColor)}>{title}</h2>
              </div>

        {/* Tabs (only rendered when there are multiple tab groups) */}
        {hasTabs && (
          <Tabs
            tabs={tabsData}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            activeBarColor={activeBarColor}
          />
        )}

        {/* Accordion — key resets internal state on tab switch */}
        {tabsData.length > 0 && (
          <Accordion
            key={activeTab}
            accordionData={tabsData[activeTab].accordion}
            activeBarColor={activeBarColor}
            textColor={textColor}
            imageBg={imageBg}
            tabBorder={tabelBorder}
            minHeight={minHeight}
          />
        )}
      </div>
    </section>
  );
};

export default AccordionSection;

// ─── Usage examples ───────────────────────────────────────────────────────────
//
// 1. Background image (with auto dark overlay)
// <AccordionSection
//   badge="Solutions"
//   title="Everything your team needs"
//   description="Explore our suite of tools built for modern businesses."
//   tabsData={myTabsData}
//   background={{ type: "image", src: "/images/bg.webp" }}
//   activeBarColor="#4580FF"
// />
//
// 2. Custom gradient background
// <AccordionSection
//   badge="Features"
//   title="Built for scale"
//   tabsData={myTabsData}
//   background={{ type: "gradient", value: "linear-gradient(135deg, #0f172a, #1e3a5f)" }}
//   activeBarColor="#22d3ee"
// />
//
// 3. Solid color background
// <AccordionSection
//   badge="Why us"
//   title="Trusted by thousands"
//   tabsData={myTabsData}
//   background={{ type: "solid", value: "#111827" }}
//   activeBarColor="#f59e0b"
// />
//
// 4. No background prop → defaults to dark navy gradient
// <AccordionSection
//   badge="Overview"
//   title="Platform highlights"
//   tabsData={myTabsData}
// />