"use client";
import React, { useState, useEffect, useRef } from "react";

/**
 * TabbedFeatureSection
 *
 * A fully reusable auto-playing tabbed feature showcase with a progress bar.
 *
 * Props
 * ─────────────────────────────────────────────────────────────────────────
 * @prop {Object[]}  features            – Array of feature objects (required)
 *   @prop {number|string} features[].id           – Unique key
 *   @prop {string}        features[].tabTitle      – Tab button label
 *   @prop {string}        features[].contentTitle  – Card heading
 *   @prop {string}        features[].description   – Card body text
 *   @prop {string}        features[].image         – Image src for the card
 *   @prop {string}        [features[].imageAlt]    – Alt text (falls back to contentTitle)
 *
 * @prop {number}    [autoplayDuration=5000]  – Ms before advancing to next tab
 * @prop {number}    [initialIndex=0]         – Which tab is active on mount
 * @prop {string}    [sectionTitle]           – Hero heading (supports JSX too)
 * @prop {string}    [sectionSubtitle]        – Hero subheading
 *
 * @prop {string}    [bgColor="#042f22"]         – Outer section background
 * @prop {string}    [cardBgColor="#031d17"]     – Inner card background
 * @prop {string}    [accentColor="#34d399"]     – Progress bar & active ring
 * @prop {string}    [className]                 – Extra classes on <section>
 * @prop {string}    [cardClassName]             – Extra classes on card container
 * @prop {string}    [titleClassName]            – Extra classes on content title
 * @prop {string}    [activeIconColor]           – Color for active tab icon
 * @prop {string}    [inactiveIconColor]         – Color for inactive tab icon
 *
 * @prop {boolean}   [showProgressBar=true]      – Show/hide progress bar
 * @prop {boolean}   [showCardTitle=true]        – Show/hide card title
 *
 * @prop {Function}  [onTabChange]   – Callback (index, feature) on tab change
 *
 * ─────────────────────────────────────────────────────────────────────────
 * Slot / render-prop overrides (optional)
 * @prop {Function}  [renderTabIcon]   – (isActive, feature, index) => ReactNode
 * @prop {Function}  [renderImage]     – (feature, isTransitioning) => ReactNode
 *                                       Replaces the default <img> block entirely.
 * ─────────────────────────────────────────────────────────────────────────
 */

