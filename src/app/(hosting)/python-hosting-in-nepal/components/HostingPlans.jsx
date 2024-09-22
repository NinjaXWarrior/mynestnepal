"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { useState } from "react";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import onWheelSlider from "@/lib/plansScroll";
import whmcsData from "../../../../../data/whmcs.json";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { schoolbellFont } from "@/components/font/schoolbell";

function HostingPlans() {
  const searchParams = useSearchParams();
  const refFrom = searchParams.get("offer");

  // const refFrom = "none";

  const activeOffer = "nestraksha";

  const [billingCycle, setBillingCycle] = useState("triennially");

  const [updatedPrices, setUpdatedPrices] = useState({
    "cloud-thikka": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "cloud-ramro": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "cloud-babaal": {
      monthly: 0,
      annually: 0,
      triennially: 0,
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
        if (item.slug === "cloud-thikka") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "cloud-thikka": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "cloud-ramro") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "cloud-ramro": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "cloud-babaal") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "cloud-babaal": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <>
      <section class="px-6  mt-16 flex justify-between items-start">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-bold text-4xl md:text-5xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
              id="plans"
            >
              Choose Your{" "}
              <span className="text-primaryBlue">Python Hosting</span> Plan
            </h2>
          </div>

          <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
            <div
              className={
                "flex bg-[#F4F4F4] rounded-[4px] sm:rounded-[110px] px-2 md:px-3 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  billingCycle === "monthly"
                    ? "py-1 md:py-2 px-2 md:px-4 me-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-1 md:py-2 px-2 md:px-4 me-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "py-1 md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-1 md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
              </div>
              <div
                className={
                  billingCycle === "triennially"
                    ? "py-1 md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-1 md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("triennially")}
              >
                Tri-annually
              </div>
              <div>
                <Image
                  src="/images/other/bestdeal.png"
                  width={100}
                  height={20}
                  className="absolute md:-top-[26px] md:right-[20px] -top-[27px] right-[5px] h-[26px] sm:hidden"
                  alt="70% off"
                />
                <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[32px] font-[500] z-[1] sm:hidden">
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}
                </div>
                <div className="absolute text-[#0000007d] md:-top-[22px] md:right-[45px] -top-[22px] right-[32px] font-[500] z-0 sm:hidden">
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}
                </div>

                <Image
                  src="/images/other/arrow.png"
                  width={70}
                  height={40}
                  className="hidden sm:block absolute top-[10px] -right-[60px] sm:-right-[65px] h-[30px] sm:h-[40px] object-contain"
                  alt="70% off"
                />
                <div
                  className={
                    `hidden sm:block  absolute top-0 -right-[140px] sm:-right-[175px] h-[40px] object-contain text-[#707070] sm:text-[18px] ` +
                    schoolbellFont
                  }
                >
                  Flat{" "}
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}{" "}
                  on <br /> Tri-annually Plan
                </div>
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
              {" "}
              <Slider {...settings} ref={ref}>
                {/* <!-- web essential plan starts here --> */}
                <EachPlans
                planTitle="Basic Plan"
                planBg="bg-gradient-to-l from-[#363698] to-[#6262B5]"
                priceColor="text-[#212121]"
                border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Python Basic"
                  productMoto="Empower Your Business with Python Hosting."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["cloud-thikka"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["cloud-thikka"].annually
                      : updatedPrices["cloud-thikka"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                      ? "with a 3-yr term (80% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                  duration="mo"
                >
                  {pythonBasic.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      <h3 className="font-semibold">{item?.title}</h3>
                      {item.description.map((desc, descIndex) => (
                        <li
                          key={descIndex}
                          className="flex items-center gap-3 px-2"
                        >
                          <img src={desc.icon} alt="icons" />
                          <p className="text-sm">
                            <span className="font-semibold">{desc.title}</span>
                            &nbsp;{desc.subtitle}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ))}
                </EachPlans>
                  {/* <!-- web pro plan starts here --> */}
                  <EachPlans
                   planTitle="Best Selling"
                   planBg="bg-gradient-to-r from-[#499636] to-[#1E9001]"
                   priceColor="text-primaryBlue"
                   border=" shadow-[0_3px_10px_rgb(0,0,0,0.2)] border-[#1818B3] "
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Python Advanced"
                  productMoto="Unleash Business Potential with Python Hosting."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["cloud-babaal"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["cloud-babaal"].annually
                      : updatedPrices["cloud-babaal"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                      ? "with a 3-yr term (80% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                  duration="mo"
                >
                  {pythonAdvanced.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      <h3 className="font-semibold">{item?.title}</h3>
                      {item.description.map((desc, descIndex) => (
                        <li
                          key={descIndex}
                          className="flex items-center gap-3 px-2"
                        >
                          <img src={desc.icon} alt="icons" />
                          <p className="text-sm">
                            <span className="font-semibold">{desc.title}</span>
                            &nbsp;{desc.subtitle}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ))}
                </EachPlans>
                {/* <!-- web plus plan starts here --> */}
                <EachPlans
                 planTitle="Basic Standard"
                 planBg="bg-gradient-to-l from-[#4545D6] to-[#3B3BD0]"
                 priceColor="text-[#212121]"
                 border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Python Standard"
                  productMoto="Transform Your Business with Python Hosting."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["cloud-ramro"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["cloud-ramro"].annually
                      : updatedPrices["cloud-ramro"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  savings={
                    billingCycle === "monthly"
                      ? refFrom === activeOffer
                        ? "with a 1-mo term (10% Savings)"
                        : "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                      ? "with a 3-yr term (80% Savings)"
                      : "with a 3-yr term (70% Savings)"
                  }
                  duration="mo"
                >
                  {pythonStandard.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      <h3 className="font-semibold">{item?.title}</h3>
                      {item.description.map((desc, descIndex) => (
                        <li
                          key={descIndex}
                          className="flex items-center gap-3 px-2"
                        >
                          <img src={desc.icon} alt="icons" />
                          <p className="text-sm">
                            <span className="font-semibold">{desc.title}</span>
                            &nbsp;{desc.subtitle}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ))}
                </EachPlans>
              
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

// import { sourceserifprofont } from "@/components/font/sourceserifpro";
// import Link from "next/link";
// import React from "react";

// function HostingPlans() {
//   return (
//     <>
//       <section class="px-6  mt-10 flex justify-between items-start">
//         <div class="container mx-auto">
//           <div class="mx-auto flex flex-col gap-4 items-center">
//             <p
//               class={
//                 "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center " +
//                 sourceserifprofont
//               }
//               id="plans"
//             >
//               Choose the Best Python Hosting Plan
//             </p>
//           </div>

//           <div class="grid md:grid-cols-3 border divide-x mt-16">
//             {/* <!-- Cloud Thikka plan starts here --> */}
//             <div class="p-4">
//               <h2 class="text-lg font-medium">Python Basic</h2>
//               <p class="mt-8 mb-12 text-sm pr-10 font-medium">
//                 Empower Your Business with Python Hosting
//               </p>
//               <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
//                 <span class="text-lg">रू.</span>
//                 150
//                 <span class="text-lg line-through font-['Poppins'] font-light">
//                   500
//                 </span>
//                 <span class="text-xl font-[Poppins] font-normal"> /mo</span>
//               </p>
//               <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] text-sm px-1 w-fit">
//                 With a 3-yr term (70% savings)
//               </p>

//               <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka&billingcycle=triennially">
//                 {" "}
//                 <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
//                   Add to cart
//                 </button>
//               </Link>

//               {/* <!-- web essential plan features start here --> */}
//               <div class="mt-8 space-y-8">
//                 <div>
//                   <ul class="space-y-3 mt-4">
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">1 </span>&nbsp;Website
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">5 GB</span>&nbsp;nvme-SSD
//                         Storage
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">10</span>&nbsp;Email
//                         Accounts
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Unlimited</span>
//                         &nbsp;Bandwidth
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">10 MySQL</span>
//                         &nbsp;Databases
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">No</span>&nbsp;Free Domain
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">Free SSL</p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Anycast </span>Nameservers
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Daily </span>Backups
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Free </span>Migration
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">WordPress </span>
//                         Acceleration
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">WordPress </span>Staging
//                         Tool
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">GIT </span>Access
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">SSH </span>Access
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">24/7 </span>Support
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">99.99% </span>Uptime
//                         Guarantee
//                       </p>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//             {/* <!-- Cloud Ramro plan starts here --> */}
//             <div class="p-4">
//               <h2 class="text-lg font-medium">Python Standard</h2>
//               <p class="mt-8 mb-12 text-sm font-medium pr-10">
//                 Transform Your Business with Cloud Power
//               </p>
//               <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
//                 <span class="text-lg">रू.</span>
//                 210
//                 <span class="text-lg line-through font-['Poppins'] font-light">
//                   700
//                 </span>
//                 <span class="text-xl font-[Poppins] font-normal"> /mo</span>
//               </p>
//               <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] text-sm px-1 w-fit">
//                 With a 3-yr term (70% savings)
//               </p>

//               <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=triennially">
//                 <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
//                   Add to cart
//                 </button>
//               </Link>

//               <div class="mt-8 space-y-8">
//                 <div>
//                   <ul class="space-y-3 mt-4">
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">5 </span> Website
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Unlimited</span>
//                         &nbsp;nvme-SSD Storage
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">50</span>&nbsp;Email
//                         Accounts
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Unlimited</span>
//                         &nbsp;Bandwidth
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">30 MySQL</span>
//                         &nbsp;Databases
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">No</span>&nbsp;Free Domain
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">Free SSL</p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Anycast </span>Nameservers
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Website </span>Builder
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Multiple </span>Data Centers
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Daily </span>Backups
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Free </span>Migration
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">GIT </span>Access
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">SSH </span>Access
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">24/7 </span>Support
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">99.99% </span>Uptime
//                         Guarantee
//                       </p>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//             {/* <!-- Cloud Babaal plan starts here --> */}
//             <div class="p-4 bg-[#dcecf9]">
//               <h2 class="text-lg font-medium">Python Advanced</h2>
//               <p class="mt-8 mb-12 text-sm font-medium pr-10">
//                 Unleash Business Potential with Python Hosting.
//               </p>
//               <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
//                 <span class="text-lg">रू.</span>
//                 390
//                 <span class="text-lg line-through font-['Poppins'] font-light">
//                   1300
//                 </span>
//                 <span class="text-xl font-[Poppins] font-normal"> /mo</span>
//               </p>
//               <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] px-1 text-sm w-fit">
//                 With a 3-yr term (70% savings)
//               </p>

//               <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal&billingcycle=triennially">
//                 <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
//                   Add to cart
//                 </button>
//               </Link>

//               <div class="mt-8 space-y-8">
//                 <div>
//                   <ul class="space-y-3 mt-4">
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Unlimited </span> Website
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Unlimited</span>
//                         &nbsp;nvme-SSD Storage
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Unlimited</span>&nbsp;Email
//                         Accounts
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Unlimited</span>
//                         &nbsp;Bandwidth
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Unlimited MySQL</span>
//                         &nbsp;Databases
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Free</span>
//                         &nbsp;.COM/.NET.ORG <span class="semibold">Domain</span>
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">Free SSL</p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Anycast </span>Nameservers
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Website </span>Builder
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Multiple </span>Data Centers
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Daily </span>Backups
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">Free </span>Migration
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">GIT </span>Access
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">SSH </span>Access
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">24/7 </span>Support
//                       </p>
//                     </li>
//                     <li class="flex items-center gap-3">
//                       <i class="bi bi-check2"></i>
//                       <p class="text-sm">
//                         <span class="font-semibold">99.99% </span>Uptime
//                         Guarantee
//                       </p>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <div class="mx-auto flex flex-col gap-4 items-center mt-10 container md:4/4 px-4">
//         <p
//           class={
//             "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
//             sourceserifprofont
//           }
//         >
//           Compare Nest Nepal Python Hosting tech specs{" "}
//           <span class="underline">
//             {" "}
//             <Link href="#comparison">here</Link>{" "}
//           </span>
//         </p>
//         <p
//           class={
//             "text-center mb-10 font-thin text-lg flex gap-1 flex-col sm:flex-row sm:items-center " +
//             sourceserifprofont
//           }
//         >
//           For Django Hosting with cPanel Control Panel{" "}
//           <Link href="/web-hosting">
//             <span class="underline">explore options here</span>
//           </Link>
//         </p>
//       </div>
//     </>
//   );
// }

// export default HostingPlans;

const pythonBasic = [
  {
    title: "Backups & Storage",
    description: [
      {
        title: "5GB",
        subtitle: "nvme-SSD Storage",
        icon: "/images/svgicons/i17.svg",
      },
      {
        title: "Unlimited",
        subtitle: "Bandwidth",
        icon: "/images/svgicons/i5.svg",
      },
      {
        title: "Daily",
        subtitle: "Backups",
        icon: "/images/svgicons/i4.svg",
      },
    ],
  },
  {
    title: "Database Support",
    description: [
      {
        title: "10 MySQL",
        subtitle: "Databases",
        icon: "/images/svgicons/i18.svg",
      },
    ],
  },
  {
    title: "Security",
    description: [
      {
        title: "Immunify",
        subtitle: "360",
        icon: "/images/svgicons/i11.svg",
      },
      {
        title: "",
        subtitle: "Free SSL",
        icon: "/images/svgicons/i2.svg",
      },
      {
        title: "",
        subtitle: "IP Blocker",
        icon: "/images/svgicons/i20.svg",
      },
    ],
  },
  {
    title: "Emails",
    description: [
      {
        title: "10",
        subtitle: "E-mail Accounts",
        icon: "/images/svgicons/i21.svg",
      },
    ],
  },
  {
    title: "Tools",
    description: [
      {
        title: "GIT",
        subtitle: "Access",
        icon: "/images/svgicons/Git.svg",
      },

      {
        title: "SSH",
        subtitle: "Access",
        icon: "/images/svgicons/i22.svg",
      },
      {
        title: "WordPress",
        subtitle: "Staging Tool",
        icon: "/images/svgicons/i3.svg",
      },
      {
        title: "WordPress",
        subtitle: "Acceleration",
        icon: "/images/svgicons/i3.svg",
      },
    ],
  },

  {
    title: "Free",
    description: [
      {
        title: "No",
        subtitle: "Free Domain",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title: "Free",
        subtitle: "SSL",
        icon: "/images/svgicons/i2.svg",
      },
      {
        title: "Free",
        subtitle: "Website Migration",
        icon: "/images/svgicons/i7.svg",
      },
    ],
  },

  {
    title: "Others",
    description: [
      {
        title: "24/7",
        subtitle: "Support",
        icon: "/images/svgicons/i23.svg",
      },

      {
        title: "99.99%",
        subtitle: "Uptime Guarantee",
        icon: "/images/svgicons/uptime.svg",
      },
      {
        title: "1",
        subtitle: "Website",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title: "Anycast ",
        subtitle: " Nameservers",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },
];

const pythonStandard = [
  {
    title: "Backups & Storage",
    description: [
      {
        title: "Unlimited",
        subtitle: "nvme-SSD Storage",
        icon: "/images/svgicons/i17.svg",
      },
      {
        title: "Unlimited",
        subtitle: "Bandwidth",
        icon: "/images/svgicons/i5.svg",
      },
      {
        title: "Daily",
        subtitle: "Backups",
        icon: "/images/svgicons/i4.svg",
      },
    ],
  },
  {
    title: "Database Support",
    description: [
      {
        title: "30 MySQL",
        subtitle: "Databases",
        icon: "/images/svgicons/i18.svg",
      },
    ],
  },
  {
    title: "Security",
    description: [
      {
        title: "Immunify",
        subtitle: "360",
        icon: "/images/svgicons/i11.svg",
      },
      {
        title: "",
        subtitle: "Free SSL",
        icon: "/images/svgicons/i2.svg",
      },
      {
        title: "",
        subtitle: "IP Blocker",
        icon: "/images/svgicons/i20.svg",
      },
    ],
  },
  {
    title: "Emails",
    description: [
      {
        title: "50",
        subtitle: "E-mail Accounts",
        icon: "/images/svgicons/i21.svg",
      },
    ],
  },
  {
    title: "Tools",
    description: [
      {
        title: "GIT",
        subtitle: "Access",
        icon: "/images/svgicons/Git.svg",
      },

      {
        title: "SSH",
        subtitle: "Access",
        icon: "/images/svgicons/i22.svg",
      },
      {
        title: "Website ",
        subtitle: "Builder",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },

  {
    title: "Free",
    description: [
      {
        title: "No",
        subtitle: "Free Domain",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title: "Free",
        subtitle: "SSL",
        icon: "/images/svgicons/i2.svg",
      },
      {
        title: "Free",
        subtitle: "Website Migration",
        icon: "/images/svgicons/i7.svg",
      },
    ],
  },

  {
    title: "Others",
    description: [
      {
        title: "24/7",
        subtitle: "Support",
        icon: "/images/svgicons/i23.svg",
      },
      {
        title: "Multiple",
        subtitle: "Data Centers",
        icon: "/images/svgicons/dataCenter.svg",
      },
      {
        title: "99.99%",
        subtitle: "Uptime Guarantee",
        icon: "/images/svgicons/uptime.svg",
      },
      {
        title: "5",
        subtitle: "Website",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title: "Anycast ",
        subtitle: " Nameservers",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },
];

const pythonAdvanced = [
  {
    title: "Backups & Storage",
    description: [
      {
        title: "Unlimited",
        subtitle: "nvme-SSD Storage",
        icon: "/images/svgicons/i17.svg",
      },
      {
        title: "Unlimited",
        subtitle: "Bandwidth",
        icon: "/images/svgicons/i5.svg",
      },
      {
        title: "Daily",
        subtitle: "Backups",
        icon: "/images/svgicons/i4.svg",
      },
    ],
  },
  {
    title: "Database Support",
    description: [
      {
        title: "Unlimited MySQL",
        subtitle: "Databases",
        icon: "/images/svgicons/i18.svg",
      },
    ],
  },
  {
    title: "Security",
    description: [
      {
        title: "Immunify",
        subtitle: "360",
        icon: "/images/svgicons/i11.svg",
      },
      {
        title: "",
        subtitle: "Free SSL",
        icon: "/images/svgicons/i2.svg",
      },
      {
        title: "",
        subtitle: "IP Blocker",
        icon: "/images/svgicons/i20.svg",
      },
    ],
  },
  {
    title: "Emails",
    description: [
      {
        title: "Unlimited",
        subtitle: "E-mail Accounts",
        icon: "/images/svgicons/i21.svg",
      },
    ],
  },
  {
    title: "Tools",
    description: [
      {
        title: "GIT",
        subtitle: "Access",
        icon: "/images/svgicons/Git.svg",
      },

      {
        title: "SSH",
        subtitle: "Access",
        icon: "/images/svgicons/i22.svg",
      },
      {
        title: "Website ",
        subtitle: "Builder",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },

  {
    title: "Free",
    description: [
      {
        title: "Free .COM/.NET/.ORG",
        subtitle: "Domain",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title: "Free",
        subtitle: "SSL",
        icon: "/images/svgicons/i2.svg",
      },
      {
        title: "Free",
        subtitle: "Website Migration",
        icon: "/images/svgicons/i7.svg",
      },
    ],
  },

  {
    title: "Others",
    description: [
      {
        title: "24/7",
        subtitle: "Support",
        icon: "/images/svgicons/i23.svg",
      },
      {
        title: "Multiple",
        subtitle: "Data Centers",
        icon: "/images/svgicons/dataCenter.svg",
      },
      {
        title: "99.99%",
        subtitle: "Uptime Guarantee",
        icon: "/images/svgicons/uptime.svg",
      },
      {
        title: "Unlimited",
        subtitle: "Website",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title: "Anycast ",
        subtitle: " Nameservers",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },
];
