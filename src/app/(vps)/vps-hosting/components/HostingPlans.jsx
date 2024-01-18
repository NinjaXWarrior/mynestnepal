"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import { poppinsfont } from "@/components/font/poppins";
import { useState } from "react";
import Image from "next/image";
import { useEffect } from "react";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = useState("annually");
  const [prices, setPrices] = useState({
    monthly: [],
    semiannually: [],
    annually: [],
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

  useEffect(() => {
    const getPrices = async () => {
      const prices = await fetch(`/api/whcms`);

      const data = await prices.json();

      data.map((item) => {
        if (item.slug === "vps-1c-2g") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            semiannually: [...prev.semiannually, item.pricing.NPR.semiannually],
            annually: [...prev.annually, item.pricing.NPR.annually],
          }));
        } else if (item.slug === "vps-2c-2g") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            semiannually: [...prev.semiannually, item.pricing.NPR.semiannually],
            annually: [...prev.annually, item.pricing.NPR.annually],
          }));
        } else if (item.slug === "vps-3c-4g") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            semiannually: [...prev.semiannually, item.pricing.NPR.semiannually],
            annually: [...prev.annually, item.pricing.NPR.annually],
          }));
        } else if (item.slug === "vps-4c-8g") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            semiannually: [...prev.semiannually, item.pricing.NPR.semiannually],
            annually: [...prev.annually, item.pricing.NPR.annually],
          }));
        } else if (item.slug === "vps-4c-16g") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            semiannually: [...prev.semiannually, item.pricing.NPR.semiannually],
            annually: [...prev.annually, item.pricing.NPR.annually],
          }));
        } else if (item.slug === "vps-8c-16g") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            semiannually: [...prev.semiannually, item.pricing.NPR.semiannually],
            annually: [...prev.annually, item.pricing.NPR.annually],
          }));
        } else if (item.slug === "vps-8c-32g") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            semiannually: [...prev.semiannually, item.pricing.NPR.semiannually],
            annually: [...prev.annually, item.pricing.NPR.annually],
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
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
              id="plans"
            >
              Best VPS Hosting in Nepal
            </p>
          </div>

          <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
            <div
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
                  billingCycle === "semiannually"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("semiannually")}
              >
                Semi-Annually
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
              </div>
              {/* <div>
                <Image
                  src="/images/other/bestdeal.png"
                  width={100}
                  height={20}
                  className="absolute md:-top-[26px] md:right-[20px] -top-[27px] right-[5px] h-[26px]"
                />
                <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[32px] font-[500] z-[1]">
                  70% off
                </div>
                <div className="absolute text-[#0000007d] md:-top-[22px] md:right-[45px] -top-[22px] right-[32px] font-[500] z-0">
                  70% off
                </div>
              </div> */}
            </div>
          </div>

          <SliderWrap>
            <Slider {...settings} ref={ref}>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-1"
                productMoto="Agile VPS, dedicated resources, ample storage, unlimited data access."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[0]
                    : billingCycle === "semiannually"
                    ? prices.semiannually[0]
                    : prices.annually[0]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-1&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "semiannually"
                    ? "semiannually"
                    : "annually"
                }`}
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 </span>&nbsp;vCPU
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
                        <span class="font-semibold">20 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4 </span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlanBest
                bgColor="bg-[#1818B3]"
                productTitle="VPS-2"
                productMoto="Robust VPS, expanded power, enhanced memory, adaptable storage."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[1]
                    : billingCycle === "semiannually"
                    ? prices.semiannually[1]
                    : prices.annually[1]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-2&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "semiannually"
                    ? "semiannually"
                    : "annually"
                }`}
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">2 </span>&nbsp;vCPU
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
                        <span class="font-semibold">40 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlanBest>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-3"
                productMoto="Dynamic VPS, heightened efficiency, increased cores, substantial memory."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[2]
                    : billingCycle === "semiannually"
                    ? prices.semiannually[2]
                    : prices.annually[2]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-3&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "semiannually"
                    ? "semiannually"
                    : "annually"
                }`}
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">3 </span>&nbsp;vCPU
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
                        <span class="font-semibold">80 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp; Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp;Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-4"
                productMoto="Reliable VPS, substantial power, ample memory, significant storage."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[3]
                    : billingCycle === "semiannually"
                    ? prices.semiannually[3]
                    : prices.annually[3]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-4&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "semiannually"
                    ? "semiannually"
                    : "annually"
                }`}
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">4 </span>&nbsp;vCPU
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
                        <span class="font-semibold">160 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-4+"
                productMoto="Productive VPS, high-performing cores, generous memory, flexible storage."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[4]
                    : billingCycle === "semiannually"
                    ? prices.semiannually[4]
                    : prices.annually[4]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-4-plus&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "semiannually"
                    ? "semiannually"
                    : "annually"
                }`}
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">4 </span>&nbsp;vCPU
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
                        <span class="font-semibold">160 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPV4</span>&nbsp;Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-8"
                productMoto="Superior VPS, extensive cores, abundant memory, substantial storage."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[5]
                    : billingCycle === "semiannually"
                    ? prices.semiannually[5]
                    : prices.annually[5]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-8&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "semiannually"
                    ? "semiannually"
                    : "annually"
                }`}
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">8 </span>&nbsp;vCPU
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
                        <span class="font-semibold">240 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-8+"
                productMoto="Superior VPS, extensive cores, abundant memory, substantial storage."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[6]
                    : billingCycle === "semiannually"
                    ? prices.semiannually[6]
                    : prices.annually[6]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-8-plus&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "semiannually"
                    ? "semiannually"
                    : "annually"
                }`}
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">8 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">32 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">240 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
            </Slider>
          </SliderWrap>
          <div class="grid md:grid-cols-3 mt-16"></div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;
