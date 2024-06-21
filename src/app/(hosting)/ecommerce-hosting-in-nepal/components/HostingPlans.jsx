"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { poppinsfont } from "@/components/font/poppins";
import { useState } from "react";
import Image from "next/image";
import onWheelSlider from "@/lib/plansScroll";
import { useMemo } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import { useSearchParams } from "next/navigation";

function HostingPlans() {
  const searchParams = useSearchParams();
  // const refFrom = searchParams.get("offer");

  const refFrom = "none";

  const activeOffer = "nestnew81";

  const [billingCycle, setBillingCycle] = useState("triennially");

  const [updatedPrices, setUpdatedPrices] = useState({
    basic: {
      annually: 0,
      biennially: 0,
      triennially: 0,
    },
    starter: {
      annually: 0,
      biennially: 0,
      triennially: 0,
    },
    extreme: {
      annually: 0,
      biennially: 0,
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
        if (item.slug === "basic") {
          setUpdatedPrices((prev) => ({
            ...prev,
            starter: {
              annually: item.pricing.NPR.annually,
              biennially: item.pricing.NPR.biennially,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "starter") {
          setUpdatedPrices((prev) => ({
            ...prev,
            extreme: {
              annually: item.pricing.NPR.annually,
              biennially: item.pricing.NPR.biennially,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "extreme") {
          setUpdatedPrices((prev) => ({
            ...prev,
            powerful: {
              annually: item.pricing.NPR.annually,
              biennially: item.pricing.NPR.biennially,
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
      <section class="px-6  mt-16 flex justify-between items-start" id="plans">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-bold text-4xl md:text-5xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Choose Your{" "}
              <span className="text-primaryBlue">E-commerce Hosting</span> Plan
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
                  billingCycle === "annually"
                    ? "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[2px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[2px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
              </div>
              <div
                className={
                  billingCycle === "biennially"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[2px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[2px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("biennially")}
              >
                Bi-annually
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
              {/* <div>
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
              </div> */}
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
                {/* <!-- web essential plan starts here --> */}
                <EachPlan
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Basic"
                  productMoto="For Multiple Websites & better SEO Optimizations"
                  price={
                    billingCycle === "annually"
                      ? updatedPrices.basic.annually
                      : billingCycle === "biennially"
                      ? updatedPrices.basic.biennially
                      : updatedPrices.basic.triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/store/dedicated-hosting/basic&billingcycle=${
                    billingCycle === "annually"
                      ? "annually"
                      : billingCycle === "biennially"
                      ? "biennially"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                >
                  <>
                    <ul class="space-y-3 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free .com</span>
                          &nbsp;Domain
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">2GB Dedicated LVE RAM</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          Unmetered Bandwidth, nvme SSD, & Databases
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">1 Sites</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">2 Cloud Backups Per Day</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">Softaculous Installer</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">Free Website Migration</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">WordPress Cache Optimization</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="bg-[#FFEEA9] font-medium">
                            Dedicated vCPU : 2 Cores
                          </span>
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
                <EachPlan
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Starter"
                  productMoto="For Multiple Websites & better SEO Optimizations"
                  price={
                    billingCycle === "annually"
                      ? updatedPrices.starter.annually
                      : billingCycle === "biennially"
                      ? updatedPrices.starter.biennially
                      : updatedPrices.starter.triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/store/dedicated-hosting/starter&billingcycle=${
                    billingCycle === "annually"
                      ? "annually"
                      : billingCycle === "biennially"
                      ? "biennially"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                >
                  <>
                    <ul class="space-y-3 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free .com</span>
                          &nbsp;Domain
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">2GB Dedicated LVE RAM</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          Unmetered Bandwidth, nvme SSD, & Databases
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">1 Sites</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">2 Cloud Backups Per Day</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">Softaculous Installer</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">Free Website Migration</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">WordPress Cache Optimization</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="bg-[#FFEEA9] font-medium">
                            Dedicated vCPU : 2 Cores
                          </span>
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
                {/* <!-- web plus plan starts here --> */}
                <EachPlanBest
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor={
                    refFrom === activeOffer
                      ? "bg-gradient-to-r from-[#033898] to-[#CD1127]"
                      : "bg-primaryBlue"
                  }
                  productTitle="Extreme"
                  productMoto="Designed for NGO's, INGO's or Governmental Sites"
                  price={
                    billingCycle === "annually"
                      ? updatedPrices.extreme.annually
                      : billingCycle === "biennially"
                      ? updatedPrices.extreme.biennially
                      : updatedPrices.extreme.triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/store/dedicated-hosting/extreme&billingcycle=${
                    billingCycle === "annually"
                      ? "annually"
                      : billingCycle === "biennially"
                      ? "biennially"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                >
                  <>
                    <ul class="space-y-3 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="font-semibold">
                            Free .COM, .NET/.ORG{" "}
                          </span>
                          &nbsp;Domain
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">4GB Dedicated LVE RAM</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          Unmetered Bandwidth, nvme SSD & Databases
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">5 Sites</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">4 Cloud Backups Per Day</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">Softaculous Installer</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">Free Website Migration</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">WordPress Cache Optimization</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2"></i>
                        <p class="text-sm">
                          <span class="bg-[#FFEEA9] font-medium text-black">
                            Dedicated vCPU : 2 Cores
                          </span>
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlanBest>
                {/* <!-- web pro plan starts here --> */}
                {/* <EachPlan
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Powerful"
                  productMoto="High performance SSDs for 3X the speed"
                  price={
                    billingCycle === "annually"
                      ? updatedPrices.powerful.annually
                      : billingCycle === "biennially"
                      ? updatedPrices.powerful.biennially
                      : updatedPrices.powerful.triennially
                  }
                  billingCycle={billingCycle}
                  buttonName="Add to cart"
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/dedicated-hosting/powerful&billingcycle=${
                    billingCycle === "annually"
                      ? "annually"
                      : billingCycle === "biennially"
                      ? "biennially"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                >
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free Domains</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">8GB Dedicated LVE RAM</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        Unmetered Bandwidth, nvme SSD & Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Unlimited Sites</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">8 Cloud Backups Per Day</p>
                    </li>

                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Softaculous Installer</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free Website Migration</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">WordPress Cache Optimization</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="bg-[#FFEEA9] font-medium">
                          Dedicated vCPU : 4 Cores
                        </span>
                      </p>
                    </li>
                  </ul>
                </EachPlan> */}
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
