"use client";

import Image from "next/image";
import Slider from "react-slick";
import styled from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useRef, useState, useMemo } from "react";

import whmcsData from "../../../../../data/whmcs.json";
import onWheelSlider from "@/lib/plansScroll";
import { poppinsfont } from "@/components/font/poppins";
import EachPlan from "@/components/reusables/universal/eachPlan";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";
import { X } from "lucide-react";
import { useEffect } from "react";

function Plans() {
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    if (window?.innerWidth <= 768) {
      setIsPhone(true);
    }
  }, []);
  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "business-starter": {
      monthly: 0,
      annually: 0,
    },
    "business-standard": {
      monthly: 0,
      annually: 0,
    },
    "business-plus": {
      monthly: 0,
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
        if (item.slug === "gsuite-business-starter") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-starter": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "gsuite-business-standard") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-standard": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "gsuite-business-plus") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-plus": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <section
      class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden"
      id="plans"
    >
      <div class="container mx-auto">
        <div class="mx-auto flex flex-col gap-4 items-center">
          <h2
            class={
              "text-center font-[700] sm:font-bold md:font-[500] sm:leading-[44px] text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
              poppinsfont
            }
            id="plans"
          >
            Get{" "}
            {!isPhone ? (
              <Image
                src="/images/optimized/g-suite/gwss.png"
                width={325}
                height={325}
                alt="logo"
                className="py-2 inline-block"
              />
            ) : (
              <span className="gsuite-text-gradient">Google Workspace</span>
            )}{" "}
            with Nest Nepal
          </h2>
          <h3
            class={
              "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-[700px] sm:mt-2" +
              poppinsfont
            }
          >
            Tailored Plans to Elevate and Empower Every Aspect of Your Online
            Presence.
          </h3>
        </div>

        {/* <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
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
        </div> */}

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
                productTitle="Business Starter"
                productMoto="Look professional with a personalised email"
                renewOption={"different"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["business-starter"].monthly
                    : billingCycle === "annually"
                    ? 5988
                    : 0
                }
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-starter&billingcycle=annually&promocode=GOOGLENEW"
                duration="user/mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
                }
              >
                <div className={cn(dmsansfont)}>
                  <div class="mt-8 space-y-5">
                    <div>
                      <h3 class="font-semibold">Storage</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i1.png"
                            width={25}
                            height={25}
                            alt="Google drive"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">30GB Pooled&nbsp;</span>
                            Storage per user
                          </p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Communicate</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i2.png"
                            width={25}
                            height={25}
                            alt="gmail"
                          />
                          <p class="text-sm">Secured & Personalized Gmail</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i3.png"
                            width={25}
                            height={25}
                            alt="google calendar"
                          />
                          <p class="text-sm">Always in Track with Schedule</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i4.png"
                            width={25}
                            height={25}
                            alt="google meet"
                          />
                          <p class="text-sm">
                            HD Video Calls{" "}
                            <span class="font-semibold">(100 Users)</span>
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i5.png"
                            width={25}
                            height={25}
                            alt="google chat"
                          />
                          <p class="text-sm">Gossip Secretly in your Group</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Collaborate</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i6.png"
                            width={25}
                            height={25}
                            alt="google docs"
                          />
                          <p class="text-sm">Documents with Google Docs</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i7.png"
                            width={25}
                            height={25}
                            alt="google sheets"
                          />
                          <p class="text-sm">
                            Data Insights with Google Sheets
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i8.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">Present with Google Slides</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i9.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">Surveys, To-dos and Many More</p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 class="font-semibold">Control</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i10.png"
                            width={25}
                            height={25}
                            alt="google admin console"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Basic </span>
                            Security & Admin Control
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i11.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Standard </span>
                            Endpoint Management
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i12.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <s class="text-sm">Smart Search with Workspace</s>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i13.png"
                            width={25}
                            height={25}
                            alt="vault"
                          />
                          <s class="text-sm">Vault for eDiscovery</s>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i1.png"
                            width={25}
                            height={25}
                            alt="google drive"
                          />
                          <s class="text-sm">
                            Backup options for Drive and Gmail
                          </s>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
              <EachPlans
                productTitle="Business Standard"
                productMoto="Get all the tools your team needs to collaborate"
                renewOption={"different"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["business-standard"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["business-standard"].annually
                    : 0
                }
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-standard&billingcycle=annually&promocode=GOOGLENEW"
                duration="user/mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
                }
              >
                <div className={cn(dmsansfont)}>
                  <div class="mt-8 space-y-5">
                    <div>
                      <h3 class="font-semibold">Storage</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i1.png"
                            width={25}
                            height={25}
                            alt="Google drive"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">2TB Pooled&nbsp;</span>
                            Storage per user
                          </p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Communicate</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i2.png"
                            width={25}
                            height={25}
                            alt="gmail"
                          />
                          <p class="text-sm">Secured & Personalized Gmail</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i3.png"
                            width={25}
                            height={25}
                            alt="google calendar"
                          />
                          <p class="text-sm">Always in Track with Schedule</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i4.png"
                            width={25}
                            height={25}
                            alt="google meet"
                          />
                          <p class="text-sm">
                            HD Video Calls with record{" "}
                            <span class="font-semibold">(150 Users)</span>
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i5.png"
                            width={25}
                            height={25}
                            alt="google chat"
                          />
                          <p class="text-sm">Gossip Secretly in your Group</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Collaborate</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i6.png"
                            width={25}
                            height={25}
                            alt="google docs"
                          />
                          <p class="text-sm">Documents with Google Docs</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i7.png"
                            width={25}
                            height={25}
                            alt="google sheets"
                          />
                          <p class="text-sm">
                            Data Insights with Google Sheets
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i8.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">Present with Google Slides</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i9.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">Surveys, To-dos and Many More</p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 class="font-semibold">Control</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i10.png"
                            width={25}
                            height={25}
                            alt="google admin console"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Standard </span>
                            Security & Admin Control
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i11.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Standard </span>
                            Endpoint Management
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i12.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">Smart Search with Workspace</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i13.png"
                            width={25}
                            height={25}
                            alt="vault"
                          />
                          <s class="text-sm">Vault for eDiscovery</s>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i1.png"
                            width={25}
                            height={25}
                            alt="google drive"
                          />
                          <s class="text-sm">
                            Backup options for Drive and Gmail
                          </s>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
              <EachPlans
                productTitle="Business Plus"
                productMoto="Get the right set of tools for your growing online business"
                renewOption={"different"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["business-plus"].monthly
                    : billingCycle === "annually"
                    ? updatedPrices["business-plus"].annually
                    : 0
                }
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-plus&billingcycle=annually&promocode=GOOGLENEW"
                duration="user/mo"
                buttonName={"Buy Now"}
                featured={true}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
                }
              >
                <div className={cn(dmsansfont)}>
                  <div class="mt-8 space-y-5">
                    <div>
                      <h3 class="font-semibold">Storage</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i1.png"
                            width={25}
                            height={25}
                            alt="Google drive"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">5TB Pooled&nbsp;</span>
                            Storage per user
                          </p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Communicate</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i2.png"
                            width={25}
                            height={25}
                            alt="gmail"
                          />
                          <p class="text-sm">Secured & Personalized Gmail</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i3.png"
                            width={25}
                            height={25}
                            alt="google calendar"
                          />
                          <p class="text-sm">Always in Track with Schedule</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i4.png"
                            width={25}
                            height={25}
                            alt="google meet"
                          />
                          <p class="text-sm">
                            HD Video Calls with recording and attendance
                            tracking{" "}
                            <span class="font-semibold">(250 Users)</span>
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i5.png"
                            width={25}
                            height={25}
                            alt="google chat"
                          />
                          <p class="text-sm">Gossip Secretly in your Group</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Collaborate</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i6.png"
                            width={25}
                            height={25}
                            alt="google docs"
                          />
                          <p class="text-sm">Documents with Google Docs</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i7.png"
                            width={25}
                            height={25}
                            alt="google sheets"
                          />
                          <p class="text-sm">
                            Data Insights with Google Sheets
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i8.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">Present with Google Slides</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i9.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">Surveys, To-dos and Many More</p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 class="font-semibold">Control</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i10.png"
                            width={25}
                            height={25}
                            alt="google admin console"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Enhanced </span>
                            Security & Admin Control
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i11.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Advanced </span>
                            Endpoint Management
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i12.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">Smart Search with Workspace</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i13.png"
                            width={25}
                            height={25}
                            alt="vault"
                          />
                          <p class="text-sm">Vault for eDiscovery</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i1.png"
                            width={25}
                            height={25}
                            alt="google drive"
                          />
                          <s class="text-sm">
                            Backup options for Drive and Gmail
                          </s>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
              <EachPlans
                productTitle="Enterprise"
                productMoto="Use intelligent, cloud-based apps to collaborate"
                renewOption={"different"}
                price="X,XXX"
                buyLink="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2"
                duration="user/mo"
                buttonName="Get A Quotation"
                renews="Our team will contact you with a custom quote as per your requirements."
                savings="contact us for a custom quote"
              >
                <div className={cn(dmsansfont)}>
                  <div class="mt-8 space-y-5">
                    <div>
                      <h3 class="font-semibold">Storage</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i1.png"
                            width={25}
                            height={25}
                            alt="Google drive"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">5TB Pooled&nbsp;</span>
                            Storage per user
                          </p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Communicate</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i2.png"
                            width={25}
                            height={25}
                            alt="gmail"
                          />
                          <p class="text-sm">Secured & Personalized Gmail</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i3.png"
                            width={25}
                            height={25}
                            alt="google calendar"
                          />
                          <p class="text-sm">Always in Track with Schedule</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i4.png"
                            width={25}
                            height={25}
                            alt="google meet"
                          />
                          <p class="text-sm">
                            HD Video Calls with recording, attendance tracking
                            and in-domain live streaming{" "}
                            <span class="font-semibold">(250/500 Users)</span>
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i5.png"
                            width={25}
                            height={25}
                            alt="google chat"
                          />
                          <p class="text-sm">Gossip Secretly in your Group</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Collaborate</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i6.png"
                            width={25}
                            height={25}
                            alt="google docs"
                          />
                          <p class="text-sm">Documents with Google Docs</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i7.png"
                            width={25}
                            height={25}
                            alt="google sheets"
                          />
                          <p class="text-sm">
                            Data Insights with Google Sheets
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i8.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">Present with Google Slides</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i9.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">Surveys, To-dos and Many More</p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 class="font-semibold">Control</h3>
                      <ul class="space-y-3 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i10.png"
                            width={25}
                            height={25}
                            alt="google admin console"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Advanced </span>
                            Security & Admin Control
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i11.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Enterprise </span>
                            Endpoint Management
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i12.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">Smart Search with Workspace</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i13.png"
                            width={25}
                            height={25}
                            alt="vault"
                          />
                          <p class="text-sm">Vault for eDiscovery</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/optimized/g-suite/i1.png"
                            width={25}
                            height={25}
                            alt="google drive"
                          />
                          <p class="text-sm">
                            Backup options for Drive and Gmail
                          </p>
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
