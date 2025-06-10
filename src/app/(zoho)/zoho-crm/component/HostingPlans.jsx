"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import EachPlans from "@/components/reusables/universal/EachPlans";
import onWheelSlider from "@/lib/plansScroll";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import React, { useMemo, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import styled from "styled-components";
import whmcsData from "../../../../../data/whmcs.json";
import "./Hero.css";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = React.useState("annually");

  const [updatedPrices, setUpdatedPrices] = React.useState({
    "zoho-crm-standard": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "zoho-crm-professional": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "zoho-crm-enterprise": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "zoho-crm-ultimate": {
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
        if (item.slug === "zoho-crm-standard") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-crm-standard": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "zoho-crm-professional") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-crm-professional": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "zoho-crm-enterprise") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-crm-enterprise": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "zoho-crm-ultimate") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-crm-ultimate": {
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
                "text-center font-[700] sm:leading-[44px] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your{" "}
              <span className="zoho-crm-text-gradient">Zoho CRM</span> plan !
            </h2>
            <h3
              class={
                "text-center text-[#424B57] font-normal text-sm sm:text-base leading-6 md:text-lg max-w-[700px] sm:mt-2 " +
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
                  billingCycle === "monthly"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  Great for short-term value and growth
                </span>
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  A balanced choice for steady progress.
                </span>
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
                <EachPlans
                  productTitle="CRM Standard"
                  productMoto="Streamline your business with Zoho CRM Standard."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["zoho-crm-standard"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["zoho-crm-standard"].annually
                      : updatedPrices["zoho-crm-standard"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/zoho-crm/zoho-crm-standard?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }`}
                  duration="user/mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (upto 34% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                >
                  {zohoCRMStandard?.map((item, index) => (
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
                  productTitle="CRM Professional"
                  productMoto="Maximize growth and profit with Zoho CRM Professional."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["zoho-crm-professional"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["zoho-crm-professional"].annually
                      : updatedPrices["zoho-crm-professional"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/zoho-crm/zoho-crm-professional?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }`}
                  duration="user/mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (upto 34% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                >
                  {zohoCRMProfessional?.map((item, index) => (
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
                  productTitle="CRM Enterprise"
                  productMoto="Boost efficiency and growth with Zoho CRM Enterprise."
                  featured={true}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["zoho-crm-enterprise"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["zoho-crm-enterprise"].annually
                      : updatedPrices["zoho-crm-enterprise"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/zoho-crm/zoho-crm-enterprise?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }`}
                  duration="user/mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (upto 34% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                >
                  {zohoCRMEnterprise?.map((item, index) => (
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
                  productTitle="CRM Ultimate"
                  productMoto="Achieve peak potential with Zoho CRM Ultimate."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["zoho-crm-ultimate"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["zoho-crm-ultimate"].annually
                      : updatedPrices["zoho-crm-ultimate"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/zoho-crm/zoho-crm-ultimate?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }`}
                  duration="user/mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (upto 34% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                >
                  {zohoCRMUltimate?.map((item, index) => (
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
              </Slider>
            </SliderWrap>
          </div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;

const zohoCRMStandard = [
  {
    feature: "<b>Mass</b> Email",
    bg: "",
  },
  {
    feature: "<b>Custom</b> Modules",
    bg: "",
  },
  {
    feature: "<b>Workflows</b> Automation",
    bg: "",
  },
  {
    feature: "<b>Cadences</b> for Sales Engagement",
    bg: "",
  },
  {
    feature: "<b>Sales</b> Forecasting",
    bg: "",
  },
  {
    feature: "<b>Lookup</b> Fields",
    bg: "",
  },
  {
    feature: "<b>Canvas</b> - CRM Customization",
    bg: "",
  },
  {
    feature: "<b>Office 365</b> Integration",
    bg: "",
  },
  {
    feature: "<b>Zoho Marketplace</b> Extensions",
    bg: "",
  },
];

const zohoCRMProfessional = [
  {
    feature: "<b>Blueprint</b> - Process Automation",
    bg: "",
  },
  {
    feature: "<b>CPQ</b> - Configure, Price, Quote",
    bg: "",
  },
  {
    feature: "<b>SalesSignals</b> - Real-time Alerts",
    bg: "",
  },
  {
    feature: "<b>Inventory</b> Management",
    bg: "",
  },
  {
    feature: "<b>Webhooks</b> for Automation",
    bg: "",
  },
  {
    feature: "<b>Assignment</b> Rules",
    bg: "",
  },
  {
    feature: "<b>Validation</b> Rules",
    bg: "",
  },
  {
    feature: "<b>Kiosk Studio</b> for Custom Apps",
    bg: "",
  },
  {
    feature: "<b>Google Ads</b> Integration",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Standard</b>",
    bg: "bg-[#BBFFAA]",
  },
];

const zohoCRMEnterprise = [
  {
    feature: "<b>Zia</b> - AI Assistant",
    bg: "",
  },
  {
    feature: "<b>Territory</b> Management",
    bg: "",
  },
  {
    feature: "<b>Custom</b> Functions",
    bg: "",
  },
  {
    feature: "<b>Journey</b> Orchestration",
    bg: "",
  },
  {
    feature: "<b>Multi-user</b> Portals",
    bg: "",
  },
  {
    feature: "<b>Page</b> Layouts",
    bg: "",
  },
  {
    feature: "<b>Client</b> Scripts",
    bg: "",
  },
  {
    feature: "<b>Approval</b> Process",
    bg: "",
  },
  {
    feature: "<b>Sandbox</b> - Testing Environment",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Professional</b>",
    bg: "bg-[#BBFFAA]",
  },
];

const zohoCRMUltimate = [
  {
    feature: "<b>Enhanced</b> Feature Limits",
    bg: "",
  },
  {
    feature: "<b>Extended</b> AI Capabilities",
    bg: "",
  },
  {
    feature: "<b>Advanced</b> Customization",
    bg: "",
  },
  {
    feature: "<b>Data</b> Preparation",
    bg: "",
  },
  {
    feature: "<b>Augmented</b> Analytics",
    bg: "",
  },
  {
    feature: "<b>Data</b> Storytelling",
    bg: "",
  },
  {
    feature: "<b>Unified</b> Business Insights",
    bg: "",
  },
  {
    feature: "<b>Advanced</b> Administration",
    bg: "",
  },
  {
    feature: "<b>Enhanced</b> Security",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Enterprise</b>",
    bg: "bg-[#BBFFAA]",
  },
];
