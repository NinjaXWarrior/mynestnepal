"use client";

import Image from "next/image";
import React, { useRef, useEffect, useState, useCallback } from "react";

// ─── TimelineDot ─────────────────────────────────────────────────────────────
function TimelineDot({ icon, isActive }) {
  return (
    <div
      className="hidden md:flex absolute left-0 -translate-x-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white border border-gray-100 items-center justify-center z-10 transition-shadow duration-300"
      style={{
        boxShadow: isActive
          ? "0 4px 20px rgba(0,0,0,0.12)"
          : "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      {icon}
    </div>
  );
}

// ─── SectionCard ─────────────────────────────────────────────────────────────
function SectionCard({ item, index, isActive, isAdjacent, sectionRef }) {
  const opacity = isActive ? 1 : isAdjacent ? 0.4 : 0.18;
  const blur = isActive ? "none" : isAdjacent ? "blur(1.5px)" : "blur(3px)";
  const scale = isActive ? "scale(1)" : "scale(0.97)";

  return (
    <div
      ref={sectionRef}
      className="relative pl-6 md:pl-14 lg:pl-20 py-10 md:py-14 lg:py-20"
      style={{
        opacity,
        filter: blur,
        transform: scale,
        transition: "opacity 0.45s ease, filter 0.45s ease, transform 0.45s ease",
        willChange: "opacity, filter, transform",
      }}
    >
      <TimelineDot icon={item.icon} isActive={isActive} />

      <div className="space-y-3 md:space-y-4">
        {item.badge && (
          <span className="inline-block home-badge text-xs font-semibold px-3 py-1 rounded-full border-blue-100">
            {item.badge}
          </span>
        )}

        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">
          {item.title}
        </h3>

        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
          {item.description}
        </p>

        {(item.buttonText || item.href) && (
          <div className="pt-2">
            <a
              href={item.href ?? "#"}
              className="inline-block bg-linear-to-br from-[#1A326D] to-[#045DC3] text-white font-medium px-6 py-3 rounded-lg shadow-sm hover:opacity-90 transition-opacity duration-200"
            >
              {item.buttonText ?? "Learn More"}
            </a>
          </div>
        )}
      </div>

      {/* Inline image — mobile only */}
      <div className="md:hidden mt-6 rounded-xl overflow-hidden border border-gray-100 shadow-md bg-gray-50">
        <Image
          src={item.image}
          height={600}
          width={900}
          alt={item.title}
          className="w-full object-cover"
        />
      </div>
    </div>
  );
}

// ─── BrowserFrame ─────────────────────────────────────────────────────────────
function BrowserFrame({ items, activeIndex, sectionRefs, browserUrl }) {
  return (
    <div className="hidden md:block md:col-span-6 relative">
      <div className="sticky top-[10%]">
        {/* Ambient glow */}
        <div className="absolute -inset-4 rounded-3xl bg-blue-100/40 blur-2xl -z-10" />

        {/* Browser window */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-2xl bg-white">
          {/* Chrome bar */}
          <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-200">
            <div className="flex gap-1.5 shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="bg-white border border-gray-200 rounded-md px-3 py-1.5 flex items-center gap-2 text-xs text-gray-400">
                <svg className="w-3 h-3 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="truncate">{browserUrl}</span>
              </div>
            </div>
          </div>

          {/* Crossfading images */}
          <div className="relative aspect-[16/10] w-full bg-gray-100">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="absolute inset-0 w-full h-full"
                style={{
                  opacity: index === activeIndex ? 1 : 0,
                  zIndex: index === activeIndex ? 2 : 1,
                  transition: "opacity 0.6s ease-in-out",
                  willChange: "opacity",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Indicator dots */}
        <div className="flex justify-center gap-2 mt-4">
          {items.map((item, index) => (
            <button
              key={item.id}
              onClick={() =>
                sectionRefs.current[index]?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                })
              }
              className="rounded-full transition-all duration-300"
              style={{
                width: index === activeIndex ? "24px" : "8px",
                height: "8px",
                backgroundColor: index === activeIndex ? "#045DC3" : "#CBD5E1",
              }}
              aria-label={`Go to ${item.title}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ScrollFocusSection (main export) ────────────────────────────────────────
/**
 * Scroll-driven focus layout: left column stacks items; the one nearest the
 * viewport centre is highlighted. Right column shows a sticky browser frame
 * whose image crossfades to match the centred item.
 *
 * @param {Object}   props
 * @param {string}   [props.heading]      Section heading text
 * @param {string}   [props.subheading]   Section subheading text
 * @param {string}   [props.browserUrl]   URL shown in the browser chrome bar
 * @param {Array}    props.items          Array of item objects (see below)
 * @param {string}   [props.className]    Extra class names for the <section>
 *
 * Item shape:
 *   { id, badge?, title, description, icon (ReactNode), image, buttonText?, href? }
 */
export default function ScrollFocusSection({
  heading,
  subheading,
  browserUrl = "nest.com.np",
  items = [],
  className = "",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef([]);

  const updateActive = useCallback(() => {
    const viewportCenter = window.innerHeight / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

    sectionRefs.current.forEach((section, index) => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const distance = Math.abs(sectionCenter - viewportCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  useEffect(() => {
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [updateActive]);

  return (
    <section className={`pt-16 container text-gray-900 ${className}`}>
      {/* Header */}
      {(heading || subheading) && (
        <div className="pb-10 mb-8 md:mb-12">
          {heading && (
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 max-w-xl">
              {heading}
            </h2>
          )}
          {subheading && (
            <p className="text-sm md:text-lg text-[#393939] mt-4 leading-relaxed">
              {subheading}
            </p>
          )}
        </div>
      )}

      {/* Two-column layout */}
      <div className="relative md:grid md:grid-cols-12 md:gap-10 lg:gap-16">
        {/* Left: stacked focus sections */}
        <div className="md:col-span-6 flex flex-col">
          {/* Vertical timeline line */}
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-gray-200" />

          {items.map((item, index) => {
            const distance = Math.abs(index - activeIndex);
            return (
              <SectionCard
                key={item.id}
                item={item}
                index={index}
                isActive={distance === 0}
                isAdjacent={distance === 1}
                sectionRef={(el) => (sectionRefs.current[index] = el)}
              />
            );
          })}
        </div>

        {/* Right: sticky browser mockup */}
        <BrowserFrame
          items={items}
          activeIndex={activeIndex}
          sectionRefs={sectionRefs}
          browserUrl={browserUrl}
        />
      </div>
    </section>
  );
}
