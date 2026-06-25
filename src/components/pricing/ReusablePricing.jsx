"use client";

import EachPlans from "@/components/reusables/universal/EachPlans";
import { cn } from "@/lib/utils";
import { useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import whmcsData from "../../../data/whmcs.json";

// ----------------------------------------------------------------------
// Custom hook: Fetch prices from imported JSON (runs once)
// ----------------------------------------------------------------------
const usePlanPrices = (plans) => {
  const [prices, setPrices] = useState({});

  useMemo(() => {
    const data = whmcsData.products.product;
    const extracted = {};
    
    plans.forEach((plan) => {
      const item = data.find((product) => product.slug === plan.slug);
      if (item) {
        extracted[plan.slug] = {
          monthly: item.pricing.NPR.monthly,
          annually: item.pricing.NPR.annually,
          triennially: item.pricing.NPR.triennially,
        };
      }
    });
    
    setPrices(extracted);
  }, []);

  return prices;
};

// ----------------------------------------------------------------------
// Reusable PricingPlans component
// ----------------------------------------------------------------------
const ReusablePricing = ({
  // Content
  title = "Choose the Best Web Hosting Plan",
  titleHighlight = "Web Hosting",
  subtitle = "Launch and grow with reliable web hosting in Nepal optimized for uptime, security, and seamless performance.",
  plans = [],
  featuresTitle = "All plans billed monthly",
  currencyLabel = "All Price in NPR",
  disclaimer = "",

  // Offer / billing
  activeOffer = "nestnew81",
  refFrom = "none",
  defaultBillingCycle = "triennially",

  // Styling
  featuredPlanSlug = "cloud-babaal",
  featuredCardClassName = "border-[4px]! border-[#1A73E8] rounded-2xl",
  normalCardClassName = "",
  containerClassName,

  // Optional slot rendered between the heading and billing toggle
  headerExtra = null,

  // **DYNAMIC BUY LINK**
  // Prop: generateBuyLink(planSlug, billingCycle) => string
  getBuyLink,
}) => {
  // --- State ---
  const [billingCycle, setBillingCycle] = useState(defaultBillingCycle);
  const reference = useRef(null);

  // Extract prices for the current set of plans
  const updatedPrices = usePlanPrices(plans);

  // --- Carousel & Grid Logic ---
  const totalPlans = plans.length;
  const showGridOnDesktop = totalPlans <= 4; // grid on lg+, carousel below

  const carouselOptions = useMemo(() => {
    const base = {
      loop: false,
      align: "start",
      slidesToScroll: 1,
      breakpoints: {
        "(min-width: 768px)": { slidesToScroll: 2 },
      },
    };
    if (totalPlans > 4) {
      base.breakpoints["(min-width: 1024px)"] = { slidesToScroll: 4 };
    }
    return base;
  }, [totalPlans]);

  const [emblaRef, emblaApi] = useEmblaCarousel(carouselOptions);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const onSelect = useMemo(() => {
    return () => {
      if (!emblaApi) return;
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  const scrollTo = (index) => emblaApi && emblaApi.scrollTo(index);

  // --- Helpers ---
  const getPrice = (slug) => {
    if (!updatedPrices[slug]) return 0;
    return updatedPrices[slug][billingCycle] || 0;
  };

  const getSavings = (offerActive) => {
    if (billingCycle === "monthly") return offerActive ? "10% Savings" : "No Savings";
    if (billingCycle === "annually") return offerActive ? "60% Savings" : "50% Savings";
    return offerActive ? "80% Savings" : "70% Savings";
  };

  // --- Dynamic Buy Link ---
  const buildBuyLink = (planSlug) => {
    // If the user supplied a custom generator, use it
    if (typeof getBuyLink === "function") {
      return getBuyLink(planSlug, billingCycle, { refFrom, activeOffer });
    }

    // Otherwise fall back to a sensible default (Nest Webhost pattern)
    const base = "https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting";
    const cycle = billingCycle; // already 'monthly', 'annually', 'triennially'
    const promo = refFrom ? `&promocode=${refFrom.toUpperCase()}` : "";
    return `${base}/${planSlug}&billingcycle=${cycle}${promo}`;
  };

  const gridCols =
    totalPlans === 2 ? "lg:grid-cols-2" : totalPlans === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";

  // --- Render ---
  return (
    <section ref={reference} className={`py-12 bg-[#F8F9FA] flex justify-between items-start ${containerClassName}`}>
      <div className="container mx-auto">
        {/* Heading */}
        <div className="mx-auto flex flex-col gap-2 sm:gap-2 items-center">
          <h2 className="text-center" id="plans">
            {title.split(titleHighlight)[0]}
            <span className="text-[#2267ee]">{titleHighlight}</span>
            {title.split(titleHighlight)[1] ?? ""}
          </h2>
          <p className="text-center text-[#424B57] font-normal text-base md:text-lg max-w-4xl">
            {subtitle}
          </p>
        </div>


        {headerExtra}

             {scrollSnaps.length > 1 && (
            <div className="flex justify-center my-6 mt-10 gap-2" role="tablist">
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === selectedIndex ? "bg-[#2F487F] w-14" : "bg-[#2F487F]/20 w-8"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

        {/* Billing Toggle + Money‑back / Support */}
        <div className="flex justify-between mb-4 mt-8 items-center gap-10 flex-wrap">
          <div className="flex hidden lg:block gap-4 items-center flex-wrap">
            <p className="flex gap-2 items-center text-sm text-gray-600">
              <span>30-day money-back guarantee</span>
            </p>
            <p className="flex gap-2 items-center text-sm text-gray-600">
              <span>24/7 support</span>
            </p>
            <p className="flex gap-2 items-center text-sm text-gray-600">
              <span>Cancel anytime</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-nowrap text-gray-600">
              {billingCycle === "annually" ? "Annual (Save 50%)" : "Triannual (Save 70%)"}
            </span>

            <div className="flex items-center justify-center relative">
              <div className="flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 relative items-center">
                <button
                  onClick={() => setBillingCycle("annually")}
                  className={cn(
                    "whitespace-nowrap py-2 px-4 rounded-[36px] transition-all duration-300 cursor-pointer text-[16px] font-medium md:font-bold",
                    billingCycle === "annually"
                      ? "bg-linear-to-r from-[#1A326D] to-[#045DC3] text-white"
                      : "hover:bg-gray-100/75"
                  )}
                >
                  Annually
                </button>
                <button
                  onClick={() => setBillingCycle("triennially")}
                  className={cn(
                    "whitespace-nowrap py-2 px-4 rounded-[36px] transition-all duration-300 cursor-pointer text-[16px] font-medium md:font-bold",
                    billingCycle === "triennially"
                      ? "bg-linear-to-r from-[#1A326D] to-[#045DC3] text-white"
                      : "hover:bg-gray-100/75"
                  )}
                >
                  Tri-Annually
                </button>
                <div className="md:hidden absolute -top-[23px] right-[58px] text-white font-medium z-[1]">
                  {refFrom === activeOffer ? "80% off" : "70% off"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================= */}
        {/*  CAROUSEL – visible on ALL screens if >4,     */}
        {/*  or only on small/medium if ≤4                */}
        {/* ============================================= */}
        <div className={cn(totalPlans > 4 ? "block" : "lg:hidden", "mt-6")}>

     

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex ">
              {plans.map((plan) => {
                const isFeatured = plan.slug === featuredPlanSlug;
                const offerActive = refFrom === activeOffer;
                return (
                  <div
                    key={plan.slug}
                    className="flex-[0_0_100%] rounded-2xl bg-white min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_25%]"
                  >
                    <EachPlans
                      height=""
                      border={isFeatured ? featuredCardClassName : normalCardClassName}
                      productTitle={plan.name}
                      productMoto={plan.motto}
                      featured={isFeatured}
                      offer={offerActive ? "active" : "inactive"}
                      price={getPrice(plan.slug)}
                      billingCycle={billingCycle}
                      buyLink={buildBuyLink(plan.slug)}  
                      duration="mo"
                      buttonName="Buy Now"
                      savings={getSavings(offerActive)}
                    >
                      <ul className="flex flex-col gap-3 mt-4">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center justify-start gap-1">
                            <svg width="20" height="21" viewBox="0 0 20 21" fill="none">
                              <mask id={`mask-${plan.slug}-${idx}`} style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="20" height="21">
                                <path d="M20 0.279297H0V20.2793H20V0.279297Z" fill="white" />
                              </mask>
                              <g mask={`url(#mask-${plan.slug}-${idx})`}>
                                <path d="M8.09479 14.5409L4.4043 10.8266L5.49954 9.73142L8.09479 12.3028L14.4995 5.92188L15.5948 7.01713L8.09479 14.5409Z" fill="#1A73E8" />
                              </g>
                            </svg>
                            <div
                              className="text-sm"
                              dangerouslySetInnerHTML={{ __html: feature }}
                            />
                          </li>
                        ))}
                      </ul>
                    </EachPlans>
                  </div>
                );
              })}
            </div>
          </div>

          
        </div>

        {/* ============================================= */}
        {/*  GRID – visible on desktop (lg+) when ≤4 cards */}
        {/* ============================================= */}
        {showGridOnDesktop && (
          <div className={cn("hidden lg:grid mt-6 gap-4 bg-white rounded-2xl xl:p-2", gridCols)}>
            {plans.map((plan) => {
              const isFeatured = plan.slug === featuredPlanSlug;
              const offerActive = refFrom === activeOffer;
              return (
                <EachPlans
                  key={plan.slug}
                  height=""
                  border={isFeatured ? featuredCardClassName : normalCardClassName}
                  productTitle={plan.name}
                  productMoto={plan.motto}
                  featured={isFeatured}
                  offer={offerActive ? "active" : "inactive"}
                  price={getPrice(plan.slug)}
                  billingCycle={billingCycle}
                  buyLink={buildBuyLink(plan.slug)}   
                  duration="mo"
                  buttonName="Buy Now"
                  savings={getSavings(offerActive)}
                >
                  <ul className="space-y-4 mt-4">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center justify-start gap-1">
                        <svg width="20" height="21" viewBox="0 0 20 21" fill="none">
                          <mask id={`mask-grid-${plan.slug}-${idx}`} style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="20" height="21">
                            <path d="M20 0.279297H0V20.2793H20V0.279297Z" fill="white" />
                          </mask>
                          <g mask={`url(#mask-grid-${plan.slug}-${idx})`}>
                            <path d="M8.09479 14.5409L4.4043 10.8266L5.49954 9.73142L8.09479 12.3028L14.4995 5.92188L15.5948 7.01713L8.09479 14.5409Z" fill="#1A73E8" />
                          </g>
                        </svg>
                        <div
                          className="text-sm"
                          dangerouslySetInnerHTML={{ __html: feature }}
                        />
                      </li>
                    ))}
                  </ul>
                </EachPlans>
              );
            })}
          </div>
        )}

        {/* Footer info */}
        <div className="flex justify-between items-center gap-8 flex-wrap my-4 text-sm tracking-wide text-gray-500">
          <p>{featuresTitle}</p>
          <p>{currencyLabel}</p>
        </div>
        {disclaimer && (
          <div className="lg:max-w-[90%] mx-auto mt-8 text-center text-sm">
            <p>{disclaimer}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReusablePricing;