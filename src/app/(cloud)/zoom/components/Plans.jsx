"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import Image from "next/image";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

function Plans() {
  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "business-basic": {
      annually: 0,
    },
    "business-standard": {
      annually: 0,
    },
    "business-premium": {
      annually: 0,
    },
    "apps-for-business": {
      annually: 0,
    },
  });

  useEffect(() => {
    console.log(updatedPrices);
  }, [updatedPrices]);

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
            "business-basic": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "zoom-business") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-standard": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "500-user-addon") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-premium": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "1000-user-addon") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "apps-for-business": {
              annually: item.pricing.NPR.annually,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <section className="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
      <div className="container mx-auto">
        <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
          <h2
            className={
              "text-center font-bold sm:font-bold sm:leading-[44px] text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " 
            }
            id="plans"
          >
             Choose the Best{" "}
            <span className="ms-office-365-text-gradient">
              Microsoft 365 Plan{" "}
            </span>
            for Your Business
          </h2>
          <p className="md:text-xl">Simplify communication, collaboration, and productivity with Microsoft Office 365.</p>
        </div>
         <div className="flex justify-center my-8 gap-4">
            {pageCount > 1 && (
              <div
                className="flex justify-center my-8 gap-4"
                role="tablist"
                aria-label="Microsoft plan pages"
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
            {" "}
            <EachPlans
              height={"min-h-[1160px]"}
              border="border-[2px] border-[#e5e7eb]"
              productTitle="Business Basic"
              productMoto="Boost teamwork with Microsoft 365 Business Basic."
              price={updatedPrices["business-basic"].annually}
              billingCycle={billingCycle}
              buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-basic-with-teams"
              duration="user/mo"
              buttonName={"Buy Now"}
              savings="Receive Quotation in Your Mail"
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
                          className={cn(item.bg, "text-sm")}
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
              height={"min-h-[1160px]"}
              productTitle="Business Standard"
              productMoto="Achieve More with Microsoft 365 Business Standard."
              price={updatedPrices["business-standard"].annually}
              billingCycle={billingCycle}
              buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-standard-1"
              duration="user/mo"
              buttonName="Buy Now"
              savings="Receive Quotation in Your Mail"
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
                          className={cn(item.bg, "text-sm")}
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
              height={"min-h-[1160px]"}
              productTitle="Business Premium"
              productMoto="Unlock success with Microsoft 365 Business Premium."
              featured={true}
              price={updatedPrices["business-premium"].annually}
              billingCycle={billingCycle}
              buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-premium"
              duration="user/mo"
              buttonName="Buy Now"
              savings="Receive Quotation in Your Mail"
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
                          className={cn(item.bg, "text-sm")}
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
              height={"min-h-[1160px]"}
              border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
              productTitle="Apps for business"
              productMoto="Transform your workflow with Microsoft 365 Apps for Business."
              price={updatedPrices["apps-for-business"].annually}
              billingCycle={billingCycle}
              buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/apps-for-business"
              duration="user/mo"
              buttonName="Buy Now"
              savings="Receive Quotation in Your Mail"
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
                          className={cn(item.bg, "text-sm")}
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

        <div className="grid md:grid-cols-3 mt-16"></div>
      </div>
    </section>
  );
}

export default Plans;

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