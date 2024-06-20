"use client";

import Slider from "react-slick";
import styled from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useMemo, useRef, useState, useEffect } from "react";

import whmcsData from "../../../../../data/whmcs.json";
import onWheelSlider from "@/lib/plansScroll";
import EachPlan from "@/components/reusables/universal/eachPlan";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";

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
        if (item.slug === "office365-business-basic") {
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
        <div className="mx-auto flex flex-col gap-4 items-center">
          <h2
            class={
              "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
              sourceserifprofont
            }
            id="plans"
          >
            Choose the Best Microsoft Office 365 Plan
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
              <EachPlanBest
                bgColor="bg-primaryBlue"
                productTitle="Business Basic"
                productMoto="Get Started with Microsoft Office 365"
                price={updatedPrices["business-basic"].annually}
                billingCycle={billingCycle}
                duration="user/mo"
                savings="Receive Quotation in Your Mail"
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/office365-business-basic"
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
                      <span class="font-semibold">1 TB </span>of cloud storage
                      per user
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
              <EachPlan
                bgColor="bg-white"
                productTitle="Business Standard"
                productMoto="Transform Your Business with Email Plus"
                price={updatedPrices["business-standard"].annually}
                billingCycle={billingCycle}
                duration="user/mo"
                buttonName="Add to Cart"
                savings="Receive Quotation in Your Mail"
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-standard-1"
              >
                <ul class="space-y-3 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      Desktop versions of Microsoft 365 apps with premium
                      features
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
              <EachPlan
                bgColor="bg-white"
                productTitle="Business Premium"
                productMoto="Unleash Potential with Online Business Essentials."
                price={updatedPrices["business-premium"].annually}
                billingCycle={billingCycle}
                buttonName="Add to Cart"
                duration="user/mo"
                savings="Receive Quotation in Your Mail"
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-premium"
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
              <EachPlan
                bgColor="bg-white"
                productTitle="Apps for business"
                productMoto="Unleash Potential with Online Business Essentials."
                price={updatedPrices["apps-for-business"].annually}
                billingCycle={billingCycle}
                buttonName="Add to Cart"
                duration="user/mo"
                savings="Receive Quotation in Your Mail"
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/apps-for-business"
              >
                <ul class="space-y-3 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      Desktop versions of Microsoft 365 apps with premium
                      features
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
        </div>

        <div class="grid md:grid-cols-3 mt-16"></div>
      </div>
    </section>
  );
}

export default Plans;
