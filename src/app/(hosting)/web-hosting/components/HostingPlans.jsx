"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import React from "react";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import onWheelSlider from "@/lib/plansScroll";
import whmcsData from "../../../../../data/whmcs.json";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { schoolbellFont } from "@/components/font/schoolbell";

function HostingPlans() {
  const searchParams = useSearchParams();
  let plans = searchParams.get("plans");
  const refFrom = searchParams.get("offer");
  // const refFrom = "none";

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
        breakpoint: 1140,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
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
      margin-top: 3.5rem !important;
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
    <>
      <section class="mt-16 px-4 lg:px-16" id="plans">
        <div class="container mx-auto px-0">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Choose the Best Web Hosting Plan
            </h2>
          </div>

          <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
            <div
              className={
                "flex bg-[#F4F4F4] rounded-[2px] sm:rounded-[110px] px-2 md:px-3 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  billingCycle === "monthly"
                    ? "py-1 md:py-2 px-2 md:px-4 me-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-1 md:py-2 px-2 md:px-4 me-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "py-1 md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-1 md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
              </div>
              <div
                className={
                  billingCycle === "triennially"
                    ? "py-1 md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-1 md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("triennially")}
              >
                Tri-annually
              </div>
              <div>
                <Image
                  src="/images/other/bestdeal.png"
                  width={100}
                  height={20}
                  className="absolute md:-top-[26px] md:right-[20px] -top-[27px] right-[5px] h-[26px] sm:hidden"
                  alt="70% off"
                />
                <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[32px] font-[500] z-[1] sm:hidden">
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}
                </div>
                <div className="absolute text-[#0000007d] md:-top-[22px] md:right-[45px] -top-[22px] right-[32px] font-[500] z-0 sm:hidden">
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}
                </div>

                <Image
                  src="/images/other/arrow.png"
                  width={70}
                  height={40}
                  className="hidden sm:block absolute top-[10px] -right-[60px] sm:-right-[65px] h-[30px] sm:h-[40px] object-contain"
                  alt="70% off"
                />
                <div
                  className={
                    `hidden sm:block  absolute top-0 -right-[140px] sm:-right-[175px] h-[40px] object-contain text-[#707070] sm:text-[18px] ` +
                    schoolbellFont
                  }
                >
                  Flat 70% off on <br /> Tri-annually Plan
                </div>
              </div>
            </div>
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
            className="overflow-hidden"
          >
            <SliderWrap onWheel={(e) => onWheelSlider(e, ref)}>
              <Slider {...settings} ref={ref}>
                {plans == "web_essential" || plans == null ? (
                  <EachPlans
                    planTitle="Basic Plan"
                    planBg="bg-gradient-to-l from-[#363698] to-[#6262B5]"
                    priceColor="text-[#212121]"
                    border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                    offer={refFrom === activeOffer ? "active" : "inactive"}
                    bgColor="bg-white"
                    productTitle="Web Essential"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={
                      billingCycle === "monthly"
                        ? updatedPrices["web-essential"].monthly
                        : billingCycle === "annually"
                        ? updatedPrices["web-essential"].annually
                        : updatedPrices["web-essential"].triennially
                    }
                    billedTitle={
                      billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "annually"
                        : "tri-annually"
                    }
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-essential?billingcycle=${
                      billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "annually"
                        : "triennially"
                    }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                    duration="mo"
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
                        <h1 className={`${item?.bgColor} font-semibold`}>
                          {item?.title}
                        </h1>
                        {item?.description?.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="flex items-center gap-3 px-2"
                          >
                            <img src={desc?.icon} alt="icons" />
                            <p className="text-sm">
                              <span
                                className={`font-semibold ${desc?.bgColor}`}
                              >
                                {desc?.title}
                              </span>
                              &nbsp;{desc?.subtitle}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </EachPlans>
                ) : null}

                {plans == "web_plus" || plans == null ? (
                  <EachPlans
                    planTitle="Basic Standard"
                    planBg="bg-gradient-to-l from-[#4545D6] to-[#3B3BD0]"
                    priceColor="text-[#212121]"
                    border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                    offer={refFrom === activeOffer ? "active" : "inactive"}
                    bgColor="bg-white"
                    productTitle="Web Plus"
                    productMoto="Enhanced rich-features for growing businesses and organizations."
                    price={
                      billingCycle === "monthly"
                        ? updatedPrices["web-plus"].monthly
                        : billingCycle === "annually"
                        ? updatedPrices["web-plus"].annually
                        : updatedPrices["web-plus"].triennially
                    }
                    billedTitle={
                      billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "annually"
                        : "tri-annually"
                    }
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-plus?billingcycle=${
                      billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "annually"
                        : "triennially"
                    }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                    duration="mo"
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
                        <h1 className={` ${item?.bgColor} font-semibold `}>
                          {item?.title}
                        </h1>
                        {item?.description?.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="flex items-center gap-3 px-2"
                          >
                            <img src={desc?.icon} alt="icons" />
                            <p className="text-sm">
                              <span
                                className={` ${desc?.bgColor} font-semibold`}
                              >
                                {desc?.title}
                              </span>
                              &nbsp;{desc?.subtitle}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </EachPlans>
                ) : null}
                {plans == "web_pro" || plans == null ? (
                  <EachPlans
                    planTitle="Best Selling"
                    planBg="bg-gradient-to-r from-[#499636] to-[#1E9001]"
                    priceColor="text-primaryBlue"
                    border=" shadow-[0_3px_10px_rgb(0,0,0,0.2)] border-[#1818B3] "
                    offer={refFrom === activeOffer ? "active" : "inactive"}
                    bgColor="bg-white"
                    productTitle="Web Pro"
                    productMoto="Advanced tools for ambitious entrepreneurs for their success."
                    price={
                      billingCycle === "monthly"
                        ? updatedPrices["web-pro"].monthly
                        : billingCycle === "annually"
                        ? updatedPrices["web-pro"].annually
                        : updatedPrices["web-pro"].triennially
                    }
                    billedTitle={
                      billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "annually"
                        : "tri-annually"
                    }
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-pro?billingcycle=${
                      billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "annually"
                        : "triennially"
                    }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                    duration="mo"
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
                        <h3 className={`font-semibold ${item?.bgColor}`}>
                          {item?.title}
                        </h3>
                        {item?.description?.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="flex items-center gap-3 px-2"
                          >
                            <img src={desc?.icon} alt="icons" />
                            <p className="text-sm">
                              <span
                                className={`${desc?.bgColor} font-semibold `}
                              >
                                {desc?.title}
                              </span>
                              &nbsp;{desc?.subtitle}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </EachPlans>
                ) : null}
                {plans == "web_ultimate" || plans == null ? (
                  <EachPlans
                    planTitle="Premium"
                    planBg="bg-gradient-to-l from-[#D0A100] to-[#EEBA0B]"
                    priceColor="text-[#212121]"
                    border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                    offer={refFrom === activeOffer ? "active" : "inactive"}
                    bgColor="bg-white"
                    productTitle="Web Ultimate"
                    productMoto="Unparalleled performance and unlimited resources for power
              users."
                    price={
                      billingCycle === "monthly"
                        ? updatedPrices["web-ultimate"].monthly
                        : billingCycle === "annually"
                        ? updatedPrices["web-ultimate"].annually
                        : updatedPrices["web-ultimate"].triennially
                    }
                    billedTitle={
                      billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "annually"
                        : "tri-annually"
                    }
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-ultimate?billingcycle=${
                      billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "annually"
                        : "triennially"
                    }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                    duration="mo"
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
                        <h1 className={` font-semibold ${item?.bgColor}`}>
                          {item?.title}
                        </h1>
                        {item?.description?.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="flex items-center gap-3 px-2"
                          >
                            <img src={desc?.icon} alt="icons" />
                            <p className="text-sm">
                              <span
                                className={`font-semibold ${desc?.bgColor}`}
                              >
                                {desc?.title}
                              </span>
                              &nbsp;{desc?.subtitle}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </EachPlans>
                ) : null}
              </Slider>
            </SliderWrap>
          </div>
          <div class="grid md:grid-cols-3 mt-16"></div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;

const webEssential = [
  {
    title: "",
    description: [
      {
        title: "UK Data Center ",
        subtitle: "",
        icon: "/images/svgicons/dataCenter.svg",
      },
      {
        title: "Direct Admin Panel",
        subtitle: "",
        icon: "/images/svgicons/i15.svg",
      },
      {
        title: "Private Data Center",
        subtitle: "",
        icon: "/images/svgicons/dataCenter.svg",
      },
    ],
  },
  {
    title: "Top Features",
    description: [
      {
        title: "No. of Website",
        subtitle: "(Max 1)",
        icon: "/images/svgicons/i1.svg",
      },
      {
        title: "No. of Emails",
        subtitle: "(Max 10)",
        icon: "/images/svgicons/i21.svg",
      },
      {
        title: "Unlimited",
        subtitle: "nvme-SSD",
        icon: "/images/svgicons/i17.svg",
      },
      {
        title: "5",
        subtitle: "MySQL Databases",
        icon: "/images/svgicons/i18.svg",
      },
      {
        title: "Unmetered",
        subtitle: "Bandwidth",
        icon: "/images/svgicons/i5.svg",
      },
    ],
  },
  {
    title: "Utilites & Tools",
    description: [
      {
        title: "Weekly",
        subtitle: "Backup",
        icon: "/images/svgicons/i4.svg",
      },

      {
        title: "Free",
        subtitle: "1-click Wordpress install",
        icon: "/images/svgicons/i3.svg",
      },
      {
        title: "Free SSL Certificate",
        subtitle: "(Rs. 4,490/yr value)",
        icon: "/images/svgicons/i2.svg",
        bgColor: "bg-[#FFEEA9]",
      },
    ],
  },
  {
    title: "Performance & Security",
    description: [
      {
        title: "",
        subtitle: "Let’s Encrypt Certificate ",
        icon: "/images/svgicons/i12.svg",
      },
      {
        title: "",
        subtitle: "LiteSpeed Web Server",
        icon: "/images/svgicons/i8.svg",
      },
      {
        title: "",
        subtitle: "Immunify Malware Scans & Protection",
        icon: "/images/svgicons/i11.svg",
      },
      {
        title: "",
        subtitle: "Web Application Firewall ",
        icon: "/images/svgicons/firewall.svg",
      },
      {
        title: "",
        subtitle: "Malware Scanner ",
        icon: "/images/svgicons/i24.svg",
      },
      {
        title: "",
        subtitle: "Secure Access Manager",
        icon: "/images/svgicons/secureAccessManager.svg",
      },
    ],
  },
  {
    title: "LVE RAM: 2 GB",
    bgColor: "bg-[#FFEEA9]",
  },
];

const webPlus = [
  {
    title: "",
    description: [
      {
        title: "US & EU Data Center",
        subtitle: "",
        icon: "/images/svgicons/dataCenter.svg",
      },
      {
        title: "cPanel Control Panel",
        subtitle: "",
        icon: "/images/svgicons/cpanellogo.svg",
      },
      {
        title: "Private Data Center",
        subtitle: "",
        icon: "/images/svgicons/dataCenter.svg",
      },
    ],
  },
  {
    title: "Top Features",
    description: [
      {
        title: "No. of Website",
        subtitle: "(Max 5)",
        icon: "/images/svgicons/i1.svg",
      },
      {
        title: "No. of Emails",
        subtitle: "(Max 25)",
        icon: "/images/svgicons/i21.svg",
      },
      {
        title: "Unlimited",
        subtitle: "nvme-SSD",
        icon: "/images/svgicons/i17.svg",
      },
      {
        title: "10",
        subtitle: "MySQL Databases",
        icon: "/images/svgicons/i18.svg",
      },
      {
        title: "Unmetered",
        subtitle: "Bandwidth",
        icon: "/images/svgicons/i5.svg",
      },
    ],
  },
  {
    title: "Utilites & Tools",
    description: [
      {
        title: "Daily",
        subtitle: "Backup",
        icon: "/images/svgicons/i4.svg",
      },

      {
        title: "Free",
        subtitle: "1-click Wordpress install",
        icon: "/images/svgicons/i3.svg",
      },
      {
        title: "Free SSL Certificate",
        subtitle: "(Rs. 4,490/yr value)",
        icon: "/images/svgicons/i2.svg",
        bgColor: "bg-[#FFEEA9]",
      },
    ],
  },
  {
    title: "Performance & Security",
    description: [
      {
        title: "",
        subtitle: "Let’s Encrypt Certificate ",
        icon: "/images/svgicons/i12.svg",
      },
      {
        title: "",
        subtitle: "LiteSpeed Web Server",
        icon: "/images/svgicons/i8.svg",
      },
      {
        title: "",
        subtitle: "Immunify Malware Scans & Protection",
        icon: "/images/svgicons/i11.svg",
      },
      {
        title: "",
        subtitle: "Web Application Firewall ",
        icon: "/images/svgicons/firewall.svg",
      },
      {
        title: "",
        subtitle: "Malware Scanner ",
        icon: "/images/svgicons/i24.svg",
      },
      {
        title: "",
        subtitle: "Secure Access Manager",
        icon: "/images/svgicons/secureAccessManager.svg",
      },
    ],
  },
  {
    title: "LVE RAM: 2 GB",
    bgColor: "bg-[#FFEEA9]",
  },
];

const webPro = [
  {
    title: "",
    description: [
      {
        title: "US & EU Center",
        subtitle: "",
        icon: "/images/svgicons/dataCenter.svg",
      },
      {
        title: "cPanel Control Panel",
        subtitle: "",
        icon: "/images/svgicons/cpanellogo.svg",
      },
      {
        title: "Private Data Center",
        subtitle: "",
        icon: "/images/svgicons/dataCenter.svg",
      },
    ],
  },
  {
    title: "Top Features",
    description: [
      {
        title: "Unlimited",
        subtitle: "Website",
        icon: "/images/svgicons/i1.svg",
      },
      {
        title: "Unlimited",
        subtitle: "Emails",
        icon: "/images/svgicons/i21.svg",
      },
      {
        title: "Unlimited",
        subtitle: "nvme-SSD",
        icon: "/images/svgicons/i17.svg",
      },
      {
        title: "25",
        subtitle: "MySQL Databases",
        icon: "/images/svgicons/i18.svg",
      },
      {
        title: "Unmetered",
        subtitle: "Bandwidth",
        icon: "/images/svgicons/i5.svg",
      },
    ],
  },
  {
    title: "Utilites & Tools",
    description: [
      {
        title: "Daily",
        subtitle: "Backup",
        icon: "/images/svgicons/i4.svg",
      },
      {
        title: "Terminal",
        subtitle: "Access",
        icon: "/images/svgicons/i17.svg",
      },
      {
        title: "Python/Nodejs ",
        subtitle: "Compatibility",
        icon: "/images/svgicons/nodeJS.svg",
      },
      {
        title: "Free",
        subtitle: "1-click Wordpress install",
        icon: "/images/svgicons/i3.svg",
      },
      {
        title: "Free SSL Certificate",
        subtitle: "(Rs. 4,490/yr value)",
        icon: "/images/svgicons/i2.svg",
        bgColor: "bg-[#FFEEA9]",
      },
      {
        title: "Free .COM /.ORG /.NET Domain",
        subtitle: "",
        icon: "/images/svgicons/i13.svg",
        bgColor: "bg-[#FFEEA9]",
      },
    ],
  },
  {
    title: "Performance & Security",
    description: [
      {
        title: "",
        subtitle: "Let’s Encrypt Certificate ",
        icon: "/images/svgicons/i12.svg",
      },
      {
        title: "",
        subtitle: "LiteSpeed Web Server",
        icon: "/images/svgicons/i8.svg",
      },
      {
        title: "",
        subtitle: "Immunify Malware Scans & Protection",
        icon: "/images/svgicons/i11.svg",
      },
      {
        title: "",
        subtitle: "Web Application Firewall ",
        icon: "/images/svgicons/firewall.svg",
      },
      {
        title: "",
        subtitle: "Malware Scanner ",
        icon: "/images/svgicons/i24.svg",
      },
      {
        title: "",
        subtitle: "Secure Access Manager",
        icon: "/images/svgicons/secureAccessManager.svg",
      },
    ],
  },
  {
    title: "LVE RAM: 4 GB",
    bgColor: "bg-[#FFEEA9]",
  },
];

const webUltimate = [
  {
    title: "",
    description: [
      {
        title: "US & EU Data Center",
        subtitle: "",
        icon: "/images/svgicons/dataCenter.svg",
      },
      {
        title: "cPanel Control Panel",
        subtitle: "",
        icon: "/images/svgicons/cpanellogo.svg",
      },
      {
        title: "Private Data Center",
        subtitle: "",
        icon: "/images/svgicons/dataCenter.svg",
      },
    ],
  },
  {
    title: "Top Features",
    description: [
      {
        title: "Unlimited",
        subtitle: "Website",
        icon: "/images/svgicons/i1.svg",
      },
      {
        title: "Unlimited",
        subtitle: "Emails",
        icon: "/images/svgicons/i21.svg",
      },
      {
        title: "Unlimited",
        subtitle: "nvme-SSD",
        icon: "/images/svgicons/i17.svg",
      },
      {
        title: "Unlimited",
        subtitle: "MySQL Databases",
        icon: "/images/svgicons/i18.svg",
      },
      {
        title: "Unmetered",
        subtitle: "Bandwidth",
        icon: "/images/svgicons/i5.svg",
      },
    ],
  },
  {
    title: "Utilites & Tools",
    description: [
      {
        title: "Daily",
        subtitle: "Backup",
        icon: "/images/svgicons/i4.svg",
      },
      {
        title: "Terminal",
        subtitle: "Access",
        icon: "/images/svgicons/i17.svg",
      },
      {
        title: "Python/Nodejs ",
        subtitle: "Compatibility",
        icon: "/images/svgicons/nodeJS.svg",
      },
      {
        title: "Free",
        subtitle: "1-click Wordpress install",
        icon: "/images/svgicons/i3.svg",
      },
      {
        title: "Free SSL Certificate",
        subtitle: "(Rs. 4,490/yr value)",
        icon: "/images/svgicons/i2.svg",
        bgColor: "bg-[#FFEEA9]",
      },
      {
        title: "Free .COM /.ORG /.NET Domain",
        subtitle: "",
        icon: "/images/svgicons/i13.svg",
        bgColor: "bg-[#FFEEA9]",
      },
    ],
  },
  {
    title: "Performance & Security",
    description: [
      {
        title: "",
        subtitle: "Let’s Encrypt Certificate ",
        icon: "/images/svgicons/i12.svg",
      },
      {
        title: "",
        subtitle: "LiteSpeed Web Server",
        icon: "/images/svgicons/i8.svg",
      },
      {
        title: "",
        subtitle: "Immunify Malware Scans & Protection",
        icon: "/images/svgicons/i11.svg",
      },
      {
        title: "",
        subtitle: "Web Application Firewall ",
        icon: "/images/svgicons/firewall.svg",
      },
      {
        title: "",
        subtitle: "Malware Scanner ",
        icon: "/images/svgicons/i24.svg",
      },
      {
        title: "",
        subtitle: "Secure Access Manager",
        icon: "/images/svgicons/secureAccessManager.svg",
      },
    ],
  },
  {
    title: "LVE RAM: 4 GB",
    bgColor: "bg-[#FFEEA9]",
  },
];
