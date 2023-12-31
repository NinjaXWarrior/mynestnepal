"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { poppinsfont } from "@/components/font/poppins";
import "./style.css";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = React.useState(false);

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

  return (
    <>
      <section
        class="px-4 mt-16 flex justify-between items-start -wfull"
        id="plans"
      >
        <div class="container mx-auto w-full">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Resell our product with your own{" "}
              <span className="text-[#1818B3]">Brand.</span>
            </p>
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

          <div
            className={
              "flex items-center justify-center w-full gap-4 mb-24 md:mb-8 font-[500] text-[#393939] " +
              poppinsfont
            }
          >
            <div className={!billingCycle ? "font-[600]" : "font-[500]"}>
              Monthly
            </div>
            <div>
              <label class="plans-switch">
                <input
                  type="checkbox"
                  onChange={() => setBillingCycle(!billingCycle)}
                />
                <span class="plans-slider round"></span>
              </label>
            </div>
            <div className={billingCycle ? "font-[600]" : "font-[500]"}>
              Annually
            </div>
          </div>

          <SliderWrap>
            <Slider {...settings} ref={ref}>
              <EachPlan
                bgColor="bg-white"
                productTitle="Rh-15"
                productMoto="Power up your reselling journey effortlessly."
                price={billingCycle ? "2,499" : "1,199"}
                duration={billingCycle ? "yr" : "mo"}
                offerTenure={billingCycle ? 12 : 1}
                offerDiscount={50}
                buyLink={
                  billingCycle
                    ? "https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-basic&billingcycle=annually"
                    : "https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-15"
                }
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
                        <span class="font-semibold">Unlimited GB</span>&nbsp;SSD
                        Space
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
                        <span class="font-semibold">Unlimited</span>&nbsp;Email
                        Accounts
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">No</span>&nbsp;Innode Limit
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
                bgColor="bg-white"
                productTitle="Rh-30"
                productMoto="Unlock the next level of reseller success."
                price={billingCycle ? "2,499" : "1,999"}
                duration={billingCycle ? "yr" : "mo"}
                offerTenure={1}
                offerDiscount={50}
                buyLink={
                  billingCycle
                    ? "https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-regular?billingcycle=annually"
                    : "https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-30"
                }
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
                        <span class="font-semibold">Unlimited GB</span>&nbsp;SSD
                        Space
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
                        <span class="font-semibold">Unlimited</span>&nbsp;Email
                        Accounts
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">No</span>&nbsp;Innode Limit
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
                bgColor="bg-white"
                productTitle="Rh-50"
                productMoto="Dominate reseller market with unparalled performance."
                price={billingCycle ? "2,499" : "2,999"}
                duration={billingCycle ? "yr" : "mo"}
                offerTenure={1}
                offerDiscount={50}
                buyLink={
                  billingCycle
                    ? "https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-regular?billingcycle=annually"
                    : "https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-50"
                }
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
                        <span class="font-semibold">Unlimited GB</span>&nbsp;SSD
                        Space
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
                        <span class="font-semibold">Unlimited</span>&nbsp;Email
                        Accounts
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">No</span>&nbsp;Innode Limit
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
                bgColor="bg-white"
                productTitle="Rh-100"
                productMoto="Unlimited possibilities for unstoppable reseller growth."
                price={billingCycle ? "2,499" : "4,599"}
                duration={billingCycle ? "yr" : "mo"}
                offerTenure={1}
                offerDiscount={50}
                buyLink={
                  billingCycle
                    ? "https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-regular?billingcycle=annually"
                    : "https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-100"
                }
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
                        <span class="font-semibold">Unlimited GB</span>&nbsp;SSD
                        Space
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
                        <span class="font-semibold">Unlimited </span>&nbsp;Email
                        Accounts
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">No </span>&nbsp;Innode Limit
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Daily </span>&nbsp;Off-Site
                        Backup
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
                        <span class="font-semibold">Free </span>&nbsp;Unlimited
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
                        <span class="font-semibold">Hassle </span>&nbsp;Free
                        Upgrade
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