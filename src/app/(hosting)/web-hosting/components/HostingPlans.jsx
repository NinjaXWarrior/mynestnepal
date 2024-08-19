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
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    adaptiveHeight: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 768, // tablet breakpoint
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
        <div class="container mx-auto">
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
                "flex bg-[#F4F4F4] rounded-[2px] px-2 md:px-3 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  billingCycle === "monthly"
                    ? "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[2px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[2px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[2px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[2px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
              </div>
              <div
                className={
                  billingCycle === "triennially"
                    ? "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[2px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[2px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("triennially")}
              >
                Tri-annually
              </div>
              <div>
                <Image
                  src="/images/other/bestdeal.png"
                  alt="70% off"
                  width={100}
                  height={20}
                  className="absolute md:-top-[26px] md:right-[20px] -top-[27px] right-[5px] h-[26px]"
                />
                <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[32px] font-[500] z-[1]">
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}
                </div>
                <div className="absolute text-[#0000007d] md:-top-[22px] md:right-[45px] -top-[22px] right-[32px] font-[500] z-0">
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}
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
                  <EachPlan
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
                    <>
                      <ul class="space-y-1 mt-4">
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Standard</span>
                            &nbsp;Performance
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Direct Admin</span>
                            &nbsp;Panel
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unlimited </span>
                            &nbsp;Website (max 1)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">
                            <span className="font-semibold">Unlimited</span>{" "}
                            Emails (10 Emails)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unlimited</span>
                            &nbsp;SSD Storage
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">5 </span>&nbsp;MySQL
                            Databases
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unmetered</span>
                            &nbsp;Bandwidth
                          </p>
                          <button
                            data-modal-target="bandwidthModal"
                            data-modal-toggle="bandwidthModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">Weekly&nbsp;Backup</p>
                          <button
                            data-modal-target="weeklyModal"
                            data-modal-toggle="weeklyModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3 mb-6">
                          <i class="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">
                            <span>Terminal Access</span>
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">Python/Nodejs Compatibility</p>
                          <button
                            data-modal-target="weeklyModal"
                            data-modal-toggle="weeklyModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Free 1-click</span>
                            &nbsp;WordPress Install
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="bg-[#FFEEA9] font-medium">
                              Free SSL Certificate:
                            </span>
                            &nbsp;(Rs.4,499.00 /yr value)
                          </p>
                          <button
                            data-modal-target="sslModal"
                            data-modal-toggle="sslModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3 mb-6">
                          <i class="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">
                            <span>Free Domain</span>
                          </p>
                        </li>
                        <li class="flex items-center gap-3 mb-6">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold bg-[#FFEEA9]">
                              LVE RAM: 2 GB
                            </span>
                          </p>
                        </li>
                      </ul>
                    </>
                  </EachPlan>
                ) : null}

                {plans == "web_plus" || plans == null ? (
                  <EachPlan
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
                    <>
                      <ul class="space-y-1 mt-4">
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Standard</span>
                            &nbsp;Performance
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">cPanel</span>
                            &nbsp;Control Panel
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unlimited </span>
                            &nbsp;Website (max 5)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unlimited </span>
                            &nbsp;Emails (25 Emails)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unlimited</span>
                            &nbsp;SSD Storage
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">10 </span>&nbsp;MySQL
                            Databases
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unmetered</span>
                            &nbsp;Bandwidth
                          </p>
                          <button
                            data-modal-target="bandwidthModal"
                            data-modal-toggle="bandwidthModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">Daily&nbsp;Backup</p>
                          <button
                            data-modal-target="DailyModal"
                            data-modal-toggle="DailyModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3 mb-6">
                          <i className="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">
                            <span>Terminal Access</span>
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">Python/Nodejs Compatibility</p>
                          <button
                            data-modal-target="weeklyModal"
                            data-modal-toggle="weeklyModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Free 1-click</span>
                            &nbsp;WordPress Install
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="bg-[#FFEEA9] font-medium">
                              Free SSL Certificate:
                            </span>
                            &nbsp;(Rs.4,499.00 /yr value)
                          </p>
                          <button
                            data-modal-target="sslModal"
                            data-modal-toggle="sslModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3 mb-6">
                          <i class="bi bi-x text-red-600 text-xl"></i>
                          <p class="text-sm">
                            <span>Free Domain</span>
                          </p>
                        </li>
                        <li class="flex items-center gap-3 mb-6">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold bg-[#FFEEA9]">
                              LVE RAM: 2 GB
                            </span>
                          </p>
                        </li>
                      </ul>
                    </>
                  </EachPlan>
                ) : null}
                {plans == "web_pro" || plans == null ? (
                  <EachPlanBest
                    offer={refFrom === activeOffer ? "active" : "inactive"}
                    bgColor={
                      refFrom === activeOffer
                        ? "bg-gradient-to-r from-[#033898] to-[#CD1127]"
                        : "bg-primaryBlue"
                    }
                    productTitle="Web Pro"
                    productMoto="Advanced tools for ambitious entrepreneurs for their success."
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
                    <ul class="space-y-1 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Boosted</span>
                          &nbsp;Performance
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold">cPanel</span>&nbsp;Control
                          Panel
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited </span>
                          &nbsp;Website
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited </span>
                          &nbsp;Emails
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>&nbsp;SSD
                          Storage
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold">25 </span>&nbsp;MySQL
                          Databases
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unmetered</span>
                          &nbsp;Bandwidth
                        </p>
                        <button
                          data-modal-target="bandwidthModal"
                          data-modal-toggle="bandwidthModal"
                          class="fa-solid fa-circle-question"
                          type="button"
                        ></button>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">Daily&nbsp;Backup</p>
                        <button
                          data-modal-target="DailyModal"
                          data-modal-toggle="DailyModal"
                          class="fa-solid fa-circle-question"
                          type="button"
                        ></button>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">Terminal Access</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">Python/Nodejs Compatibility</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free 1-click</span>
                          &nbsp;WordPress Install
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="bg-[#FFEEA9] text-black font-medium">
                            Free SSL Certificate:
                          </span>
                          &nbsp;(Rs.4,499.00 /yr value)
                        </p>
                        <button
                          data-modal-target="sslModal"
                          data-modal-toggle="sslModal"
                          class="fa-solid fa-circle-question"
                          type="button"
                        ></button>
                      </li>

                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold bg-[#FFEEA9] text-black">
                            Free Domain
                          </span>
                          <button
                            data-modal-target="freeDomain"
                            data-modal-toggle="freeDomain"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </p>
                      </li>
                      <li class="flex items-center gap-3 mb-6">
                        <i class="bi bi-check2 text-white text-lg"></i>
                        <p class="text-sm">
                          <span class="font-semibold bg-[#FFEEA9] text-black">
                            LVE RAM: 4 GB
                          </span>
                        </p>
                      </li>
                    </ul>
                  </EachPlanBest>
                ) : null}
                {plans == "web_ultimate" || plans == null ? (
                  <EachPlan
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
                    <>
                      <ul class="space-y-1 mt-4">
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Boosted</span>
                            &nbsp;Performance
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">cPanel</span>
                            &nbsp;Control Panel
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unlimited</span>
                            &nbsp;Website
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unlimited </span>
                            &nbsp;Emails
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unlimited</span>
                            &nbsp;SSD Storage
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unlimited</span>
                            &nbsp;MySQL Databases
                          </p>
                        </li>

                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Unmetered</span>
                            &nbsp;Bandwidth
                          </p>
                          <button
                            data-modal-target="bandwidthModal"
                            data-modal-toggle="bandwidthModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">Daily&nbsp;Backup</p>
                          <button
                            data-modal-target="DailyModal"
                            data-modal-toggle="DailyModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">Terminal Access</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">Python/Nodejs Compatibility</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold">Free 1-click</span>
                            &nbsp;WordPress Install
                          </p>
                        </li>

                        <li class="flex items-center gap-3">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="bg-[#FFEEA9] font-medium">
                              Free SSL Certificate:
                            </span>
                            &nbsp;(Rs.4,499.00 /yr value)
                          </p>
                          <button
                            data-modal-target="sslModal"
                            data-modal-toggle="sslModal"
                            class="fa-solid fa-circle-question"
                            type="button"
                          ></button>
                        </li>

                        <li class="flex items-center gap-3 mb-6">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold bg-[#FFEEA9]">
                              Free Domain
                            </span>
                            <button
                              data-modal-target="freeDomain"
                              data-modal-toggle="freeDomain"
                              class="fa-solid fa-circle-question"
                              type="button"
                            ></button>
                          </p>
                        </li>
                        <li class="flex items-center gap-3 mb-6">
                          <i class="bi bi-check2 text-green-600 text-xl"></i>
                          <p class="text-sm">
                            <span class="font-semibold bg-[#FFEEA9]">
                              LVE RAM: 4 GB
                            </span>
                          </p>
                        </li>
                      </ul>
                    </>
                  </EachPlan>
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
