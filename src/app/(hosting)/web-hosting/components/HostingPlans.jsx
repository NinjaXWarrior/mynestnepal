"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { schoolbellFont } from "@/components/font/schoolbell";
import EachPlans from "@/components/reusables/universal/EachPlans";
import onWheelSlider from "@/lib/plansScroll";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useMemo, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import styled from "styled-components";
import whmcsData from "../../../../../data/whmcs.json";

function HostingPlans() {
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
      margin-top: 4.5rem !important;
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
      <section class="mt-16" id="plans">
        <div class="container">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-[700] sm:font-bold sm:leading-[44px] text-[22px] sm:text-3xl md:text-4xl lg:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose the Best <span className="web-hosting-text-gradient">Web Hosting</span>{" "}
              plan !
            </h2>
            <h3
              class={
                "text-center text-[#424B57] font-normal text-sm sm:text-lg max-w-[700px] sm:mt-2 " +
                poppinsfont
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
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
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
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("triennially")}
              >
                Tri-Annually
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  Great for long-term value and growth
                </span>
              </div>
              <div>
                <div className="w-[100px] bg-blue-500 absolute md:-top-[26px] md:right-[24px] -top-[27px] right-[32px] h-[26px] md:hidden rounded-t-md" />
                <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[58px] font-[500] z-[1] md:hidden">
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}
                </div>

                <Image
                  src="/images/optimized/other/arrow.png"
                  width={70}
                  height={40}
                  className="hidden lg:block absolute top-[10px] -right-[60px] lg:-right-[65px] h-[30px] lg:h-[40px] object-contain"
                  alt="70% off"
                />
                <div
                  className={
                    `hidden lg:block absolute top-0 -right-[140px] lg:-right-[175px] h-[40px] object-contain text-[#707070] lg:text-[18px] ` +
                    schoolbellFont
                  }
                >
                  Flat{" "}
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}{" "}
                  on <br /> Tri-annually Plan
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
          >
            <SliderWrap onWheel={(e) => onWheelSlider(e, ref)}>
              <Slider {...settings} ref={ref}>
                {plans == "web_essential" || plans == null ? (
                  <EachPlans
                    productTitle="Web Essential"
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
                    buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-essential?billingcycle=${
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
                  </EachPlans>
                ) : null}

                {plans == "web_plus" || plans == null ? (
                  <EachPlans
                    productTitle="Web Plus"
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
                    buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-plus?billingcycle=${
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
                  </EachPlans>
                ) : null}
                {plans == "web_pro" || plans == null ? (
                  <EachPlans
                    productTitle="Web Pro"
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
                    buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-pro?billingcycle=${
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
                  </EachPlans>
                ) : null}
                {plans == "web_ultimate" || plans == null ? (
                  <EachPlans
                    productTitle="Web Ultimate"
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
                    buyLink={`https://myaccount.nestwebhost.com/store/web-hosting/web-ultimate?billingcycle=${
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
                  </EachPlans>
                ) : null}
              </Slider>
            </SliderWrap>
          </div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;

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
