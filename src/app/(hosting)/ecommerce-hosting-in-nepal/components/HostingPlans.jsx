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
      <section class="px-6  mt-16 flex justify-between items-start" id="plans">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-5xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Choose Your <span className="text-[#1818B3]">E-commerce Hosting</span>{" "}
              Plan
            </p>
          </div>

          <SliderWrap>
            <Slider {...settings} ref={ref}>
              {/* <!-- web essential plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Starter"
                productMoto="For Multiple Websites & better SEO Optimizations"
                price="1,099"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/dedicated-hosting/starter"
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free .com</span>&nbsp;Domain
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">2GB Dedicated LVE RAM</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        Unmetered Bandwidth, nvme SSD, & Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">1 Sites</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">2 Cloud Backups Per Day</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Softaculous Installer</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free Website Migration</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">WordPress Cache Optimization</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="bg-[#FFEEA9] font-medium">
                          Dedicated vCPU : 2 Cores
                        </span>
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              {/* <!-- web plus plan starts here --> */}
              <EachPlanBest
                bgColor="bg-[#1818B3]"
                productTitle="Extreme"
                productMoto="Designed for NGO's, INGO's or Governmental Sites"
                price="2,099"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/dedicated-hosting/extreme"
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free .COM, .NET/.ORG </span>
                        &nbsp;Domain
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">4GB Dedicated LVE RAM</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        Unmetered Bandwidth, nvme SSD & Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">5 Sites</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">4 Cloud Backups Per Day</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Softaculous Installer</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free Website Migration</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">WordPress Cache Optimization</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="bg-[#FFEEA9] font-medium text-black">
                          Dedicated vCPU : 2 Cores
                        </span>
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlanBest>
              {/* <!-- web pro plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Powerful"
                productMoto="High performance SSDs for 3X the speed"
                price="X,XXX"
                buttonName="Get A Quotation"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2"
              >
                <ul class="space-y-3 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Free Domains</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">8GB Dedicated LVE RAM</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      Unmetered Bandwidth, nvme SSD & Databases
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Unlimited Sites</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">8 Cloud Backups Per Day</p>
                  </li>

                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Softaculous Installer</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">Free Website Migration</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">WordPress Cache Optimization</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2"></i>
                    <p class="text-sm">
                      <span class="bg-[#FFEEA9] font-medium">
                        Dedicated vCPU : 4 Cores
                      </span>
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

export default HostingPlans;
