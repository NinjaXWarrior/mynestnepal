"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";

function HostingPlans() {
  var settings = {
    dots: true,
    dotsClass: "custom-dots",
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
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
      <section class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
              id="plans"
            >
              Best VPS Hosting in Nepal
            </p>
          </div>

          <SliderWrap>
            <Slider {...settings} ref={ref}>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-1"
                productMoto="Agile VPS, dedicated resources, ample storage, unlimited data access."
                price="999"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-1"
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">2 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4 </span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlanBest
                bgColor="bg-[#1818B3]"
                productTitle="VPS-2"
                productMoto="Robust VPS, expanded power, enhanced memory, adaptable storage."
                price="1,199"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-2"
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">2 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">2 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">40 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlanBest>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-3"
                productMoto="Dynamic VPS, heightened efficiency, increased cores, substantial memory."
                price="2,099"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-3"
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">3 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">4 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">80 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp; Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp;Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-4"
                productMoto="Reliable VPS, substantial power, ample memory, significant storage."
                price="3,999"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-4"
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">4 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">8 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">160 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-4+"
                productMoto="Productive VPS, high-performing cores, generous memory, flexible storage."
                price="4,999"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-4-plus"
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">4 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">16 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">160 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPV4</span>&nbsp;Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-8"
                productMoto="Superior VPS, extensive cores, abundant memory, substantial storage."
                price="6,999"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-8"
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">8 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">16 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">240 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              <EachPlan
                bgColor="bg-white"
                productTitle="VPS-8+"
                productMoto="Superior VPS, extensive cores, abundant memory, substantial storage."
                price="8,999"
                duration="mo"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-8-plus"
              >
                <>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">8 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">32 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">240 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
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
