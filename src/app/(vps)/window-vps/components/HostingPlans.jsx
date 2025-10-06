"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = React.useState("annually");

  const [updatedPrices, setUpdatedPrices] = React.useState({
    "np-1c-2g": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-2c-4g": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-3c-6g": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-4c-8g": {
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


  const ref = useRef(null);

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "np-1c-2g") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-1c-2g": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-2c-4g") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-2c-4g": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-3c-6g") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-3c-6g": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-4c-8g") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-4c-8g": {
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
      <section className="mt-16" id="plans">
        <div className="container">
          <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              className={
                "text-center font-[700] sm:font-bold text-[22px] smleading-[44px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your <span className="text-gradient">Windows VPS</span>{" "}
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
              <div className="flex justify-center my-8 gap-4">
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToSlide(i)}
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
                    }`}
                  />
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
              {" "}
              <EachPlans
                height={"min-h-[780px]"}
                border="border-[2px] border-[#e5e7eb]"
                productTitle="1C / 2G"
                productMoto="Affordable web hosting for individuals and small businesses."
                price={updatedPrices["np-1c-2g"].annually}
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-1c-2g?billingcycle=annually`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={"with a 1-yr term (No Savings)"}
              >
                {c1g2?.map((item, index) => (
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
                border="border-y-[2px] border-[#e5e7eb]"
                height={"min-h-[780px]"}
                productTitle="2C / 4G"
                productMoto="Enhanced rich-features for growing businesses and organizations."
                price={updatedPrices["np-2c-4g"].annually}
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-2c-4g?billingcycle=annually`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={"with a 1-yr term (No Savings)"}
              >
                {c2g4?.map((item, index) => (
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
                border="border-[2px] border-[#e5e7eb]"
                height={"min-h-[780px]"}
                productTitle="3C / 6G"
                productMoto="Advanced tools for ambitious entrepreneurs for their success."
                featured={true}
                price={updatedPrices["np-3c-6g"].annually}
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-3c-6g?billingcycle=annually`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={"with a 1-yr term (No Savings)"}
              >
                {c3g6?.map((item, index) => (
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
                height={"min-h-[780px]"}
                border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
                productTitle="4C / 8G"
                productMoto="Unparalleled performance and unlimited resources for power users."
                price={updatedPrices["np-4c-8g"].annually}
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-4c-8g?billingcycle=annually`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={"with a 1-yr term (No Savings)"}
              >
                {c4g8?.map((item, index) => (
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

const c1g2 = [
  {
    feature: "<b>1</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>2 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>20 GB</b> nvme-SSD",
    bg: "",
  },
  {
    feature: "<b>20 TB</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>1 Dedicated</b> IP",
    bg: "",
  },
  {
    feature: "<b>1 GBPS</b> Network",
    bg: "",
  },
  {
    feature: "<b>Full</b> Root Access",
    bg: "",
  },
  {
    feature: "<b>Linux</b> Operating Systems",
    bg: "",
  },
  {
    feature: "<b>Windows</b> Operating Systems (Optional)",
    bg: "",
  },
];

const c2g4 = [
  {
    feature: "<b>2</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>4 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>40 GB</b> nvme-SSD",
    bg: "",
  },
  {
    feature: "<b>20 TB</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>1 Dedicated</b> IP",
    bg: "",
  },
  {
    feature: "<b>1 GBPS</b> Network",
    bg: "",
  },
  {
    feature: "<b>Full</b> Root Access",
    bg: "",
  },
  {
    feature: "<b>Linux</b> Operating Systems",
    bg: "",
  },
  {
    feature: "<b>Windows</b> Operating Systems (Optional)",
    bg: "",
  },
];

const c3g6 = [
  {
    feature: "<b>3</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>6 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>60 GB</b> nvme-SSD",
    bg: "",
  },
  {
    feature: "<b>20 TB</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>1 Dedicated</b> IP",
    bg: "",
  },
  {
    feature: "<b>1 GBPS</b> Network",
    bg: "",
  },
  {
    feature: "<b>Full</b> Root Access",
    bg: "",
  },
  {
    feature: "<b>Linux</b> Operating Systems",
    bg: "",
  },
  {
    feature: "<b>Windows</b> Operating Systems (Optional)",
    bg: "",
  },
];

const c4g8 = [
  {
    feature: "<b>4</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>8 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>80 GB</b> nvme-SSD",
    bg: "",
  },
  {
    feature: "<b>20 TB</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>1 Dedicated</b> IP",
    bg: "",
  },
  {
    feature: "<b>1 GBPS</b> Network",
    bg: "",
  },
  {
    feature: "<b>Full</b> Root Access",
    bg: "",
  },
  {
    feature: "<b>Linux</b> Operating Systems",
    bg: "",
  },
  {
    feature: "<b>Windows</b> Operating Systems (Optional)",
    bg: "",
  },
];
