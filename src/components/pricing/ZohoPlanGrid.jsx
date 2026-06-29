"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { useBillingCycle } from "@/context/BillingCycleContext";
import whmcsData from "../../../data/whmcs.json";

// Built once at module load — single O(n) pass over all products
const priceIndex = Object.fromEntries(
  whmcsData.products.product.map((p) => [
    p.slug,
    {
      monthly: p.pricing.NPR.monthly,
      annually: p.pricing.NPR.annually,
      triennially: p.pricing.NPR.triennially,
    },
  ])
);

const DEFAULT_SAVINGS = {
  monthly: "No Savings",
  annually: "50% Savings",
  triennially: "70% Savings",
};

const GRID_COLS = ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"];

// Internal carousel — not exported
function ScrollCarousel({ children, className }) {
  const ref = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [totalSlides, setTotalSlides] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const sync = () => {
      setTotalSlides(Math.ceil(el.scrollWidth / el.clientWidth));
      setActiveSlide(Math.round(el.scrollLeft / el.clientWidth));
    };

    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", sync);
      ro.disconnect();
    };
  }, []);

  const scrollTo = useCallback((index) => {
    ref.current?.scrollTo({ left: ref.current.clientWidth * index, behavior: "smooth" });
  }, []);

  return (
    <div className={className}>
      <div
        ref={ref}
        className="flex overflow-x-auto overscroll-x-contain gap-4 pb-4 [scrollbar-width:none] [-webkit-overflow-scrolling:touch]"
      >
        {children}
      </div>
      {totalSlides > 1 && (
        <div className="flex justify-center gap-2 mt-2">
          {Array.from({ length: totalSlides }, (_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                activeSlide === i ? "w-5 bg-gray-700" : "w-2 bg-gray-300"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Reusable Zoho plan grid / carousel.
 *
 * Props:
 *   plans[]        – { slug, buySlug?, title, motto, featured?, features[] }
 *                    slug must match whmcs.json product slug for price lookup
 *                    buySlug overrides slug in the purchase URL when they differ
 *   storeSlug      – WHMCS store segment, e.g. "bigin-crm"
 *   savingsMap     – { monthly, annually, triennially } savings label strings
 *   duration       – price suffix label, e.g. "user/mo"
 *   buttonName     – CTA button text
 *   activeBtn      – Tailwind classes for featured plan button
 *   inActiveBtn    – Tailwind classes for non-featured plan button
 *   className      – outer wrapper classes
 */
export default function ZohoPlanGrid({
  plans = [],
  storeSlug = "",
  duration = "user/mo",
  buttonName = "Buy Now",
  savingsMap = DEFAULT_SAVINGS,
  activeBtn = "bg-[#103C46]",
  inActiveBtn = "text-[#103C46]! border-gray-300",
  className,
}) {
  const { billingCycle } = useBillingCycle();

  const forceCarousel = plans.length > 4;
  const colsClass = GRID_COLS[Math.min(plans.length, 4)];

  const cards = plans.map((plan) => {
    const row = priceIndex[plan.slug] ?? {};
    const price = row[billingCycle] ?? 0;
    const savings = savingsMap[billingCycle] ?? "No Savings";
    const buySlug = plan.buySlug ?? plan.slug;
    const buyLink = `https://myaccount.nestwebhost.com/store/${storeSlug}/${buySlug}?billingcycle=${billingCycle}`;

    return (
      <div key={plan.slug} className="min-w-75  flex-1">
        <EachPlans
          activeBtn={activeBtn}
          inActiveBtn={inActiveBtn}
          height="min-height-fit"
          productTitle={plan.title}
          productMoto={plan.motto}
          featured={plan.featured ?? false}
          price={price}
          billingCycle={billingCycle}
          buyLink={buyLink}
          duration={duration}
          buttonName={buttonName}
          savings={savings}
        >
          {plan.features ? (
            <ul className="space-y-4 mt-4">
              {plan.features.map((item, idx) =>
                item.divider ? (
                  <li key={idx}>
                    <div className="h-px w-full bg-gray-200 my-2" />
                  </li>
                ) : (
                  <li key={idx} className="flex items-start gap-1">
                    <Check size={18} color="#00A871" strokeWidth={2} className="mt-0.5 shrink-0" />
                    <span
                      className={cn(item.bg, "text-[16px]")}
                      dangerouslySetInnerHTML={{ __html: item.feature }}
                    />
                  </li>
                )
              )}
            </ul>
          ) : (plan.children ?? null)}
        </EachPlans>
      </div>
    );
  });

  // >4 plans: carousel on all screen sizes
  if (forceCarousel) {
    return <ScrollCarousel className={className}>{cards}</ScrollCarousel>;
  }

  // ≤4 plans: carousel on mobile, grid on desktop
  return (
    <div className={className}>
      <ScrollCarousel className="lg:hidden">{cards}</ScrollCarousel>
      <div className={cn("hidden lg:grid grid-cols-1 gap-4", colsClass)}>{cards}</div>
    </div>
  );
}
