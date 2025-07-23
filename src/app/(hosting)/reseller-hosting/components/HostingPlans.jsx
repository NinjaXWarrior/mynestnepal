"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
// import EachPlan from "@/components/reusables/universal/eachPlan";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { poppinsfont } from "@/components/font/poppins";
import "./style.css";
import { useState } from "react";
import onWheelSlider from "@/lib/plansScroll";
import { useMemo } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import { useSearchParams } from "next/navigation";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { Check } from "lucide-react";
import { dmsansfont } from "@/components/font/dmsans";
import { cn } from "@/lib/utils";
import { schoolbellFont } from "@/components/font/schoolbell";
import Image from "next/image";
// import EachPlanBest from "@/components/reusables/universal/eachPlanBest";

function HostingPlans() {
  const searchParams = useSearchParams();
  const refFrom = searchParams.get("offer");

  // const refFrom = "none";

  const activeOffer = "nestraksha";

  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "rh-10": {
      monthly: 0,
      semiannually: 0,
      annually: 0,
    },
    "rh-15": {
      monthly: 0,
      semiannually: 0,
      annually: 0,
    },
    "rh-30": {
      monthly: 0,
      semiannually: 0,
      annually: 0,
    },
    "rh-50": {
      monthly: 0,
      semiannually: 0,
      annually: 0,
    },
    "rh-100": {
      monthly: 0,
      semiannually: 0,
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
        if (item.slug === "rh-10") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-10": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "rh-15") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-15": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "rh-30") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-30": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "rh-50") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-50": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "rh-100") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-100": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
              annually: item.pricing.NPR.annually,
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
        class="px-4 mt-16 flex justify-between items-start -wfull"
        id="plans"
      >
        <div class="container mx-auto w-full">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-[700] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Resell our product with your own{" "}
              <span className="text-gradient">Brand.</span>
            </h2>
            <h3
              class={
                "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-[800px] sm:mt-2 " +
                poppinsfont
              }
            >
              Whether you’re just starting your business or ready to level up,
              there is a plan for you.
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
                  billingCycle === "semiannually"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("semiannually")}
              >
                Semi-Annually
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  A balanced choice for steady progress.
                </span>
              </div>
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
                  Great for long-term value and growth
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
                  productTitle="Rh-10"
                  productMoto="Start your reseller journey with starter pack."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-10"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-10"].semiannually
                      : updatedPrices["rh-10"].annually
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-10&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                >
                  <>
                    {rh10?.map((item, index) => (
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
                  productTitle="Rh-15"
                  productMoto="Power up your reselling journey effortlessly."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-15"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-15"].semiannually
                      : updatedPrices["rh-15"].annually
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-15&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                >
                  <>
                    {rh15?.map((item, index) => (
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
                  productTitle="Rh-30"
                  productMoto="Unlock the next level of reseller success."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-30"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-30"].semiannually
                      : updatedPrices["rh-30"].annually
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-30&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                >
                  <>
                    {rh30?.map((item, index) => (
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
                  productTitle="Rh-50"
                  productMoto="Dominate reseller market with unparalled performance."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-50"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-50"].semiannually
                      : updatedPrices["rh-50"].annually
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-50&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                >
                  <>
                    {rh50?.map((item, index) => (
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
                  productTitle="Rh-100"
                  productMoto="Unlimited possibilities for unstoppable reseller growth."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-100"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-100"].semiannually
                      : updatedPrices["rh-100"].annually
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-100&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                >
                  <>
                    {rh100?.map((item, index) => (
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

const rh10 = [
  {
    feature: "<b>10</b> cPanel Accounts",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> GB SSD Space",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Automatic</b> Malware Scans",
    bg: "",
  },
  {
    feature: "<b>LiteSpeed</b> Web Server",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Private</b> Nameservers",
    bg: "",
  },
  {
    feature: "<b>Immunify360</b> Protection",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Email Accounts",
    bg: "",
  },
  {
    feature: "<b>250000</b> Inode Limit",
    bg: "",
  },
  {
    feature: "<b>Daily</b> Off-Site Backup",
    bg: "",
  },
  {
    feature: "<b>Free</b> WHM and cPanel",
    bg: "",
  },
  {
    feature: "<b>Free</b> Unlimited Migrations",
    bg: "",
  },
  {
    feature: "<b>100%</b> Whitelabeled Hosting",
    bg: "",
  },
  {
    feature: "<b>CloudLinux OS</b>",
    bg: "",
  },
  {
    feature: "<b>CageFS Hack Protection</b>",
    bg: "",
  },
  {
    feature: "<b>Hassle-Free Upgrade</b>",
    bg: "",
  },
];

const rh15 = [
  {
    feature: "<b>15</b> cPanel Accounts",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> GB SSD Space",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Automatic</b> Malware Scans",
    bg: "",
  },
  {
    feature: "<b>LiteSpeed</b> Web Server",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Private</b> Nameservers",
    bg: "",
  },
  {
    feature: "<b>Immunify360</b> Protection",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Email Accounts",
    bg: "",
  },
  {
    feature: "<b>250000</b> Inode Limit",
    bg: "",
  },
  {
    feature: "<b>Daily</b> Off-Site Backup",
    bg: "",
  },
  {
    feature: "<b>Free</b> WHM and cPanel",
    bg: "",
  },
  {
    feature: "<b>Free</b> Unlimited Migrations",
    bg: "",
  },
  {
    feature: "<b>100%</b> Whitelabeled Hosting",
    bg: "",
  },
  {
    feature: "<b>CloudLinux OS</b>",
    bg: "",
  },
  {
    feature: "<b>CageFS Hack Protection</b>",
    bg: "",
  },
  {
    feature: "<b>Hassle-Free Upgrade</b>",
    bg: "",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "",
  },
];

const rh30 = [
  {
    feature: "<b>30</b> cPanel Accounts",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> GB SSD Space",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Automatic</b> Malware Scans",
    bg: "",
  },
  {
    feature: "<b>LiteSpeed</b> Web Server",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Private</b> Nameservers",
    bg: "",
  },
  {
    feature: "<b>Immunify360</b> Protection",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Email Accounts",
    bg: "",
  },
  {
    feature: "<b>250000</b> Inode Limit",
    bg: "",
  },
  {
    feature: "<b>Daily</b> Off-Site Backup",
    bg: "",
  },
  {
    feature: "<b>Free</b> WHM and cPanel",
    bg: "",
  },
  {
    feature: "<b>Free</b> Unlimited Migrations",
    bg: "",
  },
  {
    feature: "<b>100%</b> Whitelabeled Hosting",
    bg: "",
  },
  {
    feature: "<b>CloudLinux OS</b>",
    bg: "",
  },
  {
    feature: "<b>CageFS Hack Protection</b>",
    bg: "",
  },
  {
    feature: "<b>Hassle-Free Upgrade</b>",
    bg: "",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "",
  },
];

const rh50 = [
  {
    feature: "<b>50</b> cPanel Accounts",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> GB SSD Space",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Automatic</b> Malware Scans",
    bg: "",
  },
  {
    feature: "<b>LiteSpeed</b> Web Server",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Private</b> Nameservers",
    bg: "",
  },
  {
    feature: "<b>Immunify360</b> Protection",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Email Accounts",
    bg: "",
  },
  {
    feature: "<b>250000</b> Inode Limit",
    bg: "",
  },
  {
    feature: "<b>Daily</b> Off-Site Backup",
    bg: "",
  },
  {
    feature: "<b>Free</b> WHM and cPanel",
    bg: "",
  },
  {
    feature: "<b>Free</b> Unlimited Migrations",
    bg: "",
  },
  {
    feature: "<b>100%</b> Whitelabeled Hosting",
    bg: "",
  },
  {
    feature: "<b>CloudLinux OS</b>",
    bg: "",
  },
  {
    feature: "<b>CageFS Hack Protection</b>",
    bg: "",
  },
  {
    feature: "<b>Hassle-Free Upgrade</b>",
    bg: "",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "",
  },
];

const rh100 = [
  {
    feature: "<b>100</b> cPanel Accounts",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> GB SSD Space",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Automatic</b> Malware Scans",
    bg: "",
  },
  {
    feature: "<b>LiteSpeed</b> Web Server",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Private</b> Nameservers",
    bg: "",
  },
  {
    feature: "<b>Immunify360</b> Protection",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Email Accounts",
    bg: "",
  },
  {
    feature: "<b>250000</b> Inode Limit",
    bg: "",
  },
  {
    feature: "<b>Daily</b> Off-Site Backup",
    bg: "",
  },
  {
    feature: "<b>Free</b> WHM and cPanel",
    bg: "",
  },
  {
    feature: "<b>Free</b> Unlimited Migrations",
    bg: "",
  },
  {
    feature: "<b>100%</b> Whitelabeled Hosting",
    bg: "",
  },
  {
    feature: "<b>CloudLinux OS</b>",
    bg: "",
  },
  {
    feature: "<b>CageFS Hack Protection</b>",
    bg: "",
  },
  {
    feature: "<b>Hassle-Free Upgrade</b>",
    bg: "",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "",
  },
];
