"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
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
      <section class="px-6  mt-16 flex justify-between items-start">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-5xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
              id="plans"
            >
              Choose Your <span className="text-[#1818B3]">Cloud Hosting</span> Plan
            </p>
          </div>

          <SliderWrap>
            <Slider {...settings} ref={ref}>
              {/* <!-- web essential plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Cloud Thikka"
                productMoto="Empower Your Business with Cloud Hosting"
                price="150"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka&billingcycle=triennially"
                savings="with a 3-yr term (70% savings)"
              >
                <>
                  <ul class="space-y-1 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span>
                        &nbsp;Websites (max. 1)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span>
                        &nbsp;nvme-SSD Storage (5GB)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>&nbsp;Email
                        Accounts (max. 10)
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
                        <span class="font-semibold">10 MySQL</span>
                        &nbsp;Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">No</span>&nbsp;Free Domain
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">Free SSL</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Anycast </span>Nameservers
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Daily </span>Backups
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span className="font-semibold">Website</span> Builder
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free </span>Migration
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span className="font-semibold">Multiple</span> Data
                        Centers{" "}
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">cPanel + </span>1 Click
                        Installer
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Managed </span>WordPress
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">WordPress </span>
                        Acceleration
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">WordPress </span>Staging
                        Tool
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">GIT </span>Access
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">SSH </span>Access
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Multiple </span>PHP Versions
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">24/7 </span>Support
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">99.99% </span>Uptime
                        Guarantee
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              {/* <!-- web plus plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="Cloud Ramro"
                productMoto="Transform Your Business with Cloud Power"
                price="210"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=triennially"
                savings="with a 3-yr term (70% savings)"
              >
                <>
                  <ul class="space-y-1 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited </span> Websites
                        (max. 5)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unlimited</span>
                        &nbsp;nvme-SSD Storage
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">50</span>&nbsp;Email
                        Accounts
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
                        <span class="font-semibold">30 MySQL</span>
                        &nbsp;Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-x text-red-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">No</span>&nbsp;Free Domain
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">Free SSL</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Anycast </span>Nameservers
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Website </span>Builder
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Multiple </span>Data Centers
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Daily </span>Backups
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free </span>Migration
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">cPanel + </span>1 Click
                        Installer
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Managed </span>WordPress
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">WordPress </span>
                        Acceleration
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">WordPress </span>Staging
                        Tool
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">GIT </span>Access
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">SSH </span>Access
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Multiple </span>PHP Versions
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">24/7 </span>Support
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <p class="text-sm">
                        <span class="font-semibold">99.99% </span>Uptime
                        Guarantee
                      </p>
                    </li>
                  </ul>
                </>
              </EachPlan>
              {/* <!-- web pro plan starts here --> */}
              <EachPlanBest
                bgColor="bg-[#1818B3]"
                productTitle="Cloud Babaal"
                productMoto="Unleash Business Potential with Cloud Hosting"
                price="390"
                buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal&billingcycle=triennially"
                savings="with a 3-yr term (70% savings)"
              >
                <ul class="space-y-1 mt-4">
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited </span> Website
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited</span>
                      &nbsp;nvme-SSD Storage
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited</span>&nbsp;Email
                      Accounts
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited</span>
                      &nbsp;Bandwidth
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited MySQL</span>
                      &nbsp;Databases
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Free</span>
                      &nbsp;.COM/.NET.ORG <span class="semibold">Domain</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">Free SSL</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Anycast </span>Nameservers
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Website </span>Builder
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Multiple </span>Data Centers
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Daily </span>Backups
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Free </span>Migration
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">cPanel + </span>1 Click
                      Installer
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Managed </span>WordPress
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">WordPress </span>
                      Acceleration
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">WordPress </span>Staging Tool
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">GIT </span>Access
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">SSH </span>Access
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">Multiple </span>PHP Versions
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">24/7 </span>Support
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <i class="bi bi-check2 text-white text-lg"></i>
                    <p class="text-sm">
                      <span class="font-semibold">99.99% </span>Uptime Guarantee
                    </p>
                  </li>
                </ul>
              </EachPlanBest>
            </Slider>
          </SliderWrap>
          <div class="grid md:grid-cols-3 mt-16"></div>
        </div>
      </section>

      {/* <div class="mx-auto flex flex-col gap-4 items-center mt-10 container md:4/4 px-4">
        <p
          class={
            "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
            sourceserifprofont
          }
        >
          Compare Nest Nepal Cloud Hosting tech specs{" "}
          <span class="underline">
            {" "}
            <Link href="#comparison">here</Link>{" "}
          </span>
        </p>
        <p class="text-center mb-10 font-thin text-lg font-['source_serif_pro'] flex gap-1 flex-col sm:flex-row sm:items-center">
          For Web Hosting with Direct Admin Panel & cPanel{" "}
          <Link href="/web-hosting">
            <span class="underline">explore options here</span>
          </Link>
        </p>
      </div> */}
    </>
  );
}

export default HostingPlans;
