"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import Image from "next/image";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";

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
        if (item.slug === "business-basic-with-teams") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-basic": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "business-standard-1") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-standard": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "business-premium") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-premium": {
              annually: item.pricing.NPR.annually,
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
              "text-center font-[700] sm:font-bold sm:leading-[44px] text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
              poppinsfont
            }
            id="plans"
          >
            Get{" "}
            <span className="ms-office-365-text-gradient">
              Microsoft Office 365{" "}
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
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi2.webp"
                          width={25}
                          height={25}
                          alt="gmail"
                        />
                        <p className="text-sm">
                          Secured & Professional Email (50 GB Mailbox)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi3.png"
                          width={25}
                          height={25}
                          alt="google calendar"
                        />
                        <p className="text-sm">
                          HD Video Calls and Online Meetings (Upto 300 users)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi4.svg"
                          width={25}
                          height={25}
                          alt="google meet"
                        />
                        <p className="text-sm">
                          Shared Calendars and Scheduling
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
                          Create and Edit Documents Online
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi6.png"
                          width={25}
                          height={25}
                          alt="google sheets"
                        />
                        <p className="text-sm">Advanced Data Analysis Online</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi7.png"
                          width={25}
                          height={25}
                          alt="google slides"
                        />
                        <p className="text-sm">Online Presentations</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi8.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">
                          Team Sites and Document Libraries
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
                          Security & Admin Control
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
                          <span className="font-semibold">Standard </span>
                          Endpoint Management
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
                          Basic Data Protection and Compliance
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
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
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi2.webp"
                          width={25}
                          height={25}
                          alt="gmail"
                        />
                        <p className="text-sm">
                          Secured & Professional Email (50 GB Mailbox)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi3.png"
                          width={25}
                          height={25}
                          alt="google calendar"
                        />
                        <p className="text-sm">
                          HD Video Calls and Online Meetings (Upto 300 users)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi4.svg"
                          width={25}
                          height={25}
                          alt="google meet"
                        />
                        <p className="text-sm">
                          Shared Calendars and Scheduling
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
                          src="/images/optimized/microsoft-ltsc/pi8.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">
                          Team Sites and Document Libraries
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi12.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">
                          Advanced Database Management (PC Only)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi13.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">
                          Professional Publications (PC Only)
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
                          <span className="font-semibold">Enhanced </span>
                          Security & Admin Control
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
                          <span className="font-semibold">Standard </span>
                          Endpoint Management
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
                          Basic Data Protection and Compliance
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi14.png"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <p className="text-sm">Appointment Scheduling</p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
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
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi2.webp"
                          width={25}
                          height={25}
                          alt="gmail"
                        />
                        <p className="text-sm">
                          Secured & Professional Email (50 GB Mailbox)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi3.png"
                          width={25}
                          height={25}
                          alt="google calendar"
                        />
                        <p className="text-sm">
                          HD Video Calls and Online Meetings (Upto 300 users)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi4.svg"
                          width={25}
                          height={25}
                          alt="google meet"
                        />
                        <p className="text-sm">
                          Shared Calendars and Scheduling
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
                          src="/images/optimized/microsoft-ltsc/pi8.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">
                          Team Sites and Document Libraries
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi12.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">
                          Advanced Database Management (PC Only)
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi13.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">
                          Professional Publications (PC Only)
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
                          <span className="font-semibold">Advanced </span>
                          Security & Admin Control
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
                          Device Management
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
                          Data Encryption
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi11.png"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <p className="text-sm">Advanced Threat Protection</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/microsoft-ltsc/pi16.png"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <p className="text-sm">
                          Identity and Access Management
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

        <div className="grid md:grid-cols-3 mt-16"></div>
      </div>
    </section>
  );
}

export default Plans;
