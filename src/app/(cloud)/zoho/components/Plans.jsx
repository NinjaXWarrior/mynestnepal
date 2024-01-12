"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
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
        if (item.slug === "mail-lite") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "mail-premium") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "workplace-standard") {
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

  useEffect(() => {
    console.log(prices);
  }, [prices]);

  return (
    <>
      <section
        class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden"
        id="plans"
      >
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Get Zoho Mail & Workplace with Nest Nepal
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
              {/* <!-- web pro plan starts here --> */}
              <EachPlanBest
                bgColor="bg-[#1818B3]"
                productTitle="Mail Lite"
                productMoto="Look professional with a personalised email for your business and manage at minimal cost"
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[0]
                    : billingCycle === "annually"
                    ? prices.annually[0]
                    : prices.triennially[0]
                }
                billingCycle={billingCycle}
                duration="user/mo"
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
                }
                renews=" "
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/mail-lite"
              >
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">5 GB</span> Mail Storage per
                      user
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Migration</span>
                      Tool
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Web Based</span> Mail
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span>
                      Groups
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span>
                      Sharing
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Folder Sharing with{" "}
                      <span class="font-semibold">Delegation</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Recall</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Forwarding</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Active <span class="font-semibold">Sync</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Aliases</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Domain <span class="font-semibold">Aliases</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Custom</span> Login
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">SAML</span> based
                      <span class="font-semibold">SSO Integration</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">TLS</span> Encryption
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Mail app</span> for iOS &
                      Android
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Mail Admin</span> Mobile
                      App
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Streams Mobile app for{" "}
                      <span class="font-semibold">Team collaboration</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Integrated <span class="font-semibold">Calendar</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Tasks</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Notes</span>
                    </p>
                  </li>
                </ul>
              </EachPlanBest>
              {/* <!-- web essential plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Mail Premium"
                productMoto="Get all the tools your team needs to collaborate in real time and get things done immediately"
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[1]
                    : billingCycle === "annually"
                    ? prices.annually[1]
                    : prices.triennially[1]
                }
                billingCycle={billingCycle}
                duration="user/mo"
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
                }
                renews=" "
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/mail-premium"
              >
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">50 GB</span>
                      Mail Storage per user
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">30 MB</span>
                      Email Attachment Limit
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Upto 1 GB Huge</span> Email
                      Attachment Limit
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Migration</span>
                      Tool
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Web Based</span> Mail
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span>
                      Groups
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span>
                      Sharing
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Folder Sharing with{" "}
                      <span class="font-semibold">Delegation</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Recall</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Forwarding</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Active <span class="font-semibold">Sync</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Aliases</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Domain <span class="font-semibold">Aliases</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Custom</span> Login
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">White</span>
                      Labeling
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">SAML</span> based
                      <span class="font-semibold">SSO Integration</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">TLS</span> Encryption
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Mail app</span> for iOS &
                      Android
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">S/MIME</span> Encryption
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span>
                      Retention
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">eDiscovery</span> (Mail)
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Mail Admin</span> Mobile
                      App
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Streams Mobile app for{" "}
                      <span class="font-semibold">Team collaboration</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Integrated <span class="font-semibold">Calendar</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Resource <span class="font-semibold">Booking</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Tasks</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Notes</span>
                    </p>
                  </li>
                </ul>
              </EachPlan>
              {/* <!-- web plus plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Workplace Standard"
                productMoto="Get the right set of tools for your growing online business for increased productivity & performance"
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[2]
                    : billingCycle === "annually"
                    ? prices.annually[2]
                    : prices.triennially[2]
                }
                billingCycle={billingCycle}
                duration="user/mo"
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
                }
                renews=" "
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/workplace-standard"
              >
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">30 GB</span>
                      Mail Storage per user
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">10 GB</span>
                      WorkDrive Team storage per user
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Migration</span>
                      Tool
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Web Based</span> Mail
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">30 MB</span>
                      Mail Attachment Limit
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Upto 500 MB</span> Huge Mail
                      Attachment Limit
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span>
                      Groups
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span>
                      Sharing
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Folder Sharing with{" "}
                      <span class="font-semibold">Delegation</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Recall</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Forwarding</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Active <span class="font-semibold">Sync</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Aliases</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Domain <span class="font-semibold">Aliases</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Custom</span> Login
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">SAML</span> based
                      <span class="font-semibold">SSO Integration</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">TLS</span> Encryption
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Mail app</span> for iOS &
                      Android
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Mail Admin</span> Mobile
                      App
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Streams Mobile app for{" "}
                      <span class="font-semibold">Team collaboration</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      1 GB{" "}
                      <span class="font-semibold">Online File Storage</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      File & Folder <span class="font-semibold">Sharing</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Online <span class="font-semibold">Document Editor</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Zoho Sheet App{" "}
                      <span class="font-semibold">for IOS & Android</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Zoho Show App{" "}
                      <span class="font-semibold">for IOS & Android</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Tasks</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Notes</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Cliq</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Cloud Storage</span> For upto
                      10 recordings
                    </p>
                  </li>
                </ul>
              </EachPlan>
              {/* <!-- web ultimate plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Workplace Professional"
                productMoto="Use intelligent, cloud-based apps to collaborate and manage your team for boosted productivity"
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
                savings={
                  billingCycle === "monthly"
                    ? "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
                }
                renews=" "
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/workplace-professional"
              >
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">100 GB</span> Mail Storage per
                      user
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">100 GB</span> Workdrive Team
                      storage per user
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">40 MB</span>
                      Mail Attachment Limit
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Upto 1 GB</span>
                      Huge Mail Attachment Limit
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Migration</span>
                      Tool
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Web Based</span> Mail
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span>
                      Groups
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span>
                      Sharing
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Folder Sharing with{" "}
                      <span class="font-semibold">Delegation</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Recall</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Forwarding</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Active <span class="font-semibold">Sync</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Email <span class="font-semibold">Aliases</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Domain <span class="font-semibold">Aliases</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Custom</span> Login
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">White</span>
                      Labeling
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">SAML</span> based
                      <span class="font-semibold">SSO Integration</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">S/MIME</span> Integration
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">TLS</span> Encryption
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Email</span> Retention
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">eDiscovery</span> (Mail)
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Mail app</span>
                      for iOS & Android
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Mail Admin</span> Mobile
                      App
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Streams Mobile app for{" "}
                      <span class="font-semibold">Team collaboration</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      1 GB{" "}
                      <span class="font-semibold">Online File Storage</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Admin <span class="font-semibold">Dashboard</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Desktop <span class="font-semibold">Sync</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Integrated <span class="font-semibold">Calendar</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      Resource <span class="font-semibold">Booking</span>
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Tasks</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Notes</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Cliq</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho Meeting</span> Upto 100
                      Participants
                    </p>
                  </li>

                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Cloud Storage</span>
                      for Upto 10 Recordings
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <span>
                      <i className="bi bi-check2"></i>
                    </span>
                    <p>
                      <span class="font-semibold">Zoho</span> Connect
                    </p>
                  </li>
                </ul>
              </EachPlan>
            </Slider>
          </SliderWrap>

          <div class="grid md:grid-cols-3 mt-16"></div>
        </div>
      </section>
    </>
  );
}

export default Plans;
