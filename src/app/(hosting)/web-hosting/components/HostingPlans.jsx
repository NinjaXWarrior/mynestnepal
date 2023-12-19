"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";

function HostingPlans() {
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

  return (
    <>
      <section class="mt-16 px-4 lg:px-16" id="plans">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Choose the Best Web Hosting Plan
            </p>
          </div>
          <SliderWrap>
            <Slider {...settings} ref={ref}>
              {/* <!-- web essential plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Web Essential"
                productMoto="Affordable web hosting for individuals and small businesses."
                price="90"
                buyLink="https://myaccount.nestwebhost.com/store/web-hosting/web-essential?billingcycle=triennially"
                duration="mo"
                savings="with a 3-yr term (70% savings)"
              >
                <>
                  <ul class="space-y-1 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Standard</span>
                        &nbsp;Performance
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Direct Admin</span>
                        &nbsp;Panel
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span>
                        &nbsp;Website
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span className="font-semibold">Unlimited</span> Emails
                        (10 Emails)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>&nbsp;SSD
                        Storage
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">5 </span>&nbsp;MySQL
                        Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unmetered</span>
                        &nbsp;Bandwidth
                      </p>
                      <button
                        data-modal-target="bandwidthModal"
                        data-modal-toggle="bandwidthModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">Weekly&nbsp;Backup</p>
                      <button
                        data-modal-target="weeklyModal"
                        data-modal-toggle="weeklyModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3 mb-6">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span>Terminal Access</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">Python/Nodejs Compatibility</p>
                      <button
                        data-modal-target="weeklyModal"
                        data-modal-toggle="weeklyModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free 1-click</span>
                        &nbsp;WordPress Install
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="bg-[#FFEEA9] font-medium">
                          Free SSL Certificate:
                        </span>
                        &nbsp;(Rs.4,499.00 /yr value)
                      </p>
                      <button
                        data-modal-target="sslModal"
                        data-modal-toggle="sslModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3 mb-6">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span>Free Domain</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3 mb-6">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold bg-[#FFEEA9]">
                          LVE RAM: 2 GB
                        </span>
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              {/* <!-- web plus plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Web Plus"
                productMoto="Enhanced rich-features for growing businesses and organizations."
                price="150"
                buyLink="https://myaccount.nestwebhost.com/store/web-hosting/web-plus?billingcycle=triennially"
                duration="mo"
                savings="with a 3-yr term (70% savings)"
              >
                <>
                  <ul class="space-y-1 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Standard</span>
                        &nbsp;Performance
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">cPanel</span>&nbsp;Control
                        Panel
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span>
                        &nbsp;Website
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span>
                        &nbsp;Emails (25 Emails)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>&nbsp;SSD
                        Storage
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">10 </span>&nbsp;MySQL
                        Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unmetered</span>
                        &nbsp;Bandwidth
                      </p>
                      <button
                        data-modal-target="bandwidthModal"
                        data-modal-toggle="bandwidthModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">Daily&nbsp;Backup</p>
                      <button
                        data-modal-target="DailyModal"
                        data-modal-toggle="DailyModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3 mb-6">
                      <i className="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span>Terminal Access</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">Python/Nodejs Compatibility</p>
                      <button
                        data-modal-target="weeklyModal"
                        data-modal-toggle="weeklyModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free 1-click</span>
                        &nbsp;WordPress Install
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="bg-[#FFEEA9] font-medium">
                          Free SSL Certificate:
                        </span>
                        &nbsp;(Rs.4,499.00 /yr value)
                      </p>
                      <button
                        data-modal-target="sslModal"
                        data-modal-toggle="sslModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3 mb-6">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span>Free Domain</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3 mb-6">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold bg-[#FFEEA9]">
                          LVE RAM: 2 GB
                        </span>
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              {/* <!-- web pro plan starts here --> */}
              <EachPlanBest
                bgColor="bg-[#3066C2]"
                productTitle="Web Pro"
                productMoto="Advanced tools for ambitious entrepreneurs for their success."
                price="270"
                buyLink="https://myaccount.nestwebhost.com/store/web-hosting/web-pro?billingcycle=triennially"
                duration="mo"
                savings="with a 3-yr term (70% savings)"
              >
                <ul class="space-y-1 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Boosted</span>
                      &nbsp;Performance
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">cPanel</span>&nbsp;Control
                      Panel
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited </span>
                      &nbsp;Website
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited </span>
                      &nbsp;Emails
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited</span>&nbsp;SSD
                      Storage
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">25 </span>&nbsp;MySQL
                      Databases
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unmetered</span>
                      &nbsp;Bandwidth
                    </p>
                    <button
                      data-modal-target="bandwidthModal"
                      data-modal-toggle="bandwidthModal"
                      class="fa-solid fa-circle-question"
                      type="button"
                    ></button>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">Daily&nbsp;Backup</p>
                    <button
                      data-modal-target="DailyModal"
                      data-modal-toggle="DailyModal"
                      class="fa-solid fa-circle-question"
                      type="button"
                    ></button>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">Terminal Access</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">Python/Nodejs Compatibility</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Free 1-click</span>
                      &nbsp;WordPress Install
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="bg-[#FFEEA9] text-black font-medium">
                        Free SSL Certificate:
                      </span>
                      &nbsp;(Rs.4,499.00 /yr value)
                    </p>
                    <button
                      data-modal-target="sslModal"
                      data-modal-toggle="sslModal"
                      class="fa-solid fa-circle-question"
                      type="button"
                    ></button>
                  </li>

                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold bg-[#FFEEA9] text-black">
                        Free Domain
                      </span>
                      <button
                        data-modal-target="freeDomain"
                        data-modal-toggle="freeDomain"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </p>
                  </li>
                  <li class="flex items-center gap-3 mb-6">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold bg-[#FFEEA9] text-black">
                        LVE RAM: 4 GB
                      </span>
                    </p>
                  </li>
                </ul>
              </EachPlanBest>
              {/* <!-- web ultimate plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Web Ultimate"
                productMoto="Unparalleled performance and unlimited resources for power
              users."
                price="360"
                buyLink="https://myaccount.nestwebhost.com/store/web-hosting/web-ultimate?billingcycle=triennially"
                duration="mo"
                savings="with a 3-yr term (70% savings)"
              >
                <>
                  <ul class="space-y-1 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Boosted</span>
                        &nbsp;Performance
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">cPanel</span>&nbsp;Control
                        Panel
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>
                        &nbsp;Website
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span>
                        &nbsp;Emails
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>&nbsp;SSD
                        Storage
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>&nbsp;MySQL
                        Databases
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unmetered</span>
                        &nbsp;Bandwidth
                      </p>
                      <button
                        data-modal-target="bandwidthModal"
                        data-modal-toggle="bandwidthModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">Daily&nbsp;Backup</p>
                      <button
                        data-modal-target="DailyModal"
                        data-modal-toggle="DailyModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">Terminal Access</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">Python/Nodejs Compatibility</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free 1-click</span>
                        &nbsp;WordPress Install
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="bg-[#FFEEA9] font-medium">
                          Free SSL Certificate:
                        </span>
                        &nbsp;(Rs.4,499.00 /yr value)
                      </p>
                      <button
                        data-modal-target="sslModal"
                        data-modal-toggle="sslModal"
                        class="fa-solid fa-circle-question"
                        type="button"
                      ></button>
                    </li>

                    <li class="flex items-center gap-3 mb-6">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold bg-[#FFEEA9]">
                          Free Domain
                        </span>
                        <button
                          data-modal-target="freeDomain"
                          data-modal-toggle="freeDomain"
                          class="fa-solid fa-circle-question"
                          type="button"
                        ></button>
                      </p>
                    </li>
                    <li class="flex items-center gap-3 mb-6">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold bg-[#FFEEA9]">
                          LVE RAM: 4 GB
                        </span>
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
            </Slider>
          </SliderWrap>
          <div class="grid md:grid-cols-3 mt-16"></div>

          {/* <div class="mx-auto flex flex-col gap-4 items-center mt-10 container md:4/4 px-4">
            <p
              class={
                "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
                sourceserifprofont
              }
            >
              Compare Nest Nepal Web Hosting tech specs{" "}
              <span class="underline">
                <Link href="#comparison">here</Link>
              </span>
            </p>
            <p class="text-center mb-10 font-thin text-lg font-['source_serif_pro'] flex gap-1 flex-col sm:flex-row sm:items-center">
              For Cloud Hosting with cPanel Access{" "}
              <Link href="/cloud-hosting">
                <span class="underline">explore options here</span>
              </Link>
            </p>
          </div> */}

          {/* <!-- free domain backup modal --> */}
          <div
            id="freeDomain"
            data-modal-backdrop="static"
            tabindex="-1"
            aria-hidden="true"
            class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
          >
            <div class="relative w-full max-w-2xl max-h-full">
              {/* <!-- Modal content --> */}
              <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
                {/* <!-- Modal header --> */}
                <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                    Free Domain Explained
                  </h3>
                  <button
                    type="button"
                    class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-hide="freeDomain"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </div>
                {/* <!-- Modal body --> */}
                <div class="p-6 space-y-6">
                  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    While purchasing plan for 1 or 3 years, Get 1 FREE .COM
                    domain. The domain name will be free only for the first year
                    and renewal charges will be applicable from the second year.
                    This offer cannot be customized.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- free domain backup modal ends --> */}

          {/* <!-- Daily backup modal --> */}
          <div
            id="DailyModal"
            data-modal-backdrop="static"
            tabindex="-1"
            aria-hidden="true"
            class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
          >
            <div class="relative w-full max-w-2xl max-h-full">
              {/* <!-- Modal content --> */}
              <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
                {/* <!-- Modal header --> */}
                <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                    Daily Backup Explained
                  </h3>
                  <button
                    type="button"
                    class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-hide="DailyModal"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </div>
                {/* <!-- Modal body --> */}
                <div class="p-6 space-y-6">
                  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    Recover your entire hosting account, site(s), files,
                    databases, mailboxes and mail forwarders from the previous
                    day.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- Daily backup modal ends --> */}

          {/* <!-- weekly backup modal --> */}
          <div
            id="weeklyModal"
            data-modal-backdrop="static"
            tabindex="-1"
            aria-hidden="true"
            class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
          >
            <div class="relative w-full max-w-2xl max-h-full">
              {/* <!-- Modal content --> */}
              <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
                {/* <!-- Modal header --> */}
                <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                    Weekly Backup Explained
                  </h3>
                  <button
                    type="button"
                    class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-hide="weeklyModal"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </div>
                {/* <!-- Modal body --> */}
                <div class="p-6 space-y-6">
                  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    Recover your entire hosting account, site(s), files,
                    databases, mailboxes and mail forwarders from the previous
                    week.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- weekly backup modal ends --> */}

          {/* <!--unmetered bandwidth modal starts--> */}
          <div
            id="bandwidthModal"
            data-modal-backdrop="static"
            tabindex="-1"
            aria-hidden="true"
            class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
          >
            <div class="relative w-full max-w-2xl max-h-full">
              {/* <!-- Modal content --> */}
              <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
                {/* <!-- Modal header --> */}
                <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                    Unmetered Bandwidth Explained
                  </h3>
                  <button
                    type="button"
                    class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-hide="bandwidthModal"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </div>
                {/* <!-- Modal body --> */}
                <div class="p-6 space-y-6">
                  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    As long as your website complies with our Hosting Agreement,
                    we will not limit your bandwidth. (It’s rare when a website
                    violates our Hosting Agreement, and only occurs when sites
                    use hosting for file sharing or storage.) However, if your
                    website bandwidth usage presents a tangible risk to the
                    stability, performance, or uptime of our servers, we will
                    notify you via email and may require you to upgrade — or we
                    may restrict the website’s resources.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- unmetered bandwidth modal ends --> */}

          {/* <!--free sslh modal starts--> */}
          <div
            id="sslModal"
            data-modal-backdrop="static"
            tabindex="-1"
            aria-hidden="true"
            class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
          >
            <div class="relative w-full max-w-2xl max-h-full">
              {/* <!-- Modal content --> */}
              <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
                {/* <!-- Modal header --> */}
                <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                    Free SSL Explained
                  </h3>
                  <button
                    type="button"
                    class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-hide="sslModal"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </div>
                {/* <!-- Modal body --> */}
                <div class="p-6 space-y-6">
                  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    An Rs. 4,499.00 value, Let's Encrypt SSL Certificate keeps
                    transactions with your website secure using strong 2048-bit
                    encryption. SSL Certificate is included free for all the
                    Domains and Subdomain pointed to Server till the plan is
                    valid.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <!-- free ssl modal ends --> */}
      </section>
    </>
  );
}

export default HostingPlans;
