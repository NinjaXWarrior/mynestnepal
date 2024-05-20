"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
import { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import { useState } from "react";
import { poppinsfont } from "@/components/font/poppins";
import onWheelSlider from "@/lib/plansScroll";
import whmcsData from "@/data/whmcs.json";
import { useMemo } from "react";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = useState("triennially");

  const [selectedPlan, setSelectedPlan] = useState("np-1");

  const [updatedPrices, setUpdatedPrices] = useState({
    "np-1": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-2": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-3": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-4": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-5": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-6": {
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
    autoplaySpeed: 3000,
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
        if (item.slug === "np-1") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-1": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-2") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-2": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-3") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-3": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-4") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-4": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-5") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-5": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-6") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-6": {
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
      <section class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
              id="plans"
            >
              Customize Your{" "}
              <span className="text-primaryBlue">VPS Hosting</span> Plan
            </h2>
            <div
              className={`text-[#707070] font-[500] text-[18px] ${poppinsfont}`}
            >
              Whether you’re just starting your business or ready to level up,
              there is a plan for you.
            </div>
          </div>

          <div className="flex items-center justify-center gap-8 w-full mt-12 pb-10 md:pb-0 relative">
            <div
              className={
                "flex bg-[#F4F4F4] rounded-[4px] px-1 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  selectedPlan === "np-1"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setSelectedPlan("np-1")}
              >
                VPS-1
              </div>
              <div
                className={
                  selectedPlan === "np-2"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setSelectedPlan("np-2")}
              >
                VPS-2
              </div>
            </div>
            <div
              className={
                "flex bg-[#F4F4F4] rounded-[4px] px-1 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  selectedPlan === "np-3"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setSelectedPlan("np-3")}
              >
                VPS-3
              </div>
              <div
                className={
                  selectedPlan === "np-4"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setSelectedPlan("np-4")}
              >
                VPS-4
              </div>
            </div>
            <div
              className={
                "flex bg-[#F4F4F4] rounded-[4px] px-1 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  selectedPlan === "np-5"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setSelectedPlan("np-5")}
              >
                VPS-5
              </div>
              <div
                className={
                  selectedPlan === "np-6"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setSelectedPlan("np-6")}
              >
                VPS-6
              </div>
            </div>
            <div
              className={
                "flex bg-[#F4F4F4] rounded-[4px] px-1 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  selectedPlan === "custom"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setSelectedPlan("custom")}
              >
                Custom
              </div>
            </div>
            {/* <div
              className={
                "flex bg-[#F4F4F4] rounded-[4px] px-2 md:px-3 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  billingCycle === "monthly"
                    ? "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
              </div>
              <div
                className={
                  billingCycle === "triennially"
                    ? "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("triennially")}
              >
                Tri-annually
              </div>
            </div> */}
          </div>

          {/* <div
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
                <EachPlan
                  bgColor="bg-white"
                  productTitle="NP-1"
                  productMoto="Agile VPS, dedicated resources, ample storage, unlimited data access."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["np-1"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["np-1"].annually
                      : updatedPrices["np-1"].triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-1"
                >
                  <>
                    <ul class="space-y-3 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">1 </span>&nbsp;vCore(s)
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">2 GB</span>&nbsp;RAM
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">25 GB</span>&nbsp;SSD
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">1 IPV4</span>&nbsp;Address
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unmetered</span>&nbsp;
                          Bandwidth
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Root Access</span>&nbsp;
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
                <EachPlanBest
                  bgColor="bg-primaryBlue"
                  productTitle="NP-2"
                  productMoto="Robust VPS, expanded power, enhanced memory, adaptable storage."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["np-2"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["np-2"].annually
                      : updatedPrices["np-2"].triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-2"
                >
                  <>
                    <ul class="space-y-3 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">2 </span>&nbsp;vCore(s)
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">4 GB</span>&nbsp;RAM
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">50 GB</span>&nbsp;SSD
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">1 IPV4</span>&nbsp;Address
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unmetered</span>&nbsp;
                          Bandwidth
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Root Access</span>&nbsp;
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlanBest>
                <EachPlan
                  bgColor="bg-white"
                  productTitle="NP-3"
                  productMoto="Dynamic VPS, heightened efficiency, increased cores, substantial memory."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["np-3"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["np-3"].annually
                      : updatedPrices["np-3"].triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-3"
                >
                  <>
                    <ul class="space-y-3 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">3 </span>&nbsp;vCore(s)
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">6 GB</span>&nbsp;RAM
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">80 GB</span>&nbsp;SSD
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">1 IPV4</span>&nbsp;Address
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unmetered</span>&nbsp;
                          Bandwidth
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Root Access</span>&nbsp;
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
                <EachPlan
                  bgColor="bg-white"
                  productTitle="NP-4"
                  productMoto="Reliable VPS, substantial power, ample memory, significant storage."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["np-4"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["np-4"].annually
                      : updatedPrices["np-4"].triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-4"
                >
                  <>
                    <ul class="space-y-3 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">4 </span>&nbsp;vCore(s)
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">8 GB</span>&nbsp;RAM
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">100 GB</span>&nbsp;SSD
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">1 IPV4</span>&nbsp;Address
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unmetered</span>&nbsp;
                          Bandwidth
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Root Access</span>&nbsp;
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
                <EachPlan
                  bgColor="bg-white"
                  productTitle="NP-5"
                  productMoto="Productive VPS, high-performing cores, generous memory, flexible storage."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["np-5"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["np-5"].annually
                      : updatedPrices["np-5"].triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-5"
                >
                  <>
                    <ul class="space-y-3 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">6 </span>&nbsp;vCore(s)
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">12 GB</span>&nbsp;RAM
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">150 GB</span>&nbsp;SSD
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">1 IPV4</span>&nbsp;Address
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unmetered</span>&nbsp;
                          Bandwidth
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Root Access</span>&nbsp;
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
                <EachPlan
                  bgColor="bg-white"
                  productTitle="NP-6"
                  productMoto="Superior VPS, extensive cores, abundant memory, substantial storage."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["np-6"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["np-6"].annually
                      : updatedPrices["np-6"].triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-6"
                >
                  <>
                    <ul class="space-y-3 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">8 </span>&nbsp;vCore(s)
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">16 GB</span>&nbsp;RAM
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">300 GB</span>&nbsp;SSD
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">1 IPV4</span>&nbsp;Address
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unmetered</span>&nbsp;
                          Bandwidth
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Root Access</span>&nbsp;
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
              </Slider>
            </SliderWrap>
          </div> */}
          <div class="grid md:grid-cols-3 mt-16"></div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;
