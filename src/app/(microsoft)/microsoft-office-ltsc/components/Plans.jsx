"use client";

import Slider from "react-slick";
import styled from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useMemo, useRef, useState, useEffect } from "react";

import whmcsData from "../../../../../data/whmcs.json";
import onWheelSlider from "@/lib/plansScroll";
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

  var settings = {
    dots: true,
    dotsClass: "custom-dots",
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    adaptiveHeight: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const ref = useRef(null);

  const SliderWrap = styled.div`
    .slick-slider {
      margin-top: 5rem !important;
      -webkit-user-select: text;
      -khtml-user-select: text;
      -moz-user-select: text;
      -ms-user-select: text;
      user-select: text;

      .slick-list {
        overflow: visible !important;
        .slick-track {
          display: flex !important;
          .slick-slide {
            height: inherit !important;
          }
          .slick-slide > div:first-child {
            height: 100% !important;
          }
        }
      }

      .custom-dots {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        position: absolute !important;
        top: 0;
        left: 0;
        right: 0;
        margin-top: -2.5rem !important;
      }

      @media only screen and (max-width: 768px) {
        .custom-dots {
          margin-top: -3.5rem !important;
        }
      }

      .custom-dots li:not(.slick-active) {
        width: 60px !important;
      }

      .custom-dots li {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
      }

      .custom-dots li button {
        width: 35px !important;
        height: 7px !important;
        padding: 0 !important;
        background-color: black !important;
        border-radius: 10px !important;
        opacity: 0.25 !important;
        text-indent: -9999px;
      }

      .custom-dots li.slick-active button {
        width: 60px !important;
        opacity: 1 !important;
      }
    }
    @media only screen and (max-width: 768px) {
      .slick-slider {
        margin-top: 3.5rem !important;
      }
    }
  `;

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
    <section class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
      <div class="container mx-auto">
        <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
          <h2
            class={
              "text-center font-bold text-4xl md:text-5xl sm:items-center mb-0 " +
              poppinsfont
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
          <SliderWrap onWheel={(e) => onWheelSlider(e, ref)}>
            <Slider {...settings} ref={ref}>
              <EachPlans
                productTitle="Office LTSC Standard for Mac 2024"
                productMoto="Boost Productivity with Office LTSC Standard for Mac 2024."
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
                  <div class="grid grid-cols-2 gap-4 mt-5">
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi5.png"
                        width={25}
                        height={25}
                        alt="google docs"
                      />
                      <p class="text-sm">MS Word</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi6.png"
                        width={25}
                        height={25}
                        alt="google sheets"
                      />
                      <p class="text-sm">MS Excel</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi7.png"
                        width={25}
                        height={25}
                        alt="google slides"
                      />
                      <p class="text-sm">MS PowerPoint</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi2.webp"
                        width={25}
                        height={25}
                        alt="gmail"
                      />
                      <p class="text-sm">MS Outlook</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi18.png"
                        width={25}
                        height={25}
                        alt="google slides"
                      />
                      <p class="text-sm">MS OneNote</p>
                    </div>
                  </div>
                </div>
              </EachPlans>
              <EachPlans
                productTitle="Office LTSC Standard 2024"
                productMoto="Boost Productivity with Office LTSC Standard for Windows 2024."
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
                  <div class="grid grid-cols-2 gap-4 mt-5">
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi5.png"
                        width={25}
                        height={25}
                        alt="google docs"
                      />
                      <p class="text-sm">MS Word</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi6.png"
                        width={25}
                        height={25}
                        alt="google sheets"
                      />
                      <p class="text-sm">MS Excel</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi7.png"
                        width={25}
                        height={25}
                        alt="google slides"
                      />
                      <p class="text-sm">MS PowerPoint</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi2.webp"
                        width={25}
                        height={25}
                        alt="gmail"
                      />
                      <p class="text-sm">MS Outlook</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi18.png"
                        width={25}
                        height={25}
                        alt="google slides"
                      />
                      <p class="text-sm">MS OneNote</p>
                    </div>
                  </div>
                </div>
              </EachPlans>
              <EachPlans
                productTitle="Office LTSC Professional Plus 2024"
                productMoto="Enhance Efficiency with Office LTSC Professional Plus 2024."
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
                  <div class="grid grid-cols-2 gap-4 mt-5">
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi5.png"
                        width={25}
                        height={25}
                        alt="google docs"
                      />
                      <p class="text-sm">MS Word</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi6.png"
                        width={25}
                        height={25}
                        alt="google sheets"
                      />
                      <p class="text-sm">MS Excel</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi7.png"
                        width={25}
                        height={25}
                        alt="google slides"
                      />
                      <p class="text-sm">MS PowerPoint</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi2.webp"
                        width={25}
                        height={25}
                        alt="gmail"
                      />
                      <p class="text-sm">MS Outlook</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi18.png"
                        width={25}
                        height={25}
                        alt="google slides"
                      />
                      <p class="text-sm">MS OneNote</p>
                    </div>
                    <div class="flex items-center gap-3">
                      <Image
                        src="/images/microsoft/pi12.png"
                        width={25}
                        height={25}
                        alt="google surveys"
                      />
                      <p class="text-sm">MS Access (PC Only)</p>
                    </div>
                  </div>
                </div>
              </EachPlans>
              <EachPlans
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
                  <div class="mt-8 space-y-4">
                    <div>
                      <h3 class="font-semibold">Storage</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi1.svg"
                            width={25}
                            height={25}
                            alt="Google drive"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">1 TB&nbsp;</span>
                            Cloud Storage
                          </p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Communicate</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <p class="text-sm">
                            (No dedicated email or calendar services included)
                          </p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Collaborate</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi5.png"
                            width={25}
                            height={25}
                            alt="google docs"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi6.png"
                            width={25}
                            height={25}
                            alt="google sheets"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi7.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi18.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi8.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Team Sites and Document Libraries
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi12.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Advanced Database Management (PC Only)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi13.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Professional Publications (PC Only)
                          </p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 class="font-semibold">Control</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi9.png"
                            width={25}
                            height={25}
                            alt="google admin console"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Basic </span>
                            Admin Control
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi10.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Advanced </span>
                            Device Management (Optional Addon)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi15.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Advanced </span>
                            Data Encryption (Optional Addon)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi11.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">
                            Advanced Threat Protection (Optional Addon)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi16.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">
                            Identity and Access Management (Optional Addon)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi17.svg"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">Intelligent Security Management</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
            </Slider>
          </SliderWrap>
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
