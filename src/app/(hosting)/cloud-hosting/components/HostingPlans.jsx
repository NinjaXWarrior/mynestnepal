"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = useState("triennially");
  const [prices, setPrices] = useState({
    monthly: [],
    annually: [],
    triennially: [],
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
        if (item.slug === "cloud-thikka") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "cloud-ramro") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "cloud-babaal") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <>
      <section class="px-6  mt-16 flex justify-between items-start">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-5xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
              id="plans"
            >
              Choose Your <span className="text-[#1818B3]">Cloud Hosting</span>{" "}
              Plan
            </p>
          </div>

          <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
            <table className="table-fixed w-full">
              <tr className="bg-[#F4F4F4] rounded-[4px] px-2 md:px-3 py-2 font-[400] text-[13px] md:text-[14px] relative">
                <td>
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
                </td>
                <td>
                  <div
                    className={
                      billingCycle === "monthly"
                        ? "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                        : "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                    }
                    onClick={() => setBillingCycle("monthly")}
                  >
                    Annually
                  </div>
                </td>
                <td>
                  <div
                    className={
                      billingCycle === "monthly"
                        ? "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                        : "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                    }
                    onClick={() => setBillingCycle("monthly")}
                  >
                    Tri-Annually
                  </div>
                </td>
                <div>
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
              </div>
              </tr>
            </table>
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
              <div>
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
              </div>
            </div> */}
          </div>

          <SliderWrap>
            <Slider {...settings} ref={ref}>
              {/* <!-- web essential plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Cloud Thikka"
                productMoto="Empower Your Business with Cloud Hosting"
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[0]
                    : billingCycle === "annually"
                    ? prices.annually[0]
                    : prices.triennially[0]
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (50% savings)"
                    : "with a 3-yr term (70% savings)"
                }
                duration="mo"
              >
                <>
                  <ul class="space-y-1 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span>
                        &nbsp;Websites (max. 1)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span>
                        &nbsp;nvme-SSD Storage (5GB)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>&nbsp;Email
                        Accounts (max. 10)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>
                        &nbsp;Bandwidth
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">10 MySQL</span>
                        &nbsp;Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">No</span>&nbsp;Free Domain
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">Free SSL</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Anycast </span>Nameservers
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Daily </span>Backups
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span className="font-semibold">Website</span> Builder
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free </span>Migration
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span className="font-semibold">Multiple</span> Data
                        Centers{" "}
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">cPanel + </span>1 Click
                        Installer
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Managed </span>WordPress
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">WordPress </span>
                        Acceleration
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">WordPress </span>Staging
                        Tool
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">GIT </span>Access
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">SSH </span>Access
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Multiple </span>PHP Versions
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">24/7 </span>Support
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">99.99% </span>Uptime
                        Guarantee
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              {/* <!-- web plus plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Cloud Ramro"
                productMoto="Transform Your Business with Cloud Power"
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[1]
                    : billingCycle === "annually"
                    ? prices.annually[1]
                    : prices.triennially[1]
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (50% savings)"
                    : "with a 3-yr term (70% savings)"
                }
                duration="mo"
              >
                <>
                  <ul class="space-y-1 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span> Websites
                        (max. 5)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>
                        &nbsp;nvme-SSD Storage
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">50</span>&nbsp;Email
                        Accounts
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>
                        &nbsp;Bandwidth
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">30 MySQL</span>
                        &nbsp;Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">No</span>&nbsp;Free Domain
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">Free SSL</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Anycast </span>Nameservers
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Website </span>Builder
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Multiple </span>Data Centers
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Daily </span>Backups
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free </span>Migration
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">cPanel + </span>1 Click
                        Installer
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Managed </span>WordPress
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">WordPress </span>
                        Acceleration
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">WordPress </span>Staging
                        Tool
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">GIT </span>Access
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">SSH </span>Access
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Multiple </span>PHP Versions
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">24/7 </span>Support
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">99.99% </span>Uptime
                        Guarantee
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              {/* <!-- web pro plan starts here --> */}
              <EachPlanBest
                bgColor="bg-[#1818B3]"
                productTitle="Cloud Babaal"
                productMoto="Unleash Business Potential with Cloud Hosting"
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[2]
                    : billingCycle === "annually"
                    ? prices.annually[2]
                    : prices.triennially[2]
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (50% savings)"
                    : "with a 3-yr term (70% savings)"
                }
                duration="mo"
              >
                <ul class="space-y-1 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited </span> Website
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited</span>
                      &nbsp;nvme-SSD Storage
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited</span>&nbsp;Email
                      Accounts
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited</span>
                      &nbsp;Bandwidth
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited MySQL</span>
                      &nbsp;Databases
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Free</span>
                      &nbsp;.COM/.NET.ORG <span class="semibold">Domain</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">Free SSL</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Anycast </span>Nameservers
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Website </span>Builder
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Multiple </span>Data Centers
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Daily </span>Backups
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Free </span>Migration
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">cPanel + </span>1 Click
                      Installer
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Managed </span>WordPress
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">WordPress </span>
                      Acceleration
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">WordPress </span>Staging Tool
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">GIT </span>Access
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">SSH </span>Access
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Multiple </span>PHP Versions
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">24/7 </span>Support
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">99.99% </span>Uptime Guarantee
                    </p>
                  </li>
                </ul>
              </EachPlanBest>
            </Slider>
          </SliderWrap>
          <div class="grid md:grid-cols-3 mt-16"></div>
        </div>
      </section>

      {/* <div class="mx-auto flex flex-col gap-4 items-center mt-10 container md:4/4 px-4">
        <p
          class={
            "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
            sourceserifprofont
          }
        >
          Compare Nest Nepal Cloud Hosting tech specs{" "}
          <span class="underline">
            {" "}
            <Link href="#comparison">here</Link>{" "}
          </span>
        </p>
        <p class="text-center mb-10 font-thin text-lg font-['source_serif_pro'] flex gap-1 flex-col sm:flex-row sm:items-center">
          For Web Hosting with Direct Admin Panel & cPanel{" "}
          <Link href="/web-hosting">
            <span class="underline">explore options here</span>
          </Link>
        </p>
      </div> */}
    </>
  );
}

export default HostingPlans;
