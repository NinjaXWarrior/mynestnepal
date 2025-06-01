"use client";

import EachPlans from "@/components/reusables/universal/EachPlans";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { useState } from "react";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import onWheelSlider from "@/lib/plansScroll";
import whmcsData from "../../../../../data/whmcs.json";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { schoolbellFont } from "@/components/font/schoolbell";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";

function HostingPlans() {
  const searchParams = useSearchParams();
  // const refFrom = searchParams.get("offer");

  const refFrom = "none";

  const activeOffer = "nestnew81";

  const [billingCycle, setBillingCycle] = useState("annually");

  const reference = useRef(null);

  const [updatedPrices, setUpdatedPrices] = useState({
    "ecommerce-basic": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "ecommerce-starter": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "ecommerce-extreme": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "vps-4c-8g-eu-in": {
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
        breakpoint: 1024,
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
      margin-top: 3.5rem;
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
            color: #393939 !important;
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
        margin-top: 1rem !important;
        position: absolute !important;
        left: calc(50%);
      }

      @media only screen and (max-width: 768px) {
        .custom-dots {
          top: 0;
          left: 0;
          right: 0;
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
  `;

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "ecommerce-basic") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "ecommerce-basic": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "ecommerce-starter") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "ecommerce-starter": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "ecommerce-extreme") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "ecommerce-extreme": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "vps-4c-8g-eu-in") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-4c-8g-eu-in": {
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
      <section ref={reference} class="mt-16 flex justify-between items-start">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              class={
                "text-center font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-5xl md:leading-[44px] sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your{" "}
              <span className="ecom-hosting-text-gradient">
                eCommerce Hosting
              </span>{" "}
              plan !
            </h2>
            <h3
              class={
                "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-[700px] sm:mt-2 " +
                poppinsfont
              }
            >
              Tailored Plans to Elevate and Empower Every Aspect of Your Online
              Presence.
            </h3>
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
                  productTitle="eCommerce Basic"
                  productMoto="For New Online Stores Seeking Stability and Reliability."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["ecommerce-basic"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["ecommerce-basic"].annually
                      : updatedPrices["ecommerce-basic"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/ecommerce-hosting/ecommerce-basic?billingcycle=${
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
                  <>
                    {ecommerceBasic?.map((item, index) => (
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
                  </>
                </EachPlans>
                <EachPlans
                  productTitle="eCommerce Starter"
                  productMoto="For Growing Businesses That Need Performance and Security."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["ecommerce-starter"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["ecommerce-starter"].annually
                      : updatedPrices["ecommerce-starter"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/ecommerce-hosting/ecommerce-starter?billingcycle=${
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
                  <>
                    {ecommerceStarter?.map((item, index) => (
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
                  </>
                </EachPlans>
                <EachPlans
                  productTitle="eCommerce Extreme"
                  productMoto="For High-Traffic Stores Requiring Speed and Scalability."
                  featured={true}
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["ecommerce-extreme"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["ecommerce-extreme"].annually
                      : updatedPrices["ecommerce-extreme"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/ecommerce-hosting/ecommerce-extreme?billingcycle=${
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
                  {ecommerceExtreme?.map((item, index) => (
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
                  productTitle="VPS 4C/8G"
                  productMoto="For Enterprise-Level eCommerce with Maximum Power and Control."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["vps-4c-8g-eu-in"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["vps-4c-8g-eu-in"].annually
                      : updatedPrices["vps-4c-8g-eu-in"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-4c-8g-eu-in?billingcycle=${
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
                  {vps?.map((item, index) => (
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

const ecommerceBasic = [
  {
    feature: "<b>1</b> Website",
    bg: "",
  },
  {
    feature: "<b>10GB</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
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
    feature: "<b>PHP, NodeJS & Python</b> Support",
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
    divider: true,
  },
  {
    feature: "<b>2GB DEDICATED LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const ecommerceStarter = [
  {
    feature: "<b>3</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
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
    feature: "<b>PHP, NodeJS & Python</b> Support",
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
    divider: true,
  },
  {
    feature: "<b>2GB DEDICATED LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const ecommerceExtreme = [
  {
    feature: "<b>Unlimited</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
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
    feature: "<b>PHP, NodeJS & Python</b> Support",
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
    divider: true,
  },
  {
    feature: "<b>4GB DEDICATED LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>1 Free Google Workspace Account</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Merchant API Consultation</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const vps = [
  {
    feature: "<b>4</b> vCPU Cores",
    bg: "",
  },
  {
    feature: "<b>8GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>Full Root</b> Access",
    bg: "",
  },
  {
    feature: "<b>Global</b> Data Center",
    bg: "",
  },
  {
    feature: "<b>nvme</b> SSD Storage",
    bg: "",
  },
  {
    feature: "<b>IPv4 & IPv6</b> Support",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Gurantee",
    bg: "",
  },
  {
    feature: "<b>DDoS</b> Protection",
    bg: "",
  },
  {
    feature: "<b>High Speed</b> Connectivity",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "bg-[#BBFFAA]",
  },
];
