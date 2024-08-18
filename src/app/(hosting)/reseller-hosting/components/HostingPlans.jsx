"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
import EachPlan from "@/components/reusables/universal/eachPlan";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { poppinsfont } from "@/components/font/poppins";
import "./style.css";
import { useState } from "react";
import onWheelSlider from "@/lib/plansScroll";
import { useMemo } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import { useSearchParams } from "next/navigation";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";

function HostingPlans() {
  const searchParams = useSearchParams();
  // const refFrom = searchParams.get("offer");

  const refFrom = "none";

  const activeOffer = "nestraksha";

  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "rh-10": {
      monthly: 0,
      semiannually: 0,
      annually: 0,
    },
    "rh-15": {
      monthly: 0,
      semiannually: 0,
      annually: 0,
    },
    "rh-30": {
      monthly: 0,
      semiannually: 0,
      annually: 0,
    },
    "rh-50": {
      monthly: 0,
      semiannually: 0,
      annually: 0,
    },
    "rh-100": {
      monthly: 0,
      semiannually: 0,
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
        if (item.slug === "rh-10") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-10": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "rh-15") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-15": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "rh-30") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-30": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "rh-50") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-50": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "rh-100") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "rh-100": {
              monthly: item.pricing.NPR.monthly,
              semiannually: item.pricing.NPR.semiannually,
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
        class="px-4 mt-16 flex justify-between items-start -wfull"
        id="plans"
      >
        <div class="container mx-auto w-full">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Resell our product with your own{" "}
              <span className="text-primaryBlue">Brand.</span>
            </h2>
          </div>
          <div
            className={
              "mt-3 text-[#424B57] font-[400] text-[18px] text-center w-full mb-6 flex items-center justify-center " +
              poppinsfont
            }
          >
            Whether you’re just starting your business or ready to level up,
            there is a plan for you.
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
                  billingCycle === "semiannually"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[2px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[2px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("semiannually")}
              >
                Semi-Annually
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[2px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[2px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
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
                <EachPlan
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Rh-10"
                  productMoto="Start your reseller journey with starter pack."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-10"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-10"].semiannually
                      : updatedPrices["rh-10"].annually
                  }
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-10&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                >
                  <>
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">10</span>&nbsp;cPanel
                          Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited GB</span>
                          &nbsp;SSD Space
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>
                          &nbsp;Websites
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
                          <span class="font-semibold">Automatic</span>
                          &nbsp;malware scans
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">LiteSpeed</span>&nbsp;Web
                          Server
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>&nbsp;SSL
                          Certificate
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Private</span>
                          &nbsp;Nameservers
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Immunify360</span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free SSL</span>
                          &nbsp;Certificate
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>
                          &nbsp;Email Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">250000</span>&nbsp;Innode
                          Limit
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Daily</span>&nbsp;Off-Site
                          Backup
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free</span>&nbsp;WHM and
                          cPanel
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free</span>&nbsp;Unlimited
                          Migrations*
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">100% Whitelabeled</span>
                          &nbsp;Hosting
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CloudLinux</span>&nbsp;OS
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CageFS Hack</span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Hassle</span>&nbsp;Free
                          Upgrade
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
                <EachPlanBest
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor={
                    refFrom === activeOffer
                      ? "bg-gradient-to-r from-[#033898] to-[#CD1127]"
                      : "bg-primaryBlue"
                  }
                  productTitle="Rh-15"
                  productMoto="Power up your reselling journey effortlessly."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-15"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-15"].semiannually
                      : updatedPrices["rh-15"].annually
                  }
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-15&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                >
                  <>
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">15</span>&nbsp;cPanel
                          Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited GB</span>
                          &nbsp;SSD Space
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>
                          &nbsp;Websites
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
                          <span class="font-semibold">Automatic</span>
                          &nbsp;malware scans
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">LiteSpeed</span>&nbsp;Web
                          Server
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>&nbsp;SSL
                          Certificate
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Private</span>
                          &nbsp;Nameservers
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Immunify360</span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free SSL</span>
                          &nbsp;Certificate
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>
                          &nbsp;Email Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">250000</span>&nbsp;Innode
                          Limit
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Daily</span>&nbsp;Off-Site
                          Backup
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free</span>&nbsp;WHM and
                          cPanel
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free</span>&nbsp;Unlimited
                          Migrations*
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">100% Whitelabeled</span>
                          &nbsp;Hosting
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CloudLinux</span>&nbsp;OS
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CageFS Hack</span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Hassle</span>&nbsp;Free
                          Upgrade
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlanBest>
                <EachPlan
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Rh-30"
                  productMoto="Unlock the next level of reseller success."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-30"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-30"].semiannually
                      : updatedPrices["rh-30"].annually
                  }
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-30&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                >
                  <>
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">30</span>&nbsp;cPanel
                          Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited GB</span>
                          &nbsp;SSD Space
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>
                          &nbsp;Websites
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
                          <span class="font-semibold">Automatic</span>
                          &nbsp;malware scans
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">LiteSpeed</span>&nbsp;Web
                          Server
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>&nbsp;SSL
                          Certificate
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Private</span>
                          &nbsp;Nameservers
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Immunify360</span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free SSL</span>
                          &nbsp;Certificate
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>
                          &nbsp;Email Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">250000</span>&nbsp;Innode
                          Limit
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Daily</span>&nbsp;Off-Site
                          Backup
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free</span>&nbsp;WHM and
                          cPanel
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free</span>&nbsp;Unlimited
                          Migrations*
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">100% Whitelabeled</span>
                          &nbsp;Hosting
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CloudLinux</span>&nbsp;OS
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CageFS Hack</span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Hassle</span>&nbsp;Free
                          Upgrade
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
                <EachPlan
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Rh-50"
                  productMoto="Dominate reseller market with unparalled performance."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-50"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-50"].semiannually
                      : updatedPrices["rh-50"].annually
                  }
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-50&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                >
                  <>
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">50</span>&nbsp;cPanel
                          Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited GB</span>
                          &nbsp;SSD Space
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>
                          &nbsp;Websites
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
                          <span class="font-semibold">Automatic</span>
                          &nbsp;malware scans
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">LiteSpeed</span>&nbsp;Web
                          Server
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>&nbsp;SSL
                          Certificate
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Private</span>
                          &nbsp;Nameservers
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Immunify360</span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free SSL</span>
                          &nbsp;Certificate
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited</span>
                          &nbsp;Email Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">250000</span>&nbsp;Innode
                          Limit
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Daily</span>&nbsp;Off-Site
                          Backup
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free</span>&nbsp;WHM and
                          cPanel
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free</span>&nbsp;Unlimited
                          Migrations*
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">100% Whitelabeled</span>
                          &nbsp;Hosting
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CloudLinux</span>&nbsp;OS
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CageFS Hack</span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Hassle</span>&nbsp;Free
                          Upgrade
                        </p>
                      </li>
                    </ul>
                  </>
                </EachPlan>
                <EachPlan
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Rh-100"
                  productMoto="Unlimited possibilities for unstoppable reseller growth."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["rh-100"].monthly
                      : billingCycle === "semiannually"
                      ? updatedPrices["rh-100"].semiannually
                      : updatedPrices["rh-100"].annually
                  }
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "semiannually"
                      ? refFrom === activeOffer
                        ? "with a 6-mo term (35% Savings)"
                        : "with a 6-mo term (25% Savings)"
                      : refFrom === activeOffer
                      ? "with a 1-yr term (60% savings)"
                      : "with a 1-yr term (50% savings)"
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-100&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "semiannually"
                      ? "semiannually"
                      : "annually"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                >
                  <>
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">100</span>&nbsp;cPanel
                          Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited GB</span>
                          &nbsp;SSD Space
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited </span>
                          &nbsp;Websites
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited </span>
                          &nbsp;Bandwidth
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Automatic </span>
                          &nbsp;malware scans
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">LiteSpeed </span>&nbsp;Web
                          Server
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited </span>&nbsp;SSL
                          Certificate
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Private </span>
                          &nbsp;Nameservers
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Immunify360 </span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free SSL </span>
                          &nbsp;Certificate + Plugin
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Unlimited </span>
                          &nbsp;Email Accounts
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">250000 </span>&nbsp;Innode
                          Limit
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Daily </span>
                          &nbsp;Off-Site Backup
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free </span>&nbsp;WHM and
                          cPanel
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Free </span>
                          &nbsp;Unlimited Migrations*
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">100% Whitelabeled</span>
                          &nbsp;Hosting
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CloudLinux</span>&nbsp;OS
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">CageFS Hack</span>
                          &nbsp;Protection
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <i class="bi bi-check2 text-green-600 text-xl"></i>
                        <p class="text-sm">
                          <span class="font-semibold">Hassle </span>&nbsp;Free
                          Upgrade
                        </p>
                      </li>
                    </ul>
                  </>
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

export default HostingPlans;
