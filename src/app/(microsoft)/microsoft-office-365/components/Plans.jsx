"use client";

import Slider from "react-slick";
import styled from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useMemo, useRef, useState, useEffect } from "react";

import whmcsData from "../../../../../data/whmcs.json";
import onWheelSlider from "@/lib/plansScroll";
import Image from "next/image";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";

function Plans() {
  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "business-basic": {
      annually: 0,
    },
    "business-standard": {
      annually: 0,
    },
    "business-premium": {
      annually: 0,
    },
    "apps-for-business": {
      annually: 0,
    },
  });

  useEffect(() => {
    console.log(updatedPrices);
  }, [updatedPrices]);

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
        if (item.slug === "business-basic-with-teams") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-basic": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "business-standard-1") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-standard": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "business-premium") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-premium": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "apps-for-business") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "apps-for-business": {
              annually: item.pricing.NPR.annually,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <section class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
      <div class="container mx-auto">
        <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
          <h2
            class={
              "text-center font-bold text-4xl md:text-5xl sm:items-center mb-0 " +
              poppinsfont
            }
            id="plans"
          >
            Get{" "}
            <span className="ms-office-365-text-gradient">
              Microsoft Office 365{" "}
            </span>
            with Nest Nepal
          </h2>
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
                productTitle="Business Basic"
                productMoto="Boost teamwork with Microsoft 365 Business Basic."
                price={updatedPrices["business-basic"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-basic-with-teams"
                duration="user/mo"
                buttonName={"Buy Now"}
                savings="Receive Quotation in Your Mail"
              >
                <div className={cn(dmsansfont)}>
                  <div class="mt-8 space-y-4">
                    <div>
                      <h3 class="font-semibold">Storage</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi1.svg"
                            width={25}
                            height={25}
                            alt="Google drive"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">1 TB&nbsp;</span>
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
                            src="/images/microsoft/pi2.webp"
                            width={25}
                            height={25}
                            alt="gmail"
                          />
                          <p class="text-sm">
                            Secured & Professional Email (50 GB Mailbox)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi3.png"
                            width={25}
                            height={25}
                            alt="google calendar"
                          />
                          <p class="text-sm">
                            HD Video Calls and Online Meetings (Upto 300 users)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi4.svg"
                            width={25}
                            height={25}
                            alt="google meet"
                          />
                          <p class="text-sm">Shared Calendars and Scheduling</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Collaborate</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi5.png"
                            width={25}
                            height={25}
                            alt="google docs"
                          />
                          <p class="text-sm">
                            Create and Edit Documents Online
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi6.png"
                            width={25}
                            height={25}
                            alt="google sheets"
                          />
                          <p class="text-sm">Advanced Data Analysis Online</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi7.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">Online Presentations</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi8.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Team Sites and Document Libraries
                          </p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 class="font-semibold">Control</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi9.png"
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
                            src="/images/microsoft/pi10.png"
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
                            src="/images/microsoft/pi11.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">
                            Basic Data Protection and Compliance
                          </p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
              <EachPlans
                productTitle="Business Standard"
                productMoto="Achieve More with Microsoft 365 Business Standard."
                price={updatedPrices["business-standard"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-standard-1"
                duration="user/mo"
                buttonName="Buy Now"
                savings="Receive Quotation in Your Mail"
              >
                <div className={cn(dmsansfont)}>
                  <div class="mt-8 space-y-4">
                    <div>
                      <h3 class="font-semibold">Storage</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi1.svg"
                            width={25}
                            height={25}
                            alt="Google drive"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">1 TB&nbsp;</span>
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
                            src="/images/microsoft/pi2.webp"
                            width={25}
                            height={25}
                            alt="gmail"
                          />
                          <p class="text-sm">
                            Secured & Professional Email (50 GB Mailbox)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi3.png"
                            width={25}
                            height={25}
                            alt="google calendar"
                          />
                          <p class="text-sm">
                            HD Video Calls and Online Meetings (Upto 300 users)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi4.svg"
                            width={25}
                            height={25}
                            alt="google meet"
                          />
                          <p class="text-sm">Shared Calendars and Scheduling</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Collaborate</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi5.png"
                            width={25}
                            height={25}
                            alt="google docs"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi6.png"
                            width={25}
                            height={25}
                            alt="google sheets"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi7.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi8.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Team Sites and Document Libraries
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi12.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Advanced Database Management (PC Only)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi13.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Professional Publications (PC Only)
                          </p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 class="font-semibold">Control</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi9.png"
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
                            src="/images/microsoft/pi10.png"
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
                            src="/images/microsoft/pi11.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">
                            Basic Data Protection and Compliance
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi14.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">Appointment Scheduling</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
              <EachPlans
                productTitle="Business Premium"
                productMoto="Unlock success with Microsoft 365 Business Premium."
                featured={true}
                price={updatedPrices["business-premium"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-premium"
                duration="user/mo"
                buttonName="Buy Now"
                savings="Receive Quotation in Your Mail"
              >
                <div className={cn(dmsansfont)}>
                  <div class="mt-8 space-y-4">
                    <div>
                      <h3 class="font-semibold">Storage</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi1.svg"
                            width={25}
                            height={25}
                            alt="Google drive"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">1 TB&nbsp;</span>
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
                            src="/images/microsoft/pi2.webp"
                            width={25}
                            height={25}
                            alt="gmail"
                          />
                          <p class="text-sm">
                            Secured & Professional Email (50 GB Mailbox)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi3.png"
                            width={25}
                            height={25}
                            alt="google calendar"
                          />
                          <p class="text-sm">
                            HD Video Calls and Online Meetings (Upto 300 users)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi4.svg"
                            width={25}
                            height={25}
                            alt="google meet"
                          />
                          <p class="text-sm">Shared Calendars and Scheduling</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Collaborate</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi5.png"
                            width={25}
                            height={25}
                            alt="google docs"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi6.png"
                            width={25}
                            height={25}
                            alt="google sheets"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi7.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi8.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Team Sites and Document Libraries
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi12.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Advanced Database Management (PC Only)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi13.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Professional Publications (PC Only)
                          </p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 class="font-semibold">Control</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi9.png"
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
                            src="/images/microsoft/pi10.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Advanced </span>
                            Device Management
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi15.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Advanced </span>
                            Data Encryption
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi11.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">Advanced Threat Protection</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi16.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">Identity and Access Management</p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi17.svg"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">Intelligent Security Management</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
              <EachPlans
                productTitle="Apps for business"
                productMoto="Transform your workflow with Microsoft 365 Apps for Business."
                price={updatedPrices["apps-for-business"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/apps-for-business"
                duration="user/mo"
                buttonName="Buy Now"
                savings="Receive Quotation in Your Mail"
              >
                <div className={cn(dmsansfont)}>
                  <div class="mt-8 space-y-4">
                    <div>
                      <h3 class="font-semibold">Storage</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi1.svg"
                            width={25}
                            height={25}
                            alt="Google drive"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">1 TB&nbsp;</span>
                            Cloud Storage
                          </p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Communicate</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <p class="text-sm">
                            (No dedicated email or calendar services included)
                          </p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Collaborate</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi5.png"
                            width={25}
                            height={25}
                            alt="google docs"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi6.png"
                            width={25}
                            height={25}
                            alt="google sheets"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi7.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi18.png"
                            width={25}
                            height={25}
                            alt="google slides"
                          />
                          <p class="text-sm">
                            Full Desktop and Online Versions
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi8.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Team Sites and Document Libraries
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi12.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Advanced Database Management (PC Only)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi13.png"
                            width={25}
                            height={25}
                            alt="google surveys"
                          />
                          <p class="text-sm">
                            Professional Publications (PC Only)
                          </p>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 class="font-semibold">Control</h3>
                      <ul class="space-y-2 mt-2">
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi9.png"
                            width={25}
                            height={25}
                            alt="google admin console"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Basic </span>
                            Admin Control
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi10.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Advanced </span>
                            Device Management (Optional Addon)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi15.png"
                            width={25}
                            height={25}
                            alt="google endpoint"
                          />
                          <p class="text-sm">
                            <span class="font-semibold">Advanced </span>
                            Data Encryption (Optional Addon)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi11.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">
                            Advanced Threat Protection (Optional Addon)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi16.png"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">
                            Identity and Access Management (Optional Addon)
                          </p>
                        </li>
                        <li class="flex items-center gap-3">
                          <Image
                            src="/images/microsoft/pi17.svg"
                            width={25}
                            height={25}
                            alt="smart search"
                          />
                          <p class="text-sm">Intelligent Security Management</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
            </Slider>
          </SliderWrap>
        </div>

        <div class="grid md:grid-cols-3 mt-16"></div>
      </div>
    </section>
  );
}

export default Plans;
