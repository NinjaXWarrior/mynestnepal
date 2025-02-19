"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { schoolbellFont } from "@/components/font/schoolbell";
import EachPlans from "./EachPlans";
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
  const [billingCycle, setBillingCycle] = React.useState("annually");

  const [updatedPrices, setUpdatedPrices] = React.useState({
    "bigin-crm-express": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "bigin-crm-premier": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "bigin-crm-360": {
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
    slidesToShow: 3,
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
        if (item.slug === "bigin-crm-express") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "bigin-crm-express": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "bigin-crm-premier") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "bigin-crm-premier": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "bigin-crm-360") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "bigin-360": {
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
          <div class="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              class={
                "text-center font-bold text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose Your <span className="text-white">Bigin</span> Plan
            </h2>
            <div
              class={
                "text-center text-[#393939] font-normal text-lg max-w-[700px] mt-2 " +
                poppinsfont
              }
            >
              Boost productivity with Bigin by Zoho - the ultimate CRM for small
              businesses. Contact us today for seamless integration & expert
              guidance.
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
            className="max-w-screen-xl mx-auto"
          >
            <SliderWrap onWheel={(e) => onWheelSlider(e, ref)}>
              <Slider {...settings} ref={ref}>
                <EachPlans
                  productTitle="Bigin Express"
                  productMoto="Affordable CRM solution for small teams and growing businesses."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["bigin-crm-express"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["bigin-crm-express"].annually
                      : updatedPrices["bigin-crm-express"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/bigin-crm/bigin-crm-express?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }`}
                  duration="mo/user"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (50% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                >
                  {biginExpress?.map((item, index) => (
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
                </EachPlans>
                <EachPlans
                  productTitle="Bigin Premier"
                  productMoto="Advanced CRM solution for scaling businesses with automation and customization."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["bigin-crm-premier"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["bigin-crm-premier"].annually
                      : updatedPrices["bigin-crm-premier"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/bigin-crm/bigin-crm-premier?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }`}
                  duration="mo/user"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (50% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                >
                  {biginPremier?.map((item, index) => (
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
                </EachPlans>
                <EachPlans
                  productTitle="Bigin 360"
                  productMoto="Enterprise-grade CRM with premium features for large teams and high-volume operations."
                  featured={true}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["bigin-crm-360"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["bigin-crm-360"].annually
                      : updatedPrices["bigin-crm-360"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/bigin-crm/bigin-360?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }`}
                  duration="mo/user"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (50% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                >
                  {bigin360?.map((item, index) => (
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

const biginExpress = [
  {
    feature: "<b>3</b> Team Pipelines",
    bg: "",
  },
  {
    feature: "<b>50,000</b> Records",
    bg: "",
  },
  {
    feature: "<b>Email & WhatsApp Business</b> Integration",
    bg: "",
  },
  {
    feature: "<b>30</b> Automations",
    bg: "",
  },
  {
    feature: "<b>Mass Emails</b> with Email Insights",
    bg: "",
  },
  {
    feature: "<b>No-code Forms</b> for Contacts & Pipelines",
    bg: "",
  },
  {
    feature: "<b>Customizable Dashboards</b> with Charts and KPIs",
    bg: "",
  },
  {
    feature: "<b>10 Custom Fields</b> per Module",
    bg: "",
  },
  {
    feature: "<b>Zoho Books, Invoice,</b> and <b>Zoho Meeting</b> Integration",
    bg: "",
  },
  {
    feature:
      "<b>Google Workspace, Microsoft 365, Teams, Zoom Meeting, Mailchimp</b> and <b>X</b> Integration",
    bg: "",
  },
  {
    feature:
      "<b>Facebook, Instagram, LinkedIn, TikTok</b> Leads Ads Integration",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Free</b>",
    bg: "bg-[#BBFFAA]",
  },
];

const biginPremier = [
  {
    feature: "<b>5</b> Team Pipelines",
    bg: "",
  },
  {
    feature: "<b>100,000</b> Records",
    bg: "",
  },
  {
    feature: "<b>Advanced Field Types</b>",
    bg: "",
  },
  {
    feature: "<b>50</b> Advanced Automations",
    bg: "",
  },
  {
    feature: "<b>Payment Links</b>",
    bg: "",
  },
  {
    feature: "<b>Stage Transition Rules</b>",
    bg: "",
  },
  {
    feature: "<b>Global Selling</b> with Multiple Currencies",
    bg: "",
  },
  {
    feature: "<b>Customizable Dashboards</b> - Target Meter",
    bg: "",
  },
  {
    feature: "<b>25 Custom Fields</b> per Module",
    bg: "",
  },
  {
    feature: "<b>Cleanup Duplicates</b>",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Express</b>",
    bg: "bg-[#BBFFAA]",
  },
];

const bigin360 = [
  {
    feature: "<b>15</b> Team Pipelines",
    bg: "",
  },
  {
    feature: "<b>1 Million</b> Records",
    bg: "",
  },
  {
    feature: "<b>Email-In</b> pre-installed with <b>5 aliases</b>",
    bg: "",
  },
  {
    feature: "<b>100</b> Advanced Automation Rules",
    bg: "",
  },
  {
    feature: "<b>File Cabinet</b> pre-installed with <b>5 GB</b> storage",
    bg: "",
  },
  {
    feature: "<b>50 Custom Fields</b> per Module",
    bg: "",
  },
  {
    feature: "<b>1000 Mass Mails</b> per Day",
    bg: "",
  },
  {
    feature: "<b>Highest Limits</b> for Features",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>+ Everything in Premier</b>",
    bg: "bg-[#BBFFAA]",
  },
];
