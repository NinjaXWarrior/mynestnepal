"use client";

import Slider from "react-slick";
import styled from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useState, useRef, useMemo } from "react";

import whmcsData from "../../../../../data/whmcs.json";
import onWheelSlider from "@/lib/plansScroll";
import EachPlan from "@/components/reusables/universal/eachPlan";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";

function Plans() {
  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "mail-lite": {
      annually: 0,
    },
    "mail-premium": {
      annually: 0,
    },
    "workplace-standard": {
      annually: 0,
    },
    "workplace-professional": {
      annually: 0,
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
        if (item.slug === "zoho-mail-lite") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-lite": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "zoho-mail-premium") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-premium": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "zoho-workplace-standard") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "workplace-standard": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "zoho-workplace-professional") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "workplace-professional": {
              annually: item.pricing.NPR.annually,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <>
      <section
        class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden"
        id="plans"
      >
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Get Zoho Workplace with Nest Nepal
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
                {/* <EachPlanBest
                  bgColor="bg-primaryBlue"
                  productTitle="Mail Lite"
                  productMoto="Look professional with a personalised email for your business and manage at minimal cost"
                  price={updatedPrices["mail-lite"].annually}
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
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/zoho-mail-lite"
                >
                  <ul class="space-y-4 mt-4">
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">5 GB</span> Mail Storage per
                        user
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Migration</span>
                        Tool
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Web Based</span> Mail
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span>
                        Groups
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span>
                        Sharing
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Folder Sharing with{" "}
                        <span class="font-semibold">Delegation</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Recall</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Forwarding</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Active <span class="font-semibold">Sync</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Aliases</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Domain <span class="font-semibold">Aliases</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Custom</span> Login
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">SAML</span> based
                        <span class="font-semibold">SSO Integration</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">TLS</span> Encryption
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail app</span> for iOS
                        & Android
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail Admin</span>{" "}
                        Mobile App
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Streams Mobile app for{" "}
                        <span class="font-semibold">Team collaboration</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Integrated <span class="font-semibold">Calendar</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Tasks</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Notes</span>
                      </p>
                    </li>
                  </ul>
                </EachPlanBest>
                <EachPlan
                  bgColor="bg-white"
                  productTitle="Mail Premium"
                  productMoto="Get all the tools your team needs to collaborate in real time and get things done immediately"
                  price={updatedPrices["mail-premium"].annually}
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
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/zoho-mail-premium"
                >
                  <ul class="space-y-4 mt-4">
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">50 GB</span>
                        Mail Storage per user
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">30 MB</span>
                        Email Attachment Limit
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Upto 1 GB Huge</span> Email
                        Attachment Limit
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Migration</span>
                        Tool
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Web Based</span> Mail
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span>
                        Groups
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span>
                        Sharing
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Folder Sharing with{" "}
                        <span class="font-semibold">Delegation</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Recall</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Forwarding</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Active <span class="font-semibold">Sync</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Aliases</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Domain <span class="font-semibold">Aliases</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Custom</span> Login
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">White</span>
                        Labeling
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">SAML</span> based
                        <span class="font-semibold">SSO Integration</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">TLS</span> Encryption
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail app</span> for iOS
                        & Android
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">S/MIME</span> Encryption
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span>
                        Retention
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">eDiscovery</span> (Mail)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail Admin</span>{" "}
                        Mobile App
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Streams Mobile app for{" "}
                        <span class="font-semibold">Team collaboration</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Integrated <span class="font-semibold">Calendar</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Resource <span class="font-semibold">Booking</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Tasks</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Notes</span>
                      </p>
                    </li>
                  </ul>
                </EachPlan> */}
                <EachPlan
                  bgColor="bg-white"
                  productTitle="Workplace Standard"
                  productMoto="Get the right set of tools for your growing online business for increased productivity & performance"
                  price={updatedPrices["workplace-standard"].annually}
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
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/zoho-workplace-standard"
                >
                  <ul class="space-y-4 mt-4">
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">30 GB</span>
                        Mail Storage per user
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">10 GB</span>
                        WorkDrive Team storage per user
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Migration</span>
                        Tool
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Web Based</span> Mail
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">30 MB</span>
                        Mail Attachment Limit
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Upto 500 MB</span> Huge Mail
                        Attachment Limit
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span>
                        Groups
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span>
                        Sharing
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Folder Sharing with{" "}
                        <span class="font-semibold">Delegation</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Recall</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Forwarding</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Active <span class="font-semibold">Sync</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Aliases</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Domain <span class="font-semibold">Aliases</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Custom</span> Login
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">SAML</span> based
                        <span class="font-semibold">SSO Integration</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">TLS</span> Encryption
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail app</span> for iOS
                        & Android
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail Admin</span>{" "}
                        Mobile App
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Streams Mobile app for{" "}
                        <span class="font-semibold">Team collaboration</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        1 GB{" "}
                        <span class="font-semibold">Online File Storage</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        File & Folder <span class="font-semibold">Sharing</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Online{" "}
                        <span class="font-semibold">Document Editor</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Zoho Sheet App{" "}
                        <span class="font-semibold">for IOS & Android</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Zoho Show App{" "}
                        <span class="font-semibold">for IOS & Android</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Tasks</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Notes</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Cliq</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Cloud Storage</span> For
                        upto 10 recordings
                      </p>
                    </li>
                  </ul>
                </EachPlan>
                <EachPlan
                  bgColor="bg-white"
                  productTitle="Workplace Professional"
                  productMoto="Use intelligent, cloud-based apps to collaborate and manage your team for boosted productivity"
                  price={updatedPrices["workplace-professional"].annually}
                  billingCycle={billingCycle}
                  buttonName="Add to cart"
                  duration="user/mo"
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (25% savings)"
                      : ""
                  }
                  renews=" "
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/zoho-workplace-professional"
                >
                  <ul class="space-y-4 mt-4">
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">100 GB</span> Mail Storage
                        per user
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">100 GB</span> Workdrive Team
                        storage per user
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">40 MB</span>
                        Mail Attachment Limit
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Upto 1 GB</span>
                        Huge Mail Attachment Limit
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Migration</span>
                        Tool
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Web Based</span> Mail
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span>
                        Groups
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span>
                        Sharing
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Folder Sharing with{" "}
                        <span class="font-semibold">Delegation</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Recall</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Forwarding</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Active <span class="font-semibold">Sync</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Email <span class="font-semibold">Aliases</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Domain <span class="font-semibold">Aliases</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Custom</span> Login
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">White</span>
                        Labeling
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">SAML</span> based
                        <span class="font-semibold">SSO Integration</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">S/MIME</span> Integration
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">TLS</span> Encryption
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span> Retention
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">eDiscovery</span> (Mail)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail app</span>
                        for iOS & Android
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail Admin</span>{" "}
                        Mobile App
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Streams Mobile app for{" "}
                        <span class="font-semibold">Team collaboration</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        1 GB{" "}
                        <span class="font-semibold">Online File Storage</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Admin <span class="font-semibold">Dashboard</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Desktop <span class="font-semibold">Sync</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Integrated <span class="font-semibold">Calendar</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        Resource <span class="font-semibold">Booking</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Tasks</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Notes</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Cliq</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Meeting</span> Upto 100
                        Participants
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Cloud Storage</span>
                        for Upto 10 Recordings
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho</span> Connect
                      </p>
                    </li>
                  </ul>
                </EachPlan>
              </Slider>
            </SliderWrap>
          </div>

          <div class="grid md:grid-cols-3 mt-16"></div>
        </div>
      </section>
    </>
  );
}

export default Plans;
