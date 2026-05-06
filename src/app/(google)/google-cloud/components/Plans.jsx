"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import EachPlans2 from "@/components/reusables/universal/EachPlans2";
import { cn } from "@/lib/utils";
import { Check, MoveLeft, MoveRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";

function Plans() {
  const searchParams = useSearchParams();
  let plans = searchParams.get("plans");
  // const refFrom = searchParams.get("offer");
  const refFrom = "none";
  const activeOffer = "nestraksha";

  const [billingCycle, setBillingCycle] = React.useState("triennially");

  const [updatedPrices, setUpdatedPrices] = React.useState({
    "web-essential": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "web-plus": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "web-pro": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "web-ultimate": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
  });

  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const updatePageCount = () => {
      const pages = Math.round(container.scrollWidth / container.clientWidth);
      setPageCount(pages);
    };

    const handleScroll = () => {
      if (!container) return;
      const index = Math.round(container.scrollLeft / container.clientWidth);
      setActiveIndex(index);
    };

    updatePageCount();
    container.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updatePageCount);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updatePageCount);
    };
  }, []);

  const scrollToSlide = (index) => {
    if (ref.current) {
      const width = ref.current.clientWidth;
      ref.current.scrollTo({
        left: width * index,
        behavior: "smooth",
      });
    }
  };

  const scrollPrev = () => {
    if (activeIndex > 0) {
      scrollToSlide(activeIndex - 1);
    }
  };

  const scrollNext = () => {
    if (activeIndex < pageCount - 1) {
      scrollToSlide(activeIndex + 1);
    }
  };

  const ref = useRef(null);

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData?.products?.product;

      data?.map((item) => {
        if (item.slug === "web-essential") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-essential": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "web-plus") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-plus": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "web-pro") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-pro": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "web-ultimate") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-ultimate": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <section
      className="max-w-[100vw] overflow-hidden bg-cover bg-no-repeat bg-center"
      id="plans"
      style={{
        backgroundImage: "url('/images/optimized/g-suite/plans_bg.svg')",
      }}
    >
      <div className="container mt-16">
        <div className="mx-auto flex flex-col gap-1 items-center mt-10 lg:mt-16">
          <h2
            className={
              "text-center items-center font-[300]  sm:font-bold md:font-[500] leading-[110%] sm:leading-[44px] text-[30px] sm:text-4xl md:text-5xl sm:items-center mb-0 gap-2"
            }
            id="plans"
          >
            <span className="inline-block">Get</span>
            <span className="px-2">
              <span className="g">G</span>
              <span className="o">o</span>
              <span className="o2">o</span>
              <span className="g">g</span>
              <span className="l">l</span>
              <span className="e">e</span>
            </span>
            <span className="text-[#4285F4] pr-2">Cloud Console</span>
            <span>with Nest Nepal</span>
          </h2>
          <h3
            className={
              "text-center text-[#212121] font-normal text-sm sm:text-base md:text-lg max-w-[700px] sm:mt-2"
            }
          >
            Tailored Plans to Elevate and Empower Every Aspect of Your Online
            Presence.
          </h3>
        </div>

        <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
          <div
            className={
              "flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
              poppinsfont
            }
          >
            <div
              className={
                billingCycle === "annually"
                  ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#007BFF] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-bold"
                  : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-bold"
              }
              onClick={() => setBillingCycle("annually")}
            >
              Annually
              <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                A balanced choice for steady progress.
              </span>
            </div>
            <div
              className={
                billingCycle === "triennially"
                  ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#007BFF] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-bold"
                  : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-bold"
              }
              onClick={() => setBillingCycle("triennially")}
            >
              Tri-Annually
              <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                Great for long-term value and growth
              </span>
            </div>
            {/* <div>
              <div className="w-[100px] bg-[#1D4ED8] absolute md:-top-[26px] md:right-[24px] -top-[27px] right-[32px] h-[26px] md:hidden rounded-t-md" />
              <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[58px] font-[500] z-[1] md:hidden">
                {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}
              </div>

              <Image
                src="/images/optimized/other/arrow.png"
                width={70}
                height={40}
                className="hidden xl:block absolute top-[10px] -right-[60px] lg:-right-[65px] h-[30px] lg:h-[40px] object-contain"
                alt="70% off"
              />
              <div
                className={
                  `hidden xl:block absolute top-0 -right-[140px] lg:-right-[175px] h-[40px] object-contain text-[#707070] lg:text-[18px] ` +
                  schoolbellFont
                }
              >
                Flat{" "}
                {refFrom && refFrom === activeOffer ? "80% off" : "70% off"} on{" "}
                <br /> Tri-annually Plan
              </div>
            </div> */}
          </div>
        </div>
        <div className="flex justify-center my-8 gap-4">
          {pageCount > 1 && (
            <div
              className="flex justify-center my-8 gap-4"
              role="tablist"
              aria-label="Hosting plan pages"
            >
              {Array.from({ length: pageCount }, (_, i) => (
                <button
                  key={i}
                  onClick={() => scrollToSlide(i)}
                  aria-label={`Go to page ${i + 1}`}
                  aria-current={activeIndex === i ? "page" : undefined}
                  role="tab"
                  className={`h-2 rounded-full transition-all ${activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
                    }`}
                >
                  <span className="sr-only">
                    {activeIndex === i
                      ? `Current page, ${i + 1}`
                      : `Page ${i + 1}`}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div
          className="relative group"
          onMouseOver={() => {
            const html = document.querySelector("html");
            html.style.overscrollBehaviorX = "none";

            const body = document.querySelector("body");
            body.style.overscrollBehaviorX = "none";

            if (window?.safari) {
              history.pushState(null, null, location.href);
              window.onpopstate = function () {
                history.go(1);
              };
            }
          }}
          onMouseOut={() => {
            const html = document.querySelector("html");
            html.style.overscrollBehaviorX = "auto";

            const body = document.querySelector("body");
            body.style.overscrollBehaviorX = "auto";
          }}
        >
          {/* Left Arrow: Only shows if we aren't at the first page */}
          {activeIndex > 0 && (
            <button
              onClick={scrollPrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 shadow-sm rounded-full transition-all hidden md:block"
              aria-label="Scroll Left"
            >
              <MoveLeft className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
            </button>
          )}
          <div
            className="w-full h-full flex mx-auto overflow-x-scroll gap-4 snap-x snap-mandatory"
            ref={ref}
            style={{ scrollbarWidth: "none" }}
          >
            {plans == "web_essential" || plans == null ? (
              <EachPlans2
                height={"min-h-[1000px]"}
                border=""
                productTitle="Economy"
                productMoto="Affordable web hosting for individuals and small businesses."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["web-essential"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["web-essential"].annually
                      : updatedPrices["web-essential"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-essential?billingcycle=${billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Choose Plan"}
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer
                      ? "with a 1-mo term (10% Savings)"
                      : "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                        ? "with a 3-yr term (80% Savings)"
                        : "with a 3-yr term (70% Savings)"
                }
              >
                {webEssential?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans2>
            ) : null}

            {plans == "web_plus" || plans == null ? (
              <EachPlans2
                border=""
                height={"min-h-[1000px]"}
                productTitle="Premium"
                productMoto="Enhanced rich-features for growing businesses and organizations."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["web-plus"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["web-plus"].annually
                      : updatedPrices["web-plus"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-plus?billingcycle=${billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Choose Plan"}
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer
                      ? "with a 1-mo term (10% Savings)"
                      : "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                        ? "with a 3-yr term (80% Savings)"
                        : "with a 3-yr term (70% Savings)"
                }
              >
                {webPlus?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans2>
            ) : null}
            {plans == "web_pro" || plans == null ? (
              <EachPlans2
                border=""
                height={"min-h-[1000px]"}
                productTitle="Business"
                productMoto="Advanced tools for ambitious entrepreneurs for their success."
                featured={true}
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["web-pro"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["web-pro"].annually
                      : updatedPrices["web-pro"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-pro?billingcycle=${billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Choose Plan"}
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer
                      ? "with a 1-mo term (10% Savings)"
                      : "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                        ? "with a 3-yr term (80% Savings)"
                        : "with a 3-yr term (70% Savings)"
                }
              >
                {webPro?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans2>
            ) : null}
            {plans == "web_ultimate" || plans == null ? (
              <EachPlans2
                height={"min-h-[1000px]"}
                border=""
                productTitle="Alpha Cloud"
                productMoto="Unparalleled performance and unlimited resources for power users."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["web-ultimate"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["web-ultimate"].annually
                      : updatedPrices["web-ultimate"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-ultimate?billingcycle=${billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Choose Plan"}
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer
                      ? "with a 1-mo term (10% Savings)"
                      : "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                        ? "with a 3-yr term (80% Savings)"
                        : "with a 3-yr term (70% Savings)"
                }
              >
                {webUltimate?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans2>
            ) : null}
          </div>
          {/* Right Arrow: Only shows if we aren't at the last page */}
          {activeIndex < pageCount - 1 && (
            <button
              onClick={scrollNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 shadow-sm hover:bg-gray-50 rounded-full transition-all block"
              aria-label="Scroll Right"
            >
              <MoveRight
                className="w-8 h-8 md:w-10 md:h-10"
                strokeWidth={1.5}
              />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Plans;

const webEssential = [
  {
    feature: "<b>Standard</b> Performance",
    bg: "",
  },
  {
    feature: "<b>1</b> Website",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unmetered</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Weekly Backups</b>",
    bg: "",
  },
  {
    feature: "<b>5</b> MySQL Databases",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>10</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>DA</b> Control Panel",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "",
  },
  {
    feature: "<b>Single</b> Data Center",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Guarantee",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>2GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>File Limit: 1,00,000</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const webPlus = [
  {
    feature: "<b>Standard</b> Performance",
    bg: "",
  },
  {
    feature: "<b>5</b> Website",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unmetered</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>10</b> MySQL Databases",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>25</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>cPanel</b> Control Panel",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "",
  },
  {
    feature: "<b>Single</b> Data Center",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Guarantee",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>2GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>File Limit: 2,50,000</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const webPro = [
  {
    feature: "<b>Boosted</b> Performance",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Website",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unmetered</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>25</b> MySQL Databases",
    bg: "",
  },
  {
    feature: "<b>Unlimited Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>25</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>cPanel</b> Control Panel + 1-Click Installer",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "",
  },
  {
    feature: "<b>Multiple</b> Data Centers",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Guarantee",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>4GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>File Limit: 2,50,000</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Python/Node.js Support</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const webUltimate = [
  {
    feature: "<b>Boosted</b> Performance",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Website",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unmetered</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> MySQL Databases",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>cPanel</b> Control Panel + 1-Click Installer",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "",
  },
  {
    feature: "<b>Multiple</b> Data Centers",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Guarantee",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>4GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>File Limit: 5,00,000</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Python/Node.js Support</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>5x Faster</b>",
    bg: "bg-[#BBFFAA]",
  },
];
