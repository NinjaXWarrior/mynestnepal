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
        if (item.slug === "rh-15") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "rh-30") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "rh-50") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "rh-100") {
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
            Get Google WorkSpace with Nest Nepal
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
              productTitle="Business Starter"
              productMoto="Look professional with a personalised email"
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
              buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/business-starter&billingcycle=annually"
            >
              <div class="mt-8 space-y-4">
                <div>
                  <h3 class="font-semibold">Storage</h3>
                  <ul class="space-y-2 mt-2">
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i1.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="Google drive"
                      />
                      <p class="text-sm">
                        <span class="font-semibold">30GB&nbsp;</span>
                        Cloud Storage
                      </p>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="font-semibold">Communicate</h3>
                  <ul class="space-y-2 mt-2">
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i2.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="gmail"
                      />
                      <p class="text-sm">Secured & Personalized Gmail</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i3.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google calendar"
                      />
                      <p class="text-sm">Always in Track with Schedule</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i4.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google meet"
                      />
                      <p class="text-sm">
                        HD Video Calls{" "}
                        <span class="font-semibold">(100 Users)</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i5.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google chat"
                      />
                      <p class="text-sm">Gossip Secretly in your Group</p>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="font-semibold">Collaborate</h3>
                  <ul class="space-y-2 mt-2">
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i6.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google docs"
                      />
                      <p class="text-sm">Documents with Google Docs</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i7.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google sheets"
                      />
                      <p class="text-sm">Data Insights with Google Sheets</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i8.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google slides"
                      />
                      <p class="text-sm">Present with Google Slides</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i9.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google surveys"
                      />
                      <p class="text-sm">Surveys, To-dos and Many More</p>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 class="font-semibold">Control</h3>
                  <ul class="space-y-2 mt-2">
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i10.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google admin console"
                      />
                      <p class="text-sm">
                        <span class="font-semibold">Basic </span>
                        Security & Admin Control
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i11.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google endpoint"
                      />
                      <p class="text-sm">
                        <span class="font-semibold">Standard </span>
                        Endpoint Management
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i12.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="smart search"
                      />
                      <s class="text-sm">Smart Search with Workspace</s>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i13.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="vault"
                      />
                      <s class="text-sm">Vault for eDiscovery</s>
                    </li>
                    <li class="flex items-center gap-3">
                      <Image
                        src="/images/gsuite/i1.png"
                        loading="lazy"
                        width={30}
                        height={30}
                        alt="google drive"
                      />
                      <s class="text-sm">Backup options for Drive and Gmail</s>
                    </li>
                  </ul>
                </div>
              </div>
            </EachPlanBest>
            {/* <!-- web essential plan starts here --> */}
            <EachPlan
              bgColor="bg-white"
              productTitle="Business Standard"
              productMoto="Get all the tools your team needs to collaborate"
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
              buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/business-standard&billingcycle=annually"
            >
              <>
                <div class="mt-8 space-y-4">
                  <div>
                    <h3 class="font-semibold">Storage</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i1.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="Google drive"
                        />
                        <p class="text-sm">
                          <span class="font-semibold">2TB&nbsp;</span>
                          Cloud Storage
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 class="font-semibold">Communicate</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i2.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="gmail"
                        />
                        <p class="text-sm">Secured & Personalized Gmail</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i3.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google calendar"
                        />
                        <p class="text-sm">Always in Track with Schedule</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i4.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google meet"
                        />
                        <p class="text-sm">
                          HD Video Calls{" "}
                          <span class="font-semibold">(150 Users)</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i5.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google chat"
                        />
                        <p class="text-sm">Gossip Secretly in your Group</p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 class="font-semibold">Collaborate</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i6.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google docs"
                        />
                        <p class="text-sm">Documents with Google Docs</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i7.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google sheets"
                        />
                        <p class="text-sm">Data Insights with Google Sheets</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i8.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google slides"
                        />
                        <p class="text-sm">Present with Google Slides</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i9.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google surveys"
                        />
                        <p class="text-sm">Surveys, To-dos and Many More</p>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 class="font-semibold">Control</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i10.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google admin console"
                        />
                        <p class="text-sm">
                          <span class="font-semibold">Standard </span>
                          Security & Admin Control
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i11.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google endpoint"
                        />
                        <p class="text-sm">
                          <span class="font-semibold">Standard </span>
                          Endpoint Management
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i12.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="smart search"
                        />
                        <p class="text-sm">Smart Search with Workspace</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i13.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="vault"
                        />
                        <s class="text-sm">Vault for eDiscovery</s>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i1.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google drive"
                        />
                        <s class="text-sm">
                          Backup options for Drive and Gmail
                        </s>
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            </EachPlan>
            {/* <!-- web plus plan starts here --> */}
            <EachPlan
              bgColor="bg-white"
              productTitle="Business Plus"
              productMoto="Get the right set of tools for your growing online business"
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
              buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/business-plus&billingcycle=annually"
            >
              <>
                <div class="mt-8 space-y-4">
                  <div>
                    <h3 class="font-semibold">Storage</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i1.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="Google drive"
                        />
                        <p class="text-sm">
                          <span class="font-semibold">5TB&nbsp;</span>
                          Cloud Storage
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 class="font-semibold">Communicate</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i2.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="gmail"
                        />
                        <p class="text-sm">Secured & Personalized Gmail</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i3.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google calendar"
                        />
                        <p class="text-sm">Always in Track with Schedule</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i4.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google meet"
                        />
                        <p class="text-sm">
                          HD Video Calls{" "}
                          <span class="font-semibold">(250 Users)</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i5.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google chat"
                        />
                        <p class="text-sm">Gossip Secretly in your Group</p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 class="font-semibold">Collaborate</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i6.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google docs"
                        />
                        <p class="text-sm">Documents with Google Docs</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i7.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google sheets"
                        />
                        <p class="text-sm">Data Insights with Google Sheets</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i8.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google slides"
                        />
                        <p class="text-sm">Present with Google Slides</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i9.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google surveys"
                        />
                        <p class="text-sm">Surveys, To-dos and Many More</p>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 class="font-semibold">Control</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i10.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google admin console"
                        />
                        <p class="text-sm">
                          <span class="font-semibold">Enhanced </span>
                          Security & Admin Control
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i11.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google endpoint"
                        />
                        <p class="text-sm">
                          <span class="font-semibold">Advanced </span>
                          Endpoint Management
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i12.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="smart search"
                        />
                        <p class="text-sm">Smart Search with Workspace</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i13.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="vault"
                        />
                        <p class="text-sm">Vault for eDiscovery</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i1.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google drive"
                        />
                        <s class="text-sm">
                          Backup options for Drive and Gmail
                        </s>
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            </EachPlan>

            {/* <!-- web ultimate plan starts here --> */}
            <EachPlan
              bgColor="bg-white"
              productTitle="Enterprise"
              productMoto="Use intelligent, cloud-based apps to collaborate"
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
              buyLink="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2"
            >
              <>
                <div class="mt-8 space-y-4">
                  <div>
                    <h3 class="font-semibold">Storage</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i1.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="Google drive"
                        />
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited&nbsp;</span>
                          Cloud Storage
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 class="font-semibold">Communicate</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i2.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="gmail"
                        />
                        <p class="text-sm">Secured & Personalized Gmail</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i3.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google calendar"
                        />
                        <p class="text-sm">Always in Track with Schedule</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i4.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google meet"
                        />
                        <p class="text-sm">
                          HD Video Calls{" "}
                          <span class="font-semibold">(250 Users)</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i5.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google chat"
                        />
                        <p class="text-sm">Gossip Secretly in your Group</p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 class="font-semibold">Collaborate</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i6.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google docs"
                        />
                        <p class="text-sm">Documents with Google Docs</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i7.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google sheets"
                        />
                        <p class="text-sm">Data Insights with Google Sheets</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i8.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google slides"
                        />
                        <p class="text-sm">Present with Google Slides</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i9.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google surveys"
                        />
                        <p class="text-sm">Surveys, To-dos and Many More</p>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 class="font-semibold">Control</h3>
                    <ul class="space-y-2 mt-2">
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i10.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google admin console"
                        />
                        <p class="text-sm">
                          <span class="font-semibold">Enhanced </span>
                          Security & Admin Control
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i11.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google endpoint"
                        />
                        <p class="text-sm">
                          <span class="font-semibold">Advanced </span>
                          Endpoint Management
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i12.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="smart search"
                        />
                        <p class="text-sm">Smart Search with Workspace</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i13.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="vault"
                        />
                        <p class="text-sm">Vault for eDiscovery</p>
                      </li>
                      <li class="flex items-center gap-3">
                        <Image
                          src="/images/gsuite/i1.png"
                          loading="lazy"
                          width={30}
                          height={30}
                          alt="google drive"
                        />
                        <p class="text-sm">
                          Backup options for Drive and Gmail
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            </EachPlan>
          </Slider>
        </SliderWrap>

        <div class="grid md:grid-cols-3 mt-16"></div>
      </div>
    </section>
  );
}

export default Plans;
