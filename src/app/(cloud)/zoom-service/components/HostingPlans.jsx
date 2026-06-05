"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import EachPlans2 from "@/components/reusables/universal/EachPlans2";

function HostingPlans() {
  const searchParams = useSearchParams();
  let plans = searchParams.get("plans");
  // const refFrom = searchParams.get("offer");
  const refFrom = "none";

  const activeOffer = "nestraksha";

  const [billingCycle, setBillingCycle] = React.useState("annually");

  const [updatedPrices, setUpdatedPrices] = React.useState({
    "zoom-pro": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "zoom-business": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "500-user-addon": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "1000-user-addon": {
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
        if (item.slug === "zoom-pro") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoom-pro": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "zoom-business") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoom-business": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "500-user-addon") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "500-user-addon": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "1000-user-addon") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "1000-user-addon": {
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
        id="plans"
        className="bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/optimized/zoom/bg4.svg')",
        }}
      >
        <div className="container py-16">
          <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              className={
                "text-white text-center sm:font-semibold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0"
              }
              id="plans"
            >
              Choose your Zoom plan !
            </h2>
            <h3
              className={
                "text-center text-gray-200 font-normal text-sm sm:text-base md:text-lg max-w-175 sm:mt-2 "
              }
            >
              Tailored Plans to Elevate and Empower Every Aspect of Your Online
              Presence.
            </h3>
          </div>
          <div className="flex justify-center gap-4">
            {pageCount > 1 && (
              <div
                className="flex justify-center my-8 gap-4"
                role="tablist"
                aria-label="Zoom plan pages"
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
              className="w-full h-full flex mx-auto overflow-x-scroll gap-4"
              ref={ref}
              style={{ scrollbarWidth: "none" }}
            >
              {" "}
              <EachPlans2
                height={"min-h-[860px]"}
                border="border-[2px] border-[#e5e7eb]"
                featured={true}
                productTitle="Zoom Pro"
                productMoto="Enhance collaboration and productivity with Zoom Pro."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["zoom-pro"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["zoom-pro"].annually
                      : updatedPrices["zoom-pro"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/zoom/zoom-pro?billingcycle=${billingCycle === "monthly"
                  ? "monthly"
                  : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={"Min. 5 Users or Large Meetings Required*"}
              >
                {zoomPro?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check
                          size={18}
                          color="#00A871"
                          strokeWidth={2}
                          className="min-h-[18px] min-w-[18px]"
                        />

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
              <EachPlans2
                border="border-y-[2px] border-[#e5e7eb]"
                height={"min-h-[860px]"}
                productTitle="Zoom Business"
                productMoto="Transform team communication & collaboration with Zoom Business."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["zoom-business"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["zoom-business"].annually
                      : updatedPrices["zoom-business"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/zoom/zoom-business?billingcycle=${billingCycle === "monthly"
                  ? "monthly"
                  : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={"Min. 10 Users Required*"}
              >
                {zoomBusiness?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check
                          size={18}
                          color="#00A871"
                          strokeWidth={2}
                          className="min-h-[18px] min-w-[18px]"
                        />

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
              <EachPlans2
                border="border-[2px] border-[#e5e7eb]"
                height={"min-h-[860px]"}
                productTitle="Large Meetings - 500 Participants"
                productMoto="Host larger meetings with the Large Meetings add-on for up to 500 participants."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["500-user-addon"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["500-user-addon"].annually
                      : updatedPrices["500-user-addon"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/zoom/500-user-addon?billingcycle=${billingCycle === "monthly"
                  ? "monthly"
                  : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={"Zoom Pro or Business Required*"}
              >
                {addon500?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check
                          size={18}
                          color="#00A871"
                          strokeWidth={2}
                          className="min-h-[18px] min-w-[18px]"
                        />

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
              <EachPlans2
                height={"min-h-[860px]"}
                border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
                productTitle="Large Meetings - 1000 Participants"
                productMoto="Expand your reach with the Large Meetings add-on for up to 1000 participants."
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["1000-user-addon"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["1000-user-addon"].annually
                      : updatedPrices["1000-user-addon"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/store/zoom/1000-user-addon?billingcycle=${billingCycle === "monthly"
                  ? "monthly"
                  : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={"Zoom Pro or Business Required*"}
              >
                {addon1000?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check
                          size={18}
                          color="#00A871"
                          strokeWidth={2}
                          className="min-h-[18px] min-w-[18px]"
                        />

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
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;

const zoomPro = [
  {
    feature: "<b>Meetings</b> up to 30 hours per meeting",
    bg: "",
  },
  {
    feature: "<b>100 Participants</b> per meeting",
    bg: "",
  },
  {
    feature: "<b>AI Companion</b>",
    bg: "",
  },
  {
    feature: "<b>Cloud Storage</b> upto 5GB",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Docs",
    bg: "",
  },
  {
    feature: "<b>Unlimited videos</b> by Clips Plus",
    bg: "",
  },
  {
    feature: "<b>Mail and Calendar</b>",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Free premium apps</b> for 1 year (terms apply)",
    bg: "bg-[#BBFFAA]",
  },
];

const zoomBusiness = [
  {
    feature: "<b>Meetings</b> up to 30 hours per meeting",
    bg: "",
  },
  {
    feature: "<b>300 Participants</b> per meeting",
    bg: "",
  },
  {
    feature: "<b>AI Companion</b>",
    bg: "",
  },
  {
    feature: "<b>Cloud Storage</b> upto 5GB",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Docs",
    bg: "",
  },
  {
    feature: "<b> Unlimited videos</b> by Clips Plus",
    bg: "",
  },
  {
    feature: "<b>Mail and Calendar</b>",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Free premium apps</b> for 1 year (terms apply)",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Unlimited</b> Boards in Whiteboard",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Schedule Meetings</b> with Scheduler",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Extras</b> SSO, managed domains & more",
    bg: "bg-[#BBFFAA]",
  },
];

const addon500 = [
  {
    feature:
      "<b>Increase participant capacity</b> to support up to 500 live interactive participants",
    bg: "",
  },
  {
    feature: "<b>All participants</b> can share their audio, video, and screen",
    bg: "",
  },
];

const addon1000 = [
  {
    feature:
      "<b>Increase participant capacity</b> to support up to 1000 live interactive participants",
    bg: "",
  },
  {
    feature: "<b>All participants</b> can share their audio, video, and screen",
    bg: "",
  },
];
