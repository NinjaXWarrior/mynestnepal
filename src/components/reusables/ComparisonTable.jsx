"use client";

import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import Button from "@/components/reusables/Button";
import Link from "next/link";

const DEFAULT_THEME = {
  // Border around the whole table
  tableBorder: "#C4D4ED",

  // Column highlight overlay
  highlightBorder: "#007BFF",
  highlightBg: "rgba(239,246,255,0.55)",

  // Section label row (Features / Price strip)
  sectionLabelBg: "rgba(239,246,255,0.5)", // blue-50/50
  sectionLabelText: "#3B82F6", // blue-500

  // Active column text colours
  activeColName: "#3B82F6", // plan name in header
  activeCheckIcon: "#3B82F6", // ✓ icon when active
  activeValue: "#2563EB", // text value when active
  activePrice: "#2563EB",
  activeRenewal: "#3B82F6",

  // Inactive column colours
  inactiveColName: "#9CA3AF", // gray-400
  inactiveCheckIcon: "#6EE7B7", // emerald-300
  inactiveValue: "#4B5563", // gray-600
  inactivePrice: "#374151", // gray-700
  inactiveRenewal: "#6B7280", // gray-500
  savingBg: " border-blue-400 text-blue-400 ",

  // CTA button
  buttonBg: "#007BFF",
  buttonText: "#FFFFFF",

  // Nav arrow buttons
  navBorder: "#D1D5DB", // gray-300
  navHoverBorder: "#60A5FA", // blue-400
  navHoverText: "#3B82F6", // blue-500

  // Row dividers
  rowDivider: "#F3F4F6", // gray-100
};

function getVisibleCount() {
  if (typeof window === "undefined") return 4;
  const w = window.innerWidth;
  if (w < 640) return 1;
  if (w < 1024) return 2;
  return 4;
}

function FeatureValue({ value, active, theme }) {
  if (value === true || value === "✓") {
    return (
      <Check
        size={16}
        strokeWidth={2.5}
        style={{
          color: active ? theme.activeCheckIcon : theme.inactiveCheckIcon,
        }}
      />
    );
  }
  if (value === false || value === "-" || value === "✗") {
    return <X size={14} strokeWidth={2} className="text-gray-300" />;
  }
  return (
    <span
      className="text-sm font-semibold"
      style={{ color: active ? theme.activeValue : theme.inactiveValue }}
    >
      {value}
    </span>
  );
}

export default function ComparisonTable({
  title,
  subtitle,
  features = [],
  plans = [],
  highlightedCol = 0,
  // ── NEW: pass a full theme object OR individual overrides ──
  theme: themeProp = {},
  // Individual colour overrides (take precedence over theme object)
  tableBorderColor,
  highlightBorderColor,
  buttonBgColor,
  buttonTextColor,
  btnType = "link", // "link" | "button"
  onBtnClick,
}) {
  // Merge: DEFAULT_THEME < themeProp < individual overrides
  const theme = {
    ...DEFAULT_THEME,
    ...themeProp,
    ...(tableBorderColor && { tableBorder: tableBorderColor }),
    ...(highlightBorderColor && { highlightBorder: highlightBorderColor }),
    ...(buttonBgColor && { buttonBg: buttonBgColor }),
    ...(buttonTextColor && { buttonText: buttonTextColor }),
  };

  const [indexState, setIndexState] = useState({
    initialIndex: 0,
    finalIndex: 4,
  });
  const [hoveredCol, setHoveredCol] = useState(null);

  const colRefs = useRef([]);
  const wrapperRef = useRef(null);
  const [overlayStyle, setOverlayStyle] = useState(null);

  const applyResponsiveIndex = useCallback(() => {
    const count = getVisibleCount();
    setIndexState({ initialIndex: 0, finalIndex: count });
  }, []);

  useEffect(() => {
    applyResponsiveIndex();
    window.addEventListener("resize", applyResponsiveIndex);
    return () => window.removeEventListener("resize", applyResponsiveIndex);
  }, [applyResponsiveIndex]);

  const visiblePlans = plans.slice(
    indexState.initialIndex,
    indexState.finalIndex,
  );
  const visibleCount = visiblePlans.length;

  const gridClass =
    visibleCount === 1
      ? "grid-cols-[1fr_1fr]"
      : visibleCount === 2
        ? "grid-cols-[1fr_1fr_1fr]"
        : visibleCount === 3
          ? "grid-cols-[1.2fr_1fr_1fr_1fr]"
          : "grid-cols-[1.4fr_1fr_1fr_1fr_1fr]";

  const isActive = (absIdx) =>
    hoveredCol !== null ? hoveredCol === absIdx : absIdx === highlightedCol;

  const computeOverlay = useCallback((vi) => {
    const colEl = colRefs.current[vi];
    const wrapperEl = wrapperRef.current;
    if (!colEl || !wrapperEl) return;
    const wRect = wrapperEl.getBoundingClientRect();
    const cRect = colEl.getBoundingClientRect();
    setOverlayStyle({
      left: cRect.left - wRect.left,
      width: cRect.width,
      top: 0,
      height: wRect.height,
    });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      const vi = highlightedCol - indexState.initialIndex;
      if (vi >= 0 && vi < visiblePlans.length) computeOverlay(vi);
    }, 80);
    return () => clearTimeout(t);
  }, [indexState, computeOverlay, highlightedCol, visiblePlans.length]);

  useEffect(() => {
    const onResize = () => {
      const vi = highlightedCol - indexState.initialIndex;
      if (vi >= 0 && vi < visiblePlans.length) computeOverlay(vi);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [indexState, computeOverlay, visiblePlans.length, highlightedCol]);

  const handleEnter = (vi) => {
    setHoveredCol(vi + indexState.initialIndex);
    computeOverlay(vi);
  };

  const handleLeave = () => {
    setHoveredCol(null);
    const vi = highlightedCol - indexState.initialIndex;
    if (vi >= 0 && vi < visiblePlans.length) computeOverlay(vi);
  };

  const handleTap = (vi) => {
    const absIdx = vi + indexState.initialIndex;
    setHoveredCol((prev) => (prev === absIdx ? null : absIdx));
    computeOverlay(vi);
  };

  const canGoPrev = indexState.initialIndex > 0;
  const canGoNext = indexState.finalIndex < plans.length;

  const goPrev = () => {
    setHoveredCol(null);
    setIndexState((s) => ({
      initialIndex: s.initialIndex - 1,
      finalIndex: s.finalIndex - 1,
    }));
  };

  const goNext = () => {
    setHoveredCol(null);
    setIndexState((s) => ({
      initialIndex: s.initialIndex + 1,
      finalIndex: s.finalIndex + 1,
    }));
  };

  return (
    <div className="w-full">
      {(title || subtitle) && (
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          {title && (
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-gray-500 text-sm max-w-xl mx-auto">{subtitle}</p>
          )}
        </div>
      )}

      <div ref={wrapperRef} className="relative rounded-2xl bg-white">
        {/* Sliding column highlight overlay */}
        {overlayStyle && (
          <div
            className="absolute pointer-events-none"
            style={{
              left: overlayStyle.left,
              top: overlayStyle.top,
              width: overlayStyle.width,
              height: overlayStyle.height,
              border: `2px solid ${theme.highlightBorder}`,
              borderRadius: "12px",
              background: theme.highlightBg,
              zIndex: 10,
              transition: "left 0.18s ease, width 0.18s ease",
            }}
          />
        )}

        <section
          className="rounded-2xl border-2"
          style={{ borderColor: theme.tableBorder }}
        >
          {/* ── Header row ── */}
          <div className={`grid ${gridClass} `}>
            <div
              className="px-3 sm:px-5 py-4 sm:py-5 flex items-center gap-1.5 sm:gap-2"
              style={{ background: `${theme.highlightBg}` }}
            >
              <button
                onClick={goPrev}
                disabled={!canGoPrev}
                className="p-1 sm:p-1.5 rounded-lg border bg-white disabled:opacity-30 transition-colors lg:hidden"
                style={{ borderColor: theme.navBorder }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = theme.navHoverBorder;
                  e.currentTarget.style.color = theme.navHoverText;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = theme.navBorder;
                  e.currentTarget.style.color = "";
                }}
              >
                <ArrowLeft size={13} strokeWidth={canGoPrev ? 2 : 1.5} className="size-6" />
              </button>
              <button
                onClick={goNext}
                disabled={!canGoNext}
                className="p-1 sm:p-1.5 rounded-lg border bg-white disabled:opacity-30 transition-colors lg:hidden"
                style={{ borderColor: theme.navBorder }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = theme.navHoverBorder;
                  e.currentTarget.style.color = theme.navHoverText;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = theme.navBorder;
                  e.currentTarget.style.color = "";
                }}
              >
                <ArrowRight size={13} strokeWidth={canGoNext ? 2 : 1.5} className="size-6" />
              </button>
            </div>

            {visiblePlans.map((plan, vi) => {
              const absIdx = vi + indexState.initialIndex;
              const active = isActive(absIdx);
              return (
                <div
                  key={absIdx}
                  ref={(el) => (colRefs.current[vi] = el)}
                  onMouseEnter={() => handleEnter(vi)}
                  onMouseLeave={handleLeave}
                  onClick={() => handleTap(vi)}
                  className="px-2 sm:px-4 py-4 sm:py-5 flex flex-col items-center justify-center text-center cursor-pointer"
                  style={{ background: `${theme.highlightBg}` }}
                >
                  <span
                    className={`font-semibold leading-tight transition-colors duration-150 relative z-50 ${active ? "" : ""
                      }`}
                    style={{
                      color: active
                        ? theme.activeColName
                        : theme.inactiveColName,
                    }}
                  >
                    {plan.planName}
                  </span>

                  {plan.saveLabel && (
                    <div
                      className={`border-[1.5px] mt-3 relative z-50 font-medium text-[10px] md:text-[12px] px-1 sm:px-2 py-2 rounded-[1px] ${theme.savingBg}`}
                    >
                      {plan.saveLabel}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Features section label ── */}
          <div
            className={`grid ${gridClass} border-t`}
            style={{
              borderColor: theme.rowDivider,
            }}
          >
            <div className="px-3 sm:px-5 py-1">
              <span
                className="text-[18px] font-medium "
                style={{ color: theme.sectionLabelText }}
              >
                Features
              </span>
            </div>
            {visiblePlans.map((plan, vi) => (
              <div
                key={vi}
                onMouseEnter={() => handleEnter(vi)}
                onMouseLeave={handleLeave}
                className="py-1.5  relative z-20 space-y-1.5 px-5 text-center"
              >
                {plan.renewalNoteLine1 && (
                  <p className="text-[13px] font-normal text-[#535353]  leading-snug">
                    {plan.renewalNoteLine1}
                  </p>
                )}
                {plan.renewalNoteLine2 && (
                  <p className="text-[13px] font-normal text-[#535353] leading-snug">
                    {plan.renewalNoteLine2}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* ── Feature rows ── */}
          {features.map((feature, fi) => (
            <div
              key={fi}
              className={`grid ${gridClass} border-t`}
              style={{ borderColor: theme.rowDivider }}
            >
              <div className="px-3 sm:px-5 py-1.5 flex items-center">
                <span className="text-[14px] sm:text-[15px] text-[#020205] leading-tight">
                  {feature}
                </span>
              </div>
              {visiblePlans.map((plan, vi) => {
                const absIdx = vi + indexState.initialIndex;
                const active = isActive(absIdx);
                return (
                  <div
                    key={vi}
                    onMouseEnter={() => handleEnter(vi)}
                    onMouseLeave={handleLeave}
                    className="py-2.5 sm:py-3 flex items-center justify-center relative z-20"
                  >
                    <FeatureValue
                      value={plan.features[fi]}
                      active={active}
                      theme={theme}
                    />
                  </div>
                );
              })}
            </div>
          ))}

          {/* ── Price section label ── */}
          <div
            className={`grid ${gridClass} border-t`}
            style={{
              borderColor: theme.rowDivider,
            }}
          >
            <div className="px-3 sm:px-5 py-2.5 sm:py-3">
              <span
                className="text-[18px] font-medium "
                style={{ color: theme.sectionLabelText }}
              >
                Price
              </span>
            </div>
            {visiblePlans.map((_, vi) => (
              <div
                key={vi}
                onMouseEnter={() => handleEnter(vi)}
                onMouseLeave={handleLeave}
                className="py-2.5 sm:py-3 relative z-20"
              />
            ))}
          </div>

          {/* ── Price per month ── */}
          <div
            className={`grid ${gridClass} border-t`}
            style={{ borderColor: theme.rowDivider }}
          >
            <div className="px-3 sm:px-5 py-3 sm:py-4 flex items-center">
              <span className="text-[14px] sm:text-[15px] text-[#020205] leading-tight">
                Price per month
              </span>
            </div>
            {visiblePlans.map((plan, vi) => {
              const absIdx = vi + indexState.initialIndex;
              const active = isActive(absIdx);
              return (
                <div
                  key={vi}
                  onMouseEnter={() => handleEnter(vi)}
                  onMouseLeave={handleLeave}
                  className="py-3 sm:py-4  flex items-center justify-center relative z-20"
                >
                  <span
                    className="font-bold text-base sm:text-xl transition-colors duration-150"
                    style={{
                      color: active ? theme.activePrice : theme.inactivePrice,
                    }}
                  >
                    {plan.price}
                  </span>
                </div>
              );
            })}
          </div>

          {/* ── Renewal price ── */}
          <div
            className={`grid ${gridClass} border-t`}
            style={{ borderColor: theme.rowDivider }}
          >
            <div className="px-3 sm:px-5 py-3 sm:py-4 flex items-center">
              <span className="text-[14px] sm:text-[15px] text-[#020205] leading-tight">
                Renewal price
              </span>
            </div>
            {visiblePlans.map((plan, vi) => {
              const absIdx = vi + indexState.initialIndex;
              const active = isActive(absIdx);
              return (
                <div
                  key={vi}
                  onMouseEnter={() => handleEnter(vi)}
                  onMouseLeave={handleLeave}
                  className="py-3 sm:py-4 flex items-center justify-center relative z-20"
                >
                  <span
                    className="text-xs sm:text-sm font-medium transition-colors duration-150"
                    style={{
                      color: active
                        ? theme.activeRenewal
                        : theme.inactiveRenewal,
                    }}
                  >
                    {plan.renewalPrice ?? plan.price}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
        {/* ── CTA row ── */}
        <div
          className={`grid ${gridClass} border-t`}
          style={{ borderColor: theme.rowDivider }}
        >
          <div className="py-4 sm:py-5" />
          {visiblePlans.map((plan, vi) => {
            const absIdx = vi + indexState.initialIndex;
            const active = isActive(absIdx);
            return (
              <div
                key={vi}
                onMouseEnter={() => handleEnter(vi)}
                onMouseLeave={handleLeave}
                className="py-4 sm:py-5 flex items-center justify-center relative z-20 px-2 sm:px-4"
              >
                {plan.btnType === "button" ? (
                  <button
                    onClick={() => onBtnClick?.(plan, absIdx)}
                    className={`rounded-full text-xs sm:text-sm px-3 sm:px-7 py-2 sm:py-2.5 whitespace-nowrap font-medium transition-all duration-200 ${active
                      ? "opacity-100 translate-y-0"
                      : "lg:opacity-0 lg:translate-y-1 lg:pointer-events-none"
                      }`}
                    style={{
                      backgroundColor: theme.buttonBg,
                      color: theme.buttonText,
                    }}
                  >
                    {plan.buttonLabel ?? "Get Started"}
                  </button>
                ) : (
                  <Link
                    href={plan.buttonHref}
                    className={`rounded-full text-xs sm:text-sm px-3 sm:px-7 py-2 sm:py-2.5 whitespace-nowrap font-medium transition-all duration-200 ${active
                      ? "opacity-100 translate-y-0"
                      : "lg:opacity-0 lg:translate-y-1 lg:pointer-events-none"
                      }`}
                    style={{
                      backgroundColor: theme.buttonBg,
                      color: theme.buttonText,
                    }}
                  >
                    {plan.buttonLabel ?? "Get Started"}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
