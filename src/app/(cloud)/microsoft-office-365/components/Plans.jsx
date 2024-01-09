"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import Image from "next/image";
import { useState } from "react";
import { poppinsfont } from "@/components/font/poppins";
import { useEffect } from "react";

function Plans() {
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
        if (item.slug === "business-basic") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "business-standard") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "business-premium") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "workplace-professional") {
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
    <section class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
      <div class="container mx-auto">
        <div className="mx-auto flex flex-col gap-4 items-center">
          <p
            class={
              "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
              sourceserifprofont
            }
            id="plans"
          >
            Choose the Best Microsoft Office 365 Plan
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
          </div>
        </div>

        <SliderWrap>
          <Slider {...settings} ref={ref}>
            <EachPlanBest
              bgColor="bg-[#1818B3]"
              productTitle="Business Basic"
              productMoto="Get Started with Microsoft Office 365"
              price={
                billingCycle === "monthly"
                  ? prices.monthly[0]
                  : billingCycle === "annually"
                  ? prices.annually[0]
                  : prices.triennially[0]
              }
              billingCycle={billingCycle}
              duration="user/mo"
              savings="Receive Quotation in Your Mail"
              renews=" "
              buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-basic"
            >
              <ul class="space-y-3 mt-4">
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">
                    <span class="font-semibold">Web and mobile </span>versions
                    of Microsoft 365 apps only
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">
                    Chat, call, meet up to{" "}
                    <span class="font-semibold">300 attendees</span>
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">
                    <span class="font-semibold">1 TB </span>of cloud storage per
                    user
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Business-class email</p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Standard security</p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Anytime phone and web support</p>
                </li>
              </ul>
            </EachPlanBest>
            {/* <!-- web essential plan starts here --> */}
            <EachPlan
              bgColor="bg-white"
              productTitle="Business Standard"
              productMoto="Transform Your Business with Email Plus"
              price={
                billingCycle === "monthly"
                  ? prices.monthly[1]
                  : billingCycle === "annually"
                  ? prices.annually[1]
                  : prices.triennially[1]
              }
              billingCycle={billingCycle}
              duration="user/mo"
              buttonName="Get A Quotation"
              savings="Receive Quotation in Your Mail"
              renews=" "
              buyLink="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2"
            >
              <ul class="space-y-3 mt-4">
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">
                    Desktop versions of Microsoft 365 apps with premium features
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Easily host webinars</p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">
                    Attendee registration and reporting tools
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Manage customer appointments</p>
                </li>
              </ul>
            </EachPlan>
            {/* <!-- web plus plan starts here --> */}
            <EachPlan
              bgColor="bg-white"
              productTitle="Business Premium"
              productMoto="Unleash Potential with Online Business Essentials."
              price={
                billingCycle === "monthly"
                  ? prices.monthly[2]
                  : billingCycle === "annually"
                  ? prices.annually[2]
                  : prices.triennially[2]
              }
              billingCycle={billingCycle}
              buttonName="Get A Quotation"
              duration="user/mo"
              savings="Receive Quotation in Your Mail"
              renews=" "
              buyLink="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2"
            >
              <ul class="space-y-3 mt-4">
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Advanced security</p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Access and data control</p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Cyberthreat protection</p>
                </li>
              </ul>
            </EachPlan>

            {/* <!-- web ultimate plan starts here --> */}
            <EachPlan
              bgColor="bg-white"
              productTitle="Apps for business"
              productMoto="Unleash Potential with Online Business Essentials."
              price={
                billingCycle === "monthly"
                  ? prices.monthly[3]
                  : billingCycle === "annually"
                  ? prices.annually[3]
                  : prices.triennially[3]
              }
              billingCycle={billingCycle}
              buttonName="Get A Quotation"
              duration="user/mo"
              savings="Receive Quotation in Your Mail"
              renews=" "
              buyLink="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2"
            >
              <ul class="space-y-3 mt-4">
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">
                    Desktop versions of Microsoft 365 apps with premium features
                  </p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">1 TB of cloud storage per user</p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Standard security</p>
                </li>
                <li class="flex items-center gap-3">
                  <i class="bi bi-check2"></i>
                  <p class="text-sm">Anytime phone and web support</p>
                </li>
              </ul>
            </EachPlan>
          </Slider>
        </SliderWrap>

        <div class="grid md:grid-cols-3 mt-16"></div>
      </div>
    </section>
  );
}

export default Plans;