/* ─── Default icon renders ─── */
const ActiveIcon = ({ color = "#40AD77" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M20.832 11.575C20.832 6.461 16.686 2.315 11.572 2.315C6.458 2.315 2.312 6.461 2.312 11.575C2.312 16.689 6.458 20.835 11.572 20.835C16.686 20.835 20.832 16.689 20.832 11.575Z"
      stroke="currentColor"
      strokeOpacity="0.2"
      strokeWidth="1.93"
    />
    <path
      d="M20.832 11.575C20.832 6.461 16.686 2.315 11.572 2.315C6.458 2.315 2.312 6.461 2.312 11.575C2.312 16.689 6.458 20.835 11.572 20.835C16.686 20.835 20.832 16.689 20.832 11.575Z"
      stroke={color}
      strokeWidth="1.93"
      strokeLinecap="round"
    />
  </svg>
);

const InactiveIcon = ({ color = "#90F89B" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="0.48" y="0.48" width="22.19" height="22.19" rx="11.09" stroke={color} strokeWidth="0.96" />
    <rect x="6.75" y="10.85" width="9.65" height="1.45" rx="0.72" fill={color} />
    <rect x="10.85" y="6.75" width="1.45" height="9.65" rx="0.72" fill={color} />
  </svg>
);

/* ─── Main component ─── */
export default function TabbedFeatureSection({
  features = [],
  autoplayDuration = 5000,
  initialIndex = 0,
  sectionTitle,
  sectionSubtitle,
  bgColor = "#042f22",
  cardBgColor = "#031d17",
  accentColor = "#34d399",
  className = "",
  cardClassName = "",
  titleClassName = "",
  activeIconColor = "#40AD77",
  inactiveIconColor = "#90F89B",
  showProgressBar = true,
  showCardTitle = true,
  onTabChange,
  renderTabIcon,
  renderImage,
  titleColor="text-white!",
  subtitleClassName,
  cardDescClassName
}) {
  const [activeIndex, setActiveIndex] = useState(
    Math.max(0, Math.min(initialIndex, features.length - 1))
  );
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const intervalRef = useRef(null);
  const rafRef = useRef(null);
  const startTimeRef = useRef(null);

  /* ─── Timer helpers ─── */
  const clearTimers = () => {
    if (intervalRef.current) clearTimeout(intervalRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  };

  const startProgress = () => {
    clearTimers();
    setProgress(0);
    startTimeRef.current = performance.now();

    const animate = (now) => {
      const pct = Math.min(((now - startTimeRef.current) / autoplayDuration) * 100, 100);
      setProgress(pct);
      if (pct < 100) rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    intervalRef.current = setTimeout(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex((prev) => {
          const next = prev === features.length - 1 ? 0 : prev + 1;
          onTabChange?.(next, features[next]);
          return next;
        });
        setIsTransitioning(false);
      }, 300);
    }, autoplayDuration);
  };

  useEffect(() => {
    if (features.length === 0) return;
    startProgress();
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, features.length]);

  /* ─── Manual tab click ─── */
  const handleTabClick = (index) => {
    if (index === activeIndex) return;
    clearTimers();
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      onTabChange?.(index, features[index]);
      setIsTransitioning(false);
    }, 300);
  };

  if (features.length === 0) return null;

  const current = features[activeIndex];

  /* ─── Default icon renderer ─── */
  const defaultRenderTabIcon = (isActive) =>
    isActive ? <ActiveIcon color={activeIconColor} /> : <InactiveIcon color={inactiveIconColor} />;

  return (
    <section
      className={`min-h-screen text-white py-16 px-4 flex flex-col items-center justify-center rounded-2xl overflow-hidden ${className}`}
      style={{ background: bgColor }}
    >
      {/* ── Header ── */}
      {(sectionTitle || sectionSubtitle) && (
        <div className="text-center max-w-4xl mx-auto mb-10">
          {sectionTitle && (
            <h2 className={`text-3xl md:text-4xl font-semibold mb-4 tracking-tight ${titleColor}`}>
              {sectionTitle}
            </h2>
          )}
          {sectionSubtitle && (
            <p className={`text-white/80 text-base md:text-lg leading-relaxed ${subtitleClassName}`}>
              {sectionSubtitle}
            </p>
          )}
        </div>
      )}

      {/* ── Tabs ── */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {features.map((feature, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={feature.id}
              onClick={() => handleTabClick(index)}
              className={`px-5 py-2.5 rounded-full text-sm transition-all duration-300 flex items-center gap-2 border shadow-[0_2px_8px_rgba(0,0,0,0.08)]
                ${
                  isActive
                    ? "bg-white text-gray-900 border-white font-medium"
                    : "bg-white text-gray-700 border-gray-200 font-medium hover:bg-gray-50"
                }`}
            >
              <span className="w-5 h-5 flex items-center justify-center shrink-0">
                {renderTabIcon
                  ? renderTabIcon(isActive, feature, index)
                  : defaultRenderTabIcon(isActive)}
              </span>
              {feature.tabTitle}
            </button>
          );
        })}
      </div>

      {/* ── Card ── */}
      <div
        className={`w-full max-w-4xl border border-emerald-900/40 rounded-3xl p-8 md:p-10 ${cardClassName}`}
        style={{ backgroundColor: cardBgColor }}
      >
        <div className="max-w-2xl mx-auto">
          {/* Content title */}
        {showCardTitle && (
          <div className="pb-4">
            <h3
              className={`text-xl font-medium text-white tracking-wide transition-all duration-300 ${titleClassName} ${
                isTransitioning ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
              }`}
            >
              {current.contentTitle}
            </h3>
          </div>
        )}

        {/* Progress bar */}
        {showProgressBar && (
          <div className="relative w-full h-px bg-emerald-900/50 mb-6 overflow-hidden rounded-full">
            <div
              className="absolute left-0 top-0 h-full rounded-full"
              style={{
                width: `${progress}%`,
                backgroundColor: accentColor,
                transition: progress === 0 ? "none" : "width 0.05s linear",
              }}
            />
          </div>
        )}

        {/* Description */}
        <p
          className={`text-lg md:text-lg text-white/90 max-w-2xl mb-10 leading-relaxed min-h-14 transition-all duration-300 ${
            isTransitioning ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
          } ${cardDescClassName}`}
        >
          {current.description}
        </p>

        {/* Image / custom render */}
        {renderImage ? (
          renderImage(current, isTransitioning)
        ) : (
          <div className="relative rounded-xl overflow-hidden  border-emerald-900/30 shadow-inner">
            <img
              src={current.image}
              alt={current.imageAlt ?? current.contentTitle}
              className={`w-full h-auto object-cover max-h-[500px] transition-all duration-500 ${
                isTransitioning ? "opacity-0 scale-[1.01]" : "opacity-100 scale-100"
              }`}
            />
          </div>
        )}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Usage example — drop this in any page:
 *
 * import TabbedFeatureSection from "@/components/TabbedFeatureSection";
 *
 * const AI_FEATURES = [
 *   {
 *     id: 1,
 *     tabTitle: "AI Agents",
 *     contentTitle: "AI for Workflows",
 *     description: "Deploy intelligent AI agents that proactively handle customer queries...",
 *     image: "/revamp/zoho/card.png",
 *   },
 *   // …more features
 * ];
 *
 * <TabbedFeatureSection
 *   features={AI_FEATURES}
 *   sectionTitle="Meaningful AI. Right where you need it."
 *   sectionSubtitle="Bigin includes a built-in intelligence layer — powered by Zia…"
 *   autoplayDuration={5000}
 *   initialIndex={0}
 *   onTabChange={(index, feature) => console.log("switched to", feature.tabTitle)}
 * />
 * ───────────────────────────────────────────────────────────────────────── */