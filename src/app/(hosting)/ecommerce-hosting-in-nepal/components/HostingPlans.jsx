"use client";

import EachPlans from "@/components/reusables/universal/EachPlans";
import { useEffect, useRef } from "react";
import { useState } from "react";
import { poppinsfont } from "@/components/font/poppins";
import whmcsData from "../../../../../data/whmcs.json";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";

function HostingPlans() {
  const searchParams = useSearchParams();
  // const refFrom = searchParams.get("offer");

  const refFrom = "none";

  const activeOffer = "nestnew81";

  const [billingCycle, setBillingCycle] = useState("annually");

  const reference = useRef(null);

  const [updatedPrices, setUpdatedPrices] = useState({
    "ecommerce-basic": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "ecommerce-starter": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "ecommerce-extreme": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "vps-4c-8g-eu-in": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
  });

  

  const ref = useRef(null);

  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const updatePageCount = () => {
      const pages = Math.ceil(container.scrollWidth / container.clientWidth);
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

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "ecommerce-basic") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "ecommerce-basic": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "ecommerce-starter") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "ecommerce-starter": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "ecommerce-extreme") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "ecommerce-extreme": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "vps-4c-8g-eu-in") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-4c-8g-eu-in": {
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
    <>
      <section
        ref={reference}
        className="mt-16 flex justify-between items-start"
      >
        <div className="container mx-auto">
          <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              className={
                "text-center font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-5xl md:leading-[44px] sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your{" "}
              <span className="ecom-hosting-text-gradient">
                eCommerce Hosting
              </span>{" "}
              plan !
            </h2>
            <h3
              className={
                "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-[700px] sm:mt-2 " +
                poppinsfont
              }
            >
              Tailored Plans to Elevate and Empower Every Aspect of Your Online
              Presence.
            </h3>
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
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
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
            <div
              className="w-full h-full flex mx-auto overflow-x-scroll"
              ref={ref}
              style={{ scrollbarWidth: "none" }}
            >
              <EachPlans
                height={"min-h-[1000px]"}
                border="border-[2px] border-[#e5e7eb]"
                productTitle="eCommerce Basic"
                productMoto="For New Online Stores Seeking Stability and Reliability."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["ecommerce-basic"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["ecommerce-basic"].annually
                    : updatedPrices["ecommerce-basic"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/ecommerce-hosting/ecommerce-basic?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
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
                <>
                  {ecommerceBasic?.map((item, index) => (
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
                </>
              </EachPlans>
              <EachPlans
                border="border-y-[2px] border-[#e5e7eb]"
                height={"min-h-[1000px]"}
                productTitle="eCommerce Starter"
                productMoto="For Growing Businesses That Need Performance and Security."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["ecommerce-starter"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["ecommerce-starter"].annually
                    : updatedPrices["ecommerce-starter"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/ecommerce-hosting/ecommerce-starter?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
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
                <>
                  {ecommerceStarter?.map((item, index) => (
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
                </>
              </EachPlans>
              <EachPlans
                border="border-[2px] border-[#e5e7eb]"
                height={"min-h-[1000px]"}
                productTitle="eCommerce Extreme"
                productMoto="For High-Traffic Stores Requiring Speed and Scalability."
                featured={true}
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["ecommerce-extreme"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["ecommerce-extreme"].annually
                    : updatedPrices["ecommerce-extreme"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/ecommerce-hosting/ecommerce-extreme?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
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
                {ecommerceExtreme?.map((item, index) => (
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
              </EachPlans>
              <EachPlans
                height={"min-h-[1000px]"}
                border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
                productTitle="VPS 4C/8G"
                productMoto="For Enterprise-Level eCommerce with Maximum Power and Control."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["vps-4c-8g-eu-in"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["vps-4c-8g-eu-in"].annually
                    : updatedPrices["vps-4c-8g-eu-in"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-4c-8g-eu-in?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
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
                {vps?.map((item, index) => (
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
              </EachPlans>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;

const ecommerceBasic = [
  {
    feature: "<b>1</b> Website",
    bg: "",
  },
  {
    feature: "<b>10GB</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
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
    feature: "<b>PHP, NodeJS & Python</b> Support",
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
    divider: true,
  },
  {
    feature: "<b>2GB DEDICATED LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const ecommerceStarter = [
  {
    feature: "<b>3</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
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
    feature: "<b>PHP, NodeJS & Python</b> Support",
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
    divider: true,
  },
  {
    feature: "<b>2GB DEDICATED LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const ecommerceExtreme = [
  {
    feature: "<b>Unlimited</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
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
    feature: "<b>PHP, NodeJS & Python</b> Support",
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
    divider: true,
  },
  {
    feature: "<b>4GB DEDICATED LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>1 Free Google Workspace Account</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Merchant API Consultation</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const vps = [
  {
    feature: "<b>4</b> vCPU Cores",
    bg: "",
  },
  {
    feature: "<b>8GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>Full Root</b> Access",
    bg: "",
  },
  {
    feature: "<b>Global</b> Data Center",
    bg: "",
  },
  {
    feature: "<b>nvme</b> SSD Storage",
    bg: "",
  },
  {
    feature: "<b>IPv4 & IPv6</b> Support",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Gurantee",
    bg: "",
  },
  {
    feature: "<b>DDoS</b> Protection",
    bg: "",
  },
  {
    feature: "<b>High Speed</b> Connectivity",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "bg-[#BBFFAA]",
  },
];
