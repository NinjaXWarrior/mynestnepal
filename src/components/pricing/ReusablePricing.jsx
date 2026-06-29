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
            <div className="flex justify-center my-6 mt-10 gap-2" role="tablist" aria-label="Pricing plan slides">
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  role="tab"
                  aria-selected={index === selectedIndex}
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
        <div className="flex justify-between mb-2 mt-8 items-center gap-10 flex-wrap">
          <div className=" hidden lg:flex gap-4 items-center flex-wrap">
            <p className="flex gap-2 items-center  text-gray-600">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M10.8391 6.51795C11.135 6.22119 11.135 5.74004 10.8391 5.44327C10.5432 5.14651 10.0634 5.14651 9.76747 5.44327L7.47207 7.74518L6.45767 6.72784C6.16175 6.43106 5.68196 6.43105 5.38603 6.7278C5.09009 7.02455 5.09007 7.50571 5.38599 7.80248L6.93342 9.3544L6.93622 9.35723C7.23215 9.654 7.71194 9.654 8.00786 9.35723L10.8391 6.51795Z" fill="#9D9EA4"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M1.00313 4.4006C0.957265 3.57273 1.41895 2.80035 2.16866 2.45073L7.01856 0.188965C7.54876 -0.0582929 8.15976 -0.0631121 8.69377 0.175751L13.8024 2.46086C14.5681 2.80335 15.0434 3.58445 14.9969 4.42395L14.991 4.52938C14.7631 8.64456 12.9301 12.7809 9.22471 14.5639C8.6685 14.8316 8.18618 15 7.85317 15C7.51519 15 7.03626 14.8265 6.48985 14.5519C2.94198 12.7689 1.24391 8.74698 1.02378 4.77339L1.00313 4.4006ZM13.4837 4.33964L13.4778 4.44508C13.267 8.2506 11.5897 11.7402 8.56908 13.1937C8.32818 13.3096 8.13375 13.389 7.98661 13.437C7.92403 13.4574 7.88085 13.4685 7.85483 13.4744C7.83022 13.4685 7.7902 13.4578 7.73294 13.4384C7.5912 13.3906 7.40293 13.3108 7.16886 13.1932C4.29874 11.7507 2.74115 8.37464 2.53698 4.68909L2.51633 4.3163C2.50486 4.10933 2.62028 3.91624 2.80771 3.82883L7.65761 1.56707C7.79016 1.50525 7.94291 1.50405 8.07642 1.56377L13.1851 3.84887C13.3765 3.9345 13.4953 4.12977 13.4837 4.33964Z" fill="#9D9EA4"/>
</svg>
              <span>30-day money-back guarantee</span>
            </p>
            <p className="flex gap-2 items-center  text-gray-600">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M2.25 6C2.25 2.82436 4.82436 0.25 8 0.25C11.1756 0.25 13.75 2.82436 13.75 6C13.75 6.0479 13.7455 6.09474 13.7369 6.14015C14.4768 6.43355 15 7.15568 15 8V10C15 10.8393 14.483 11.5579 13.75 11.8546V12C13.75 13.7949 12.2949 15.25 10.5 15.25H9.5C9.08579 15.25 8.75 14.9142 8.75 14.5C8.75 14.0857 9.08579 13.75 9.5 13.75H10.5C11.4665 13.75 12.25 12.9665 12.25 12V11.8546C11.517 11.5579 11 10.8393 11 10V8C11 7.15568 11.5232 6.43355 12.2631 6.14015C12.2545 6.09474 12.25 6.0479 12.25 6C12.25 3.65279 10.3472 1.75 8 1.75C5.65279 1.75 3.75 3.65279 3.75 6V6.14538C4.48296 6.44207 5 7.16066 5 8V10C5 11.1045 4.10457 12 3 12C1.89543 12 1 11.1045 1 10V8C1 7.16066 1.51704 6.44207 2.25 6.14538V6ZM3.5 10V8C3.5 7.72386 3.27614 7.5 3 7.5C2.72386 7.5 2.5 7.72386 2.5 8V10C2.5 10.2761 2.72386 10.5 3 10.5C3.27614 10.5 3.5 10.2761 3.5 10ZM13.5 8V10C13.5 10.2761 13.2761 10.5 13 10.5C12.7239 10.5 12.5 10.2761 12.5 10V8C12.5 7.72386 12.7239 7.5 13 7.5C13.2761 7.5 13.5 7.72386 13.5 8Z" fill="#9D9EA4"/>
</svg>
              <span>24/7 support</span>
            </p>
            <p className="flex gap-2 items-center  text-gray-600">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8.75016 2C8.75016 1.58579 9.08595 1.25 9.50016 1.25H12.5557C12.9699 1.25 13.3057 1.58579 13.3057 2C13.3057 2.41421 12.9699 2.75 12.5557 2.75H11.7471C12.0238 3.00171 12.3374 3.29786 12.6925 3.64647C15.1398 6.04929 15.1398 9.95082 12.6925 12.3536C11.8277 13.2027 10.7722 13.7508 9.66324 13.9979C9.25894 14.0879 8.85817 13.8332 8.76811 13.4289C8.67804 13.0246 8.93278 12.6238 9.33708 12.5338C10.1828 12.3453 10.9843 11.9286 11.6416 11.2833C13.49 9.46841 13.49 6.5317 11.6416 4.71681C11.0562 4.14204 10.6004 3.72757 10.2502 3.42963V5.00003C10.2502 5.41424 9.91437 5.75003 9.50016 5.75003C9.08595 5.75003 8.75016 5.41424 8.75016 5.00003V2Z" fill="#9D9EA4"/>
  <path d="M7.22858 2.57146C7.31865 2.97576 7.06391 3.37653 6.65961 3.46659C5.81385 3.655 5.01234 4.07176 4.35511 4.71705C2.50663 6.53193 2.50663 9.46865 4.35511 11.2836C4.94052 11.8584 5.39632 12.2728 5.74653 12.5708V11.0005C5.74653 10.5863 6.08231 10.2505 6.49653 10.2505C6.91074 10.2505 7.24653 10.5863 7.24653 11.0005V14.0004C7.24653 14.4146 6.91074 14.7504 6.49653 14.7504H3.44097C3.02676 14.7504 2.69097 14.4146 2.69097 14.0004C2.69097 13.5862 3.02676 13.2504 3.44097 13.2504H4.24961C3.97286 12.9987 3.65929 12.7025 3.30422 12.3539C0.856926 9.95106 0.856927 6.04952 3.30422 3.64671C4.16899 2.79765 5.22452 2.24952 6.33345 2.00248C6.73775 1.91241 7.13852 2.16715 7.22858 2.57146Z" fill="#9D9EA4"/>
</svg>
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
                    className="flex-[0_0_100%] rounded-2xl  min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_25%]"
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
          <div className={cn("hidden lg:grid mt-6 gap-4 bg-white rounded-2xl xl:px-2", gridCols)}>
            {plans.map((plan) => {
              const isFeatured = plan.slug === featuredPlanSlug;
              const offerActive = refFrom === activeOffer;
              return (
                <EachPlans
                  key={plan.slug}
                  height="py-6"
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