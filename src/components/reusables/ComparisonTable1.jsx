"use client";

import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import whmcsData from "../../../data/whmcs.json";

function cn(...inputs) {
    return inputs.filter(Boolean).join(" ");
}

function buildPlansFromSlugs(slugs, options, planInfo, hostingType, customPeriod) {
    const products = whmcsData.products.product;

    return slugs.map((slug, index) => {
        const product = products.find((p) => {
            const slugMatch = p.slug === slug;
            if (!slugMatch) return false;
            const type = hostingType?.[index];
            if (type) return p.type === type;
            return true;
        });

        if (!product) {
            console.warn(
                `[ComparisonTable] No product found for slug: "${slug}"${hostingType?.[index] ? ` + type: "${hostingType[index]}"` : ""}`,
            );
            return {
                id: slug,
                name: planInfo?.title[index] ?? "N/A",
                prices: {},
                totalFormattedPrices: {},
                period: customPeriod?.[index] ?? "/month",
                description: planInfo?.description[index] ?? "",
                product_url: "#",
            };
        }

        const npr = product?.pricing?.NPR;
        const priceMap = {};
        const totalFormattedPrices = {};

        options.forEach((opt) => {
            const rawPrice = npr[opt.value];
            const val = parseFloat(rawPrice);

            if (val < 0 || isNaN(val)) {
                priceMap[opt.value] = "N/A";
                totalFormattedPrices[opt.value] = "N/A";
            } else {
                priceMap[opt.value] = `${(val / opt.divisor).toLocaleString("en-NP", {
                    maximumFractionDigits: 0,
                })}`;
                totalFormattedPrices[opt.value] = `${val.toLocaleString("en-NP", {
                    maximumFractionDigits: 0,
                })}`;
            }
        });

        return {
            id: slug,
            name: planInfo?.title[index] ?? product.name,
            prices: priceMap,
            totalFormattedPrices,
            period: customPeriod?.[index] ?? "/month",
            description: planInfo?.description[index] ?? product.description,
            product_url: product.product_url,
        };
    });
}

