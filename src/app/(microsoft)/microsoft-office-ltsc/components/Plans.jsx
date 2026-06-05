"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import Image from "next/image";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { Check } from "lucide-react";

function Plans() {
  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "office-ltsc-standard-2024": {
      annually: 0,
    },
    "office-ltsc-professional-plus-2024": {
      annually: 0,
    },
    "office-ltsc-standard-for-mac-2024": {
      annually: 0,
    },
    "apps-for-business": {
      annually: 0,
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
        if (item.slug === "office-ltsc-standard-2024") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "office-ltsc-standard-2024": {
              annually: item.pricing.NPR.monthly,
            },
          }));
        } else if (item.slug === "office-ltsc-professional-plus-2024") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "office-ltsc-professional-plus-2024": {
              annually: item.pricing.NPR.monthly,
            },
          }));
        } else if (item.slug === "office-ltsc-standard-for-mac-2024") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "office-ltsc-standard-for-mac-2024": {
              annually: item.pricing.NPR.monthly,
            },
          }));
        } else if (item.slug === "apps-for-business") {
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
              "text-center font-bold sm:leading-[44px] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " 
            }
            id="plans"
          >
            Get{" "}
            <span className="ms-office-365-text-gradient">
              Microsoft LTSC 2024{" "}
            </span>
            with Nest Nepal
          </h2>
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
              height={"min-h-[1070px] bg-white/50"}
              border="border-[2px] border-[#e5e7eb]"
              productTitle="Office LTSC Standard for Mac 2024"
              productMoto="Boost Your Productivity with Office LSTC Standard For Mac"
              price={
                updatedPrices["office-ltsc-standard-for-mac-2024"].annually
              }
              billingCycle={"monthly"}
              buyLink="https://myaccount.nestwebhost.com/store/office-ltsc/office-ltsc-standard-for-mac-2024"
              duration="device"
              buttonName="Buy Now"
              savings="Receive Quotation in Your Mail"
              renews={"No Renewal Required"}
            >
              {ltscStandardMac?.map((item, index) => (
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
              <div className={cn(dmsansfont)}>
                <div className="grid grid-cols-2 gap-4 mt-5">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi5.png"
                      width={25}
                      height={25}
                      alt="google docs"
                    />
                    <p className="text-sm">MS Word</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi6.png"
                      width={25}
                      height={25}
                      alt="google sheets"
                    />
                    <p className="text-sm">MS Excel</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi7.png"
                      width={25}
                      height={25}
                      alt="google slides"
                    />
                    <p className="text-sm">MS PowerPoint</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi2.webp"
                      width={25}
                      height={25}
                      alt="gmail"
                    />
                    <p className="text-sm">MS Outlook</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi18.png"
                      width={25}
                      height={25}
                      alt="google slides"
                    />
                    <p className="text-sm">MS OneNote</p>
                  </div>
                </div>
              </div>
            </EachPlans>
            <EachPlans
              border="border-y-[2px] border-[#e5e7eb]"
              height={"min-h-[1070px] bg-white/50"}
              productTitle="Office LTSC Standard 2024"
              productMoto="Elevate Your Workflow with Office LSTC Standard for Windows 2024"
              price={updatedPrices["office-ltsc-standard-2024"].annually}
              billingCycle={"monthly"}
              buyLink="https://myaccount.nestwebhost.com/store/office-ltsc/office-ltsc-standard-2024"
              duration="device"
              buttonName={"Buy Now"}
              savings="Receive Quotation in Your Mail"
              renews={"No Renewal Required"}
            >
              {ltscStandard?.map((item, index) => (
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
              <div className={cn(dmsansfont)}>
                <div className="grid grid-cols-2 gap-4 mt-5">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi5.png"
                      width={25}
                      height={25}
                      alt="google docs"
                    />
                    <p className="text-sm">MS Word</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi6.png"
                      width={25}
                      height={25}
                      alt="google sheets"
                    />
                    <p className="text-sm">MS Excel</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi7.png"
                      width={25}
                      height={25}
                      alt="google slides"
                    />
                    <p className="text-sm">MS PowerPoint</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi2.webp"
                      width={25}
                      height={25}
                      alt="gmail"
                    />
                    <p className="text-sm">MS Outlook</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi18.png"
                      width={25}
                      height={25}
                      alt="google slides"
                    />
                    <p className="text-sm">MS OneNote</p>
                  </div>
                </div>
              </div>
            </EachPlans>
            <EachPlans
              border="border-[2px] border-[#e5e7eb]"
              height={"min-h-[1070px] bg-white/50"}
              productTitle="Office LTSC Professional Plus 2024"
              productMoto="Enhance Your Efficiency with Office LSTC Professional Plus 2024"
              featured={true}
              price={
                updatedPrices["office-ltsc-professional-plus-2024"].annually
              }
              billingCycle={"monthly"}
              buyLink="https://myaccount.nestwebhost.com/store/office-ltsc/office-ltsc-professional-plus-2024"
              duration="device"
              buttonName="Buy Now"
              savings="Receive Quotation in Your Mail"
              renews={"No Renewal Required"}
            >
              {ltscProfessional?.map((item, index) => (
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
              <div className={cn(dmsansfont)}>
                <div className="grid grid-cols-2 gap-4 mt-5">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi5.png"
                      width={25}
                      height={25}
                      alt="google docs"
                    />
                    <p className="text-sm">MS Word</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi6.png"
                      width={25}
                      height={25}
                      alt="google sheets"
                    />
                    <p className="text-sm">MS Excel</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi7.png"
                      width={25}
                      height={25}
                      alt="google slides"
                    />
                    <p className="text-sm">MS PowerPoint</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi2.webp"
                      width={25}
                      height={25}
                      alt="gmail"
                    />
                    <p className="text-sm">MS Outlook</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi18.png"
                      width={25}
                      height={25}
                      alt="google slides"
                    />
                    <p className="text-sm">MS OneNote</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/microsoft-ltsc/pi12.png"
                      width={25}
                      height={25}
                      alt="google surveys"
                    />
                    <p className="text-sm">MS Access (PC Only)</p>
                  </div>
                </div>
              </div>
            </EachPlans>
            <EachPlans
              height={"min-h-[1070px] bg-white/50"}
              border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
              productTitle="Apps for business"
              productMoto="Transform Your Business with 365 Apps for Business"
              price={updatedPrices["apps-for-business"].annually}
              billingCycle={billingCycle}
              buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/apps-for-business"
              duration="user/mo"
              buttonName="Buy Now"
              savings="Receive Quotation in Your Mail"
            >
              <div className={cn(dmsansfont)}>
                <div className="mt-8 space-y-4">
                  <div>
                    <h3 className="font-semibold">Storage</h3>
                    <ul className="space-y-2 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi1.svg"
                          width={25}
                          height={25}
                          alt="Google drive"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">1 TB&nbsp;</span>
                          Cloud Storage
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Communicate</h3>
                    <ul className="space-y-2 mt-2">
                      <li className="flex items-center gap-3">
                        <p className="text-sm">
                          (No dedicated email or calendar services included)
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Collaborate</h3>
                    <ul className="space-y-2 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi5.png"
                          width={25}
                          height={25}
                          alt="google docs"
                        />
                        <p className="text-sm">
                          Full Desktop and Online Versions
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi6.png"
                          width={25}
                          height={25}
                          alt="google sheets"
                        />
                        <p className="text-sm">
                          Full Desktop and Online Versions
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi7.png"
                          width={25}
                          height={25}
                          alt="google slides"
                        />
                        <p className="text-sm">
                          Full Desktop and Online Versions
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi18.png"
                          width={25}
                          height={25}
                          alt="google slides"
                        />
                        <p className="text-sm">
                          Full Desktop and Online Versions
                        </p>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold">Control</h3>
                    <ul className="space-y-2 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi9.png"
                          width={25}
                          height={25}
                          alt="google admin console"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Basic </span>
                          Admin Control
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi10.png"
                          width={25}
                          height={25}
                          alt="google endpoint"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Advanced </span>
                          Device Management (Optional Addon)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi15.png"
                          width={25}
                          height={25}
                          alt="google endpoint"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Advanced </span>
                          Data Encryption (Optional Addon)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi11.png"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <p className="text-sm">
                          Advanced Threat Protection (Optional Addon)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi16.png"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <p className="text-sm">
                          Identity and Access Management (Optional Addon)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi17.svg"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <p className="text-sm">
                          Intelligent Security Management
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </EachPlans>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Plans;

const ltscStandard = [
  {
    feature:
      "<b>Classic 2024 Versions</b> of Word, Excel, PowerPoint, and Outlook installed on one PC",
    bg: "",
  },
  {
    feature: "<b>Administrator</b> Group Policy and Volume Activation",
    bg: "",
  },
  {
    feature:
      "<b>Terminal Services</b> for Remote Computers and Virtual Machines",
    bg: "",
  },
  {
    feature: "<b>App</b> Telemetry",
    bg: "",
  },
  {
    feature: "<b>Windows Rights Management Services</b> for Windows Server",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Applications Included:</b>",
    bg: "bg-[#BBFFAA]",
  },
];

const ltscStandardMac = [
  {
    feature:
      "<b>Classic 2024 Versions</b> of Word, Excel, PowerPoint, and Outlook installed on one PC",
    bg: "",
  },
  {
    feature: "<b>Administrator</b> Volume Activation",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Applications Included:</b>",
    bg: "bg-[#BBFFAA]",
  },
];

const ltscProfessional = [
  {
    feature:
      "<b>Classic 2024 Versions</b> of Word, Excel, PowerPoint, and Outlook installed on one PC",
    bg: "",
  },
  {
    feature: "<b>Administrator</b> Group Policy and Volume Activation",
    bg: "",
  },
  {
    feature:
      "<b>Terminal Services</b> for Remote Computers and Virtual Machines",
    bg: "",
  },
  {
    feature: "<b>App</b> Telemetry",
    bg: "",
  },
  {
    feature: "<b>Windows Rights Management Services</b> for Windows Server",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Microsoft Access (PC only)</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Applications Included:</b>",
    bg: "bg-[#BBFFAA]",
  },
];