const CheckIcon = () => (
    <svg width="17" height="21" viewBox="0 0 22 22" fill="none" className="mx-auto" aria-hidden="true">
        <circle cx="11" cy="11" r="10" fill="#1A326D" />
        <path d="M6.5 11.5l3 3 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CrossIcon = () => (
    <svg width="18" height="18" viewBox="0 0 22 22" className="mx-auto" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="10" fill="#1F2937" opacity="0.7" />
        <path d="M7.5 7.5l7 7M14.5 7.5l-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const InfinityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={18} viewBox="0 0 24 24" className="mx-auto text-[#2E4800]">
        <path
            fill="currentColor"
            d="M18.6 6.62C21.58 6.62 24 9 24 12c0 2.96-2.42 5.37-5.4 5.37c-1.45 0-2.8-.56-3.82-1.57L12 13.34l-2.83 2.51c-.97.97-2.33 1.53-3.77 1.53C2.42 17.38 0 14.96 0 12s2.42-5.38 5.4-5.38c1.44 0 2.8.56 3.82 1.58L12 10.66l2.83-2.51c.97-.97 2.33-1.53 3.77-1.53M7.8 14.39L10.5 12L7.84 9.65c-.68-.68-1.53-1.03-2.44-1.03C3.53 8.62 2 10.13 2 12s1.53 3.38 3.4 3.38c.91 0 1.76-.35 2.4-.99m8.4-4.78L13.5 12l2.66 2.35c.68.68 1.54 1.03 2.44 1.03c1.87 0 3.4-1.51 3.4-3.38s-1.53-3.38-3.4-3.38c-.91 0-1.76.35-2.4.99"
        />
    </svg>
);

function CellValue({ row, idx }) {
    const value = row.values[idx];
    let content;

    if (row.infinite || row.mixedInfinite?.[idx] || value === "∞") {
        content = <InfinityIcon />;
    } else if (typeof value === "boolean") {
        content = value ? <CheckIcon /> : <CrossIcon />;
    } else if (typeof value === "string" && value !== "") {
        content = <span className="text-sm font-medium text-slate-800">{value}</span>;
    } else {
        content = <span className="text-xs text-slate-400">N/A</span>;
    }

    return (
        <div className="flex items-center justify-center overflow-visible min-w-5">
            {content}
        </div>
    );
}

// On lg+ show max 4 columns so slider is always active when plans > 4
const MAX_VISIBLE_COLS_LG = 4;
const FEATURED_LIGHT = "";
const FEATURED_DARK = "";
const FEATURED_BORDER = "";
const NON_FEATURED_BG = "#ffffff";

const PLAN_PARAM_TO_BILLING = {
    annually: "annually",
    anually: "annually",
    semiannually: "semiannually",
    "semi-annual": "semiannually",
    triennially: "triennially",
    "tri-anually": "triennially",
    triannually: "triennially",
};

const BILLING_TO_PLAN_PARAM = {
    annually: "annually",
    triennially: "triennially",
    semiannually: "semiannually",
};

const BILLING_CYCLE_DURATION_TEXT = {
    monthly: "1 month",
    quarterly: "3 months",
    semiannually: "6 months",
    annually: "1 full year",
    biennially: "2 full years",
    triennially: "3 full years",
};

const SWIPE_THRESHOLD = 40;
const SWIPE_VERTICAL_RATIO = 1.5;

export default function ComparisonTable1({
    slugs,
    sections,
    billingOptions,
    planInfo,
    featuredIndex,
    hostingType,
    baseMonthlyPrices,
    customPeriod,
}) {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const planParam = searchParams.get("plan")?.toLowerCase() ?? "";
    const billingFromPlan = PLAN_PARAM_TO_BILLING[planParam];

    const [billing, setBilling] = useState(billingFromPlan ?? billingOptions[0].value);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [colsVisible, setColsVisible] = useState(MAX_VISIBLE_COLS_LG);
    const [openSections, setOpenSections] = useState({});
    const [windowWidth, setWindowWidth] = useState(0);

    const urlUpdateTimer = useRef(null);
    const startX = useRef(null);
    const startY = useRef(null);
    const [dragOffset, setDragOffset] = useState(0);
    const isDragging = useRef(false);
    const isMouseDown = useRef(false);
    const sliderWrapperRef = useRef(null);

    const plans = buildPlansFromSlugs(slugs || [], billingOptions, planInfo, hostingType, customPeriod);

    const prevPlanParam = useRef(planParam);
    useEffect(() => {
        if (planParam !== prevPlanParam.current) {
            prevPlanParam.current = planParam;
            if (billingFromPlan && billingFromPlan !== billing) {
                setBilling(billingFromPlan);
            }
        }
    }, [planParam, billingFromPlan, billing]);

    const handleBillingSelect = (next) => {
        setBilling(next);

        if (urlUpdateTimer.current) clearTimeout(urlUpdateTimer.current);
        urlUpdateTimer.current = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString());
            const planValue = BILLING_TO_PLAN_PARAM[next];
            if (planValue) {
                params.set("plan", planValue);
            } else {
                params.delete("plan");
            }
            const query = params.toString();
            if (typeof window !== "undefined") {
                const nextUrl = query ? `${pathname}?${query}` : pathname;
                window.history.replaceState(null, "", nextUrl);
            } else {
                router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
            }
        }, 300);
    };

    useEffect(() => {
        if (sections) {
            const initial = {};
            sections.forEach((s) => (initial[s.id] = true));
            setOpenSections(initial);
        }
    }, [sections]);

    const toggleSection = (id) =>
        setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

    useEffect(() => {
        const update = () => {
            const w = window.innerWidth;
            setWindowWidth(w);
            let visible;
            if (w >= 1024) visible = Math.min(MAX_VISIBLE_COLS_LG, plans.length);
            else if (w >= 640) visible = Math.min(2, plans.length);
            else visible = 1;
            setColsVisible(visible);
            setCurrentIndex((i) => Math.min(i, Math.max(0, plans.length - visible)));
        };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [plans.length]);

    useEffect(() => {
        const onMouseUp = () => {
            if (!isMouseDown.current) return;
            commitDrag();
        };
        window.addEventListener("mouseup", onMouseUp);
        return () => window.removeEventListener("mouseup", onMouseUp);
    });

    const isLg = windowWidth >= 1024;
    const isSlider = plans.length > colsVisible;
    const maxIndex = Math.max(0, plans.length - colsVisible);
    const prev = () => setCurrentIndex((i) => Math.max(0, i - 1));
    const next = () => setCurrentIndex((i) => Math.min(maxIndex, i + 1));

    const clampedDrag = (dx) => {
        const wrapperWidth = sliderWrapperRef.current?.clientWidth ?? window.innerWidth;
        const colWidth = wrapperWidth / colsVisible;
        const maxDrag = currentIndex * colWidth;
        const minDrag = -(maxIndex - currentIndex) * colWidth;
        return Math.max(minDrag, Math.min(maxDrag, dx));
    };

    const commitDrag = () => {
        if (Math.abs(dragOffset) >= SWIPE_THRESHOLD) {
            if (dragOffset < 0) {
                setCurrentIndex((i) => Math.min(maxIndex, i + 1));
            } else {
                setCurrentIndex((i) => Math.max(0, i - 1));
            }
        }
        startX.current = null;
        startY.current = null;
        isDragging.current = false;
        isMouseDown.current = false;
        setDragOffset(0);
    };

    const handleTouchStart = (e) => {
        if (!isSlider) return;
        startX.current = e.touches[0].clientX;
        startY.current = e.touches[0].clientY;
        isDragging.current = false;
        setDragOffset(0);
    };

    const handleTouchMove = (e) => {
        if (!isSlider || startX.current === null || startY.current === null) return;
        const dx = e.touches[0].clientX - startX.current;
        const dy = e.touches[0].clientY - startY.current;
        if (!isDragging.current && Math.abs(dy) > Math.abs(dx) * SWIPE_VERTICAL_RATIO) {
            startX.current = null;
            return;
        }
        isDragging.current = true;
        e.preventDefault();
        setDragOffset(clampedDrag(dx));
    };

    const handleTouchEnd = () => {
        if (!isSlider || startX.current === null) return;
        commitDrag();
    };

    const handleMouseDown = (e) => {
        if (!isSlider) return;
        if (e.button !== 0) return;
        isMouseDown.current = true;
        isDragging.current = false;
        startX.current = e.clientX;
        startY.current = e.clientY;
        setDragOffset(0);
        e.preventDefault();
    };

    const handleMouseMove = (e) => {
        if (!isSlider || !isMouseDown.current || startX.current === null) return;
        const dx = e.clientX - startX.current;
        isDragging.current = true;
        setDragOffset(clampedDrag(dx));
    };

    const handleMouseUp = () => {
        if (!isSlider || !isMouseDown.current) return;
        commitDrag();
    };

    const handleClick = (e) => {
        if (isDragging.current && Math.abs(dragOffset) > 4) {
            e.preventDefault();
            e.stopPropagation();
        }
    };

    const getLabelWidth = () => {
        if (windowWidth >= 1280) return "200px";
        if (windowWidth >= 1024) return "160px";
        if (windowWidth >= 640) return "120px";
        return "96px";
    };
    const labelWidth = getLabelWidth();

    const translatePct = currentIndex * (100 / plans.length);

    const SliderTrackStyle = isSlider
        ? {
            transform: `translateX(calc(-${translatePct}% + ${dragOffset}px))`,
            transition: isDragging.current ? "none" : "transform 0.35s ease-in-out",
            width: `${(plans.length / colsVisible) * 100}%`,
        }
        : undefined;

    const featuredColStyle = (isFeatured, extra, lgOnly = false) => {
        const applyHighlight = isFeatured && (!lgOnly || isLg);
        return {
            background: applyHighlight ? FEATURED_LIGHT : "transparent",
            borderLeft: applyHighlight ? FEATURED_BORDER : undefined,
            borderRight: applyHighlight ? FEATURED_BORDER : undefined,
            ...(isSlider
                ? { width: `${100 / plans.length}%`, flexShrink: 0 }
                : { flex: "1 1 0", minWidth: 0 }),
            ...extra,
        };
    };

    const dragProps = {
        onTouchStart: handleTouchStart,
        onTouchMove: handleTouchMove,
        onTouchEnd: handleTouchEnd,
        onMouseDown: handleMouseDown,
        onMouseMove: handleMouseMove,
        onMouseUp: handleMouseUp,
        onClick: handleClick,
    };

    return (
        <div className="container bg-white pt-4 lg:pt-12 pb-5" id="comparePlans">
            <div className="mx-auto">
                <div className="w-full relative">
                    {/* ── Title ── */}
                    <div className="mx-auto pb-0 lg:pb-4">
                        <h2 className="font-semibold heading2 text-slate-900 pt-2 lg:pt-6">
                            Compare Plans and Features
                        </h2>
                    </div>

                    <div className="sticky top-0 z-30 bg-white">
                        {/* ── Combined header block ── */}
                        <div className="flex w-full items-stretch">
                            <div
                                className="shrink-0 pr-2 lg:pr-4 flex flex-col justify-end pb-3"
                                style={{ width: labelWidth, background: NON_FEATURED_BG }}
                            >
                                <div
                                    className="text-[20px] xl:text-[28px] font-medium text-[#130032] mb-4"
                                    style={{ display: isLg ? "block" : "none" }}
                                >
                                    Select Plan
                                </div>

                                <div className="flex flex-col xl:flex-row-reverse w-full bg-[#ebeaf8] p-1 rounded-sm"

                                >
                                    {billingOptions.map((option) => (
                                        <button
                                            key={option.value}
                                            type="button"
                                            onClick={() => handleBillingSelect(option.value)}
                                            title={`View ${option.label} billing`}
                                            aria-label={`View ${option.label} billing`}
                                            className={cn(
                                                "flex-1 rounded-sm cursor-pointer px-1 lg:px-1 py-2 text-[11px] lg:text-[13px] font-semibold transition-all duration-200 text-center",
                                                billing === option.value
                                                    ? "text-white shadow-sm" // 1. Swapped background utilities to handle the new gradient contrast nicely
                                                    : "bg-transparent text-slate-600 hover:bg-black/5"
                                            )}
                                            // 2. Conditionally inject the background linear gradient style when active
                                            style={
                                                billing === option.value
                                                    ? { background: "linear-gradient(261.57deg, #8176F0 1.82%, #0078D4 170.92%)" }
                                                    : undefined
                                            }
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>

                                {isSlider && (
                                    <div className="flex gap-2 mt-4 justify-center lg:justify-start">
                                        <button
                                            onClick={prev}
                                            disabled={currentIndex === 0}
                                            className={cn(
                                                "p-1.5 cursor-pointer rounded-full border border-gray-300 transition-all",
                                                currentIndex === 0 ? "opacity-20" : "hover:bg-gray-100",
                                            )}
                                            title="Previous plans"
                                            aria-label="Previous Plans"
                                        >
                                            <ChevronLeft size={22} />
                                        </button>
                                        <button
                                            onClick={next}
                                            disabled={currentIndex >= maxIndex}
                                            className={cn(
                                                "p-1.5 cursor-pointer rounded-full border border-gray-300 transition-all",
                                                currentIndex >= maxIndex ? "opacity-20" : "hover:bg-gray-100",
                                            )}
                                            title="Next plans"
                                            aria-label="Next Plans"
                                        >
                                            <ChevronRight size={22} />
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* ── Plan columns ── */}
                            <div
                                className="flex-1 min-w-0 overflow-hidden"
                                ref={sliderWrapperRef}
                                style={{ touchAction: isSlider ? "pan-y" : undefined }}
                                {...dragProps}
                            >
                                <div className="flex items-stretch" style={SliderTrackStyle}>
                                    {plans.map((plan, planIdx) => {
                                        const isFeatured = featuredIndex !== undefined && planIdx === featuredIndex;
                                        return (
                                            <div
                                                key={plan.id}
                                                className="flex flex-col mt-2"
                                                style={{
                                                    background: isFeatured && isLg ? FEATURED_LIGHT : NON_FEATURED_BG,
                                                    borderLeft: isFeatured && isLg ? FEATURED_BORDER : undefined,
                                                    borderRight: isFeatured && isLg ? FEATURED_BORDER : undefined,
                                                    borderTop: isFeatured && isLg ? FEATURED_BORDER : undefined,
                                                    borderRadius: isFeatured && isLg ? "6px 6px 0 0" : undefined,
                                                    ...(isSlider
                                                        ? { width: `${100 / plans.length}%`, flexShrink: 0 }
                                                        : { flex: "1 1 0", minWidth: 0 }),
                                                }}
                                            >
                                                {isLg ? (
                                                    <div className="h-8 flex flex-col justify-center">
                                                        {isFeatured ? (
                                                            <>
                                                                <div className="flex items-center px-2 lg:px-3 xl:px-4 flex-1">
                                                                    <span className="text-[#7876EE] text-[12px] font-semibold uppercase tracking-normal select-none">
                                                                        Top Choice
                                                                    </span>
                                                                </div>
                                                            </>
                                                        ) : (
                                                            <div className="h-8" />
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="h-0" />
                                                )}

                                                {/* Plan info */}
                                                <div className="flex flex-col flex-1 px-2 lg:px-3 xl:px-4 pb-3 pt-0.5 sm:pt-1 lg:pt-2">
                                                    {!isLg && (
                                                        <div className="mb-1 h-7 flex items-center">
                                                            {isFeatured && (
                                                                <span
                                                                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[13px] font-semibold select-none leading-none text-[#335100]"
                                                                    style={{
                                                                        color: "#1a3000",
                                                                        animation: "topChoiceBlink 1.4s ease-in-out infinite",
                                                                    }}
                                                                >
                                                                    <style>{`
                                    @keyframes topChoiceBlink {
                                      0%, 100% { background: #94c047; }
                                      50% { background: #b5d67c; }
                                    }
                                  `}</style>
                                                                    Top Choice
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}

                                                    <p className="mb-2 text-[22px] font-semibold text-[#202124] leading-tight select-none">
                                                        {plan.name}
                                                    </p>

                                                    <div className="flex items-baseline font-medium gap-0.5 flex-wrap text-[#1F2937]">
                                                        <span className="text-3xl font-semibold select-none">
                                                            <span className="font-bold mr-0.5 text-[15px]">रु</span>
                                                            {plan.prices[billing]}
                                                        </span>
                                                        <span className="text-[15px] font-medium select-none">{plan.period}</span>
                                                    </div>

                                                    {baseMonthlyPrices &&
                                                        (baseMonthlyPrices[plan.id] || baseMonthlyPrices[plan.id.toLowerCase()]) && (
                                                            <></>
                                                        )}

                                                    <div className="h-8 mb-2 text-[13px] font-medium text-[#2f3a49] flex items-center">
                                                        {billing !== "monthly" && plan.totalFormattedPrices[billing] !== "N/A" && (
                                                            <span className="wrap-break-word select-none">
                                                                You pay{" "}
                                                                <span className="font-bold text-[11px]">रु</span>{" "}
                                                                {plan.totalFormattedPrices[billing]} today for{" "}
                                                                {BILLING_CYCLE_DURATION_TEXT[billing]}.
                                                            </span>
                                                        )}
                                                    </div>

                                                    <a
                                                        style={{
                                                            background: isFeatured
                                                                ? "linear-gradient(261.57deg, #8176F0 1.82%, #0078D4 170.92%)"
                                                                : "transparent"
                                                        }}
                                                        href={`${plan.product_url}?billingcycle=${billing}`}
                                                        rel="noopener noreferrer"
                                                        className={cn(
                                                            "w-full rounded-3xl py-2 lg:py-3 text-sm font-bold transition-colors text-center block border border-gray-200",
                                                            isFeatured ? "text-white" : "text-black"
                                                        )}
                                                        title={`Buy ${plan.name} with ${billing} billing`}
                                                        aria-label={`Buy ${plan.name} with ${billing} billing`}
                                                        draggable={false}
                                                    >
                                                        Buy Now
                                                    </a>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── Top gap filler ── */}
                    <div className="flex w-full" style={{ height: "1rem" }} {...dragProps}>
                        <div className="shrink-0" style={{ width: labelWidth }} />
                        <div className="flex-1 min-w-0 overflow-hidden">
                            <div className="flex h-full" style={SliderTrackStyle}>
                                {plans.map((_, idx) => {
                                    const isFeatured = featuredIndex !== undefined && idx === featuredIndex;
                                    return (
                                        <div key={idx} className="h-full" style={featuredColStyle(isFeatured, undefined, true)} />
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* ── Comparison Sections ── */}
                    <div
                        className="flex flex-col"
                        style={{ touchAction: isSlider ? "pan-y" : undefined }}
                        {...dragProps}
                    >
                        {sections?.map((section, sectionIndex) => {
                            const isOpen = openSections[section.id] ?? true;
                            const isLastSection = sectionIndex === (sections?.length ?? 0) - 1;

                            return (
                                <div key={section.id}>
                                    {/* Section header */}
                                    <div
                                        onClick={(e) => {
                                            if (isDragging.current && Math.abs(dragOffset) > 4) return;
                                            toggleSection(section.id);
                                        }}
                                        className="flex w-full items-stretch overflow-hidden cursor-pointer select-none"
                                    >
                                        <div
                                            className="shrink-0 flex rounded-l-md items-center gap-2 px-3 lg:px-4 xl:px-4 py-2 bg-[#F3F4F6] text-black"
                                            style={{ width: labelWidth }}
                                        >
                                            <ChevronDown
                                                className={cn(
                                                    "transition-transform font-bold duration-100 shrink-0 w-4",
                                                    !isOpen && "-rotate-90",
                                                )}
                                            />
                                            <span className="text-base md:text-[14px] 3xl:text-base font-bold tracking-wider whitespace-nowrap z-20">
                                                {section.title}
                                            </span>
                                        </div>

                                        <div className="flex-1 min-w-0 overflow-hidden">
                                            <div className="flex h-full" style={SliderTrackStyle}>
                                                {plans.map((_, idx) => {
                                                    const isFeatured = featuredIndex !== undefined && idx === featuredIndex;
                                                    const isLastCell = idx === plans.length - 1;
                                                    return (
                                                        <div
                                                            key={idx}
                                                            className={cn("py-3", isLastCell && "rounded-r-md")}
                                                            style={{
                                                                backgroundColor: "#F3F4F6",
                                                                backgroundImage:
                                                                    isFeatured && isLg
                                                                        ? `linear-gradient(${FEATURED_DARK}, ${FEATURED_DARK})`
                                                                        : undefined,
                                                                borderLeft: isFeatured && isLg ? FEATURED_BORDER : undefined,
                                                                borderRight: isFeatured && isLg ? FEATURED_BORDER : undefined,
                                                                ...(isSlider
                                                                    ? { width: `${100 / plans.length}%`, flexShrink: 0 }
                                                                    : { flex: "1 1 0", minWidth: 0 }),
                                                            }}
                                                        />
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Data rows */}
                                    <div
                                        className={cn(
                                            "overflow-hidden transition-all duration-300",
                                            isOpen ? "max-h-[5000px] opacity-100" : "max-h-0 opacity-0",
                                        )}
                                    >
                                        {section.rows.map((row, rowIndex) => {
                                            const isLastRow = rowIndex === section.rows.length - 1;
                                            return (
                                                <div
                                                    key={row.label}
                                                    className="flex items-stretch border-b border-slate-100 hover:bg-slate-50/40 transition-colors"
                                                >
                                                    <p
                                                        className="shrink-0 flex items-center px-3 lg:px-4 xl:px-4 py-2.5 font-semibold text-slate-700 text-xs lg:text-sm select-none"
                                                        style={{ width: labelWidth }}
                                                    >
                                                        {row.label}
                                                    </p>

                                                    <div className="flex-1 min-w-0 overflow-hidden">
                                                        <div className="flex h-full" style={SliderTrackStyle}>
                                                            {plans.map((_, idx) => {
                                                                const isFeatured = featuredIndex !== undefined && idx === featuredIndex;
                                                                const applyHighlight = isFeatured && isLg;
                                                                return (
                                                                    <div
                                                                        key={idx}
                                                                        className="flex items-center justify-center"
                                                                        style={{
                                                                            background: applyHighlight ? FEATURED_LIGHT : "transparent",
                                                                            borderLeft: applyHighlight ? FEATURED_BORDER : undefined,
                                                                            borderRight: applyHighlight ? FEATURED_BORDER : undefined,
                                                                            borderBottom:
                                                                                isLastSection && isLastRow && applyHighlight ? "" : undefined,
                                                                            ...(isSlider
                                                                                ? { width: `${100 / plans.length}%`, flexShrink: 0 }
                                                                                : { flex: "1 1 0", minWidth: 0 }),
                                                                        }}
                                                                    >
                                                                        <CellValue row={row} idx={idx} />
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Inter-section gap filler */}
                                    {!isLastSection && (
                                        <div className="flex w-full" style={{ height: "1.5rem" }}>
                                            <div className="shrink-0" style={{ width: labelWidth }} />
                                            <div className="flex-1 min-w-0 overflow-hidden">
                                                <div className="flex h-full" style={SliderTrackStyle}>
                                                    {plans.map((_, idx) => {
                                                        const isFeatured = featuredIndex !== undefined && idx === featuredIndex;
                                                        return (
                                                            <div
                                                                key={idx}
                                                                className="h-full"
                                                                style={featuredColStyle(isFeatured, undefined, true)}
                                                            />
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* ── Bottom padding expander ── */}
                    <div className="flex w-full" style={{ height: "30px" }} {...dragProps}>
                        <div className="shrink-0" style={{ width: labelWidth }} />
                        <div className="flex-1 min-w-0 overflow-hidden">
                            <div className="flex h-full" style={SliderTrackStyle}>
                                {plans.map((_, idx) => {
                                    const isFeatured = featuredIndex !== undefined && idx === featuredIndex;
                                    const applyHighlight = isFeatured && isLg;
                                    return (
                                        <div
                                            key={idx}
                                            className="h-full"
                                            style={{
                                                background: applyHighlight ? FEATURED_LIGHT : "transparent",
                                                borderLeft: applyHighlight ? FEATURED_BORDER : undefined,
                                                borderRight: applyHighlight ? FEATURED_BORDER : undefined,
                                                borderBottom: applyHighlight ? FEATURED_BORDER : undefined,
                                                borderRadius: applyHighlight ? "0 0 6px 6px" : undefined,
                                                ...(isSlider
                                                    ? { width: `${100 / plans.length}%`, flexShrink: 0 }
                                                    : { flex: "1 1 0", minWidth: 0 }),
                                            }}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}