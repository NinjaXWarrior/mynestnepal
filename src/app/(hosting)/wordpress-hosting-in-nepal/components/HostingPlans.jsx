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
import { useEffect } from "react";
import Image from "next/image";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = React.useState("triennially");
  const [prices, setPrices] = React.useState({
    monthly: [],
    annually: [],
    triennially: [],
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

  useEffect(() => {
    const getPrices = async () => {
      const prices = await fetch(`/api/whcms`);

      const data = await prices.json();

      data.map((item) => {
        if (item.slug === "wordpress-basic") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "wordpress-regular") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
          }));
        } else if (item.slug === "wordpress-ideal") {
          setPrices((prev) => ({
            ...prev,
            monthly: [...prev.monthly, item.pricing.NPR.monthly],
            annually: [...prev.annually, item.pricing.NPR.annually],
            triennially: [...prev.triennially, item.pricing.NPR.triennially],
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
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Choose the Best WordPress Hosting Plan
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

          {/* <div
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
          </div> */}

          <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
            <div
              className={
                "flex bg-[#F4F4F4] rounded-[4px] px-2 md:px-3 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  billingCycle === "monthly"
                    ? "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
              </div>
              <div
                className={
                  billingCycle === "triennially"
                    ? "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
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
                  className="absolute md:-top-[26px] md:right-[20px] -top-[27px] right-[5px] h-[26px]"
                />
                <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[32px] font-[500] z-[1]">
                  70% off
                </div>
                <div className="absolute text-[#0000007d] md:-top-[22px] md:right-[45px] -top-[22px] right-[32px] font-[500] z-0">
                  70% off
                </div>
              </div>
            </div>
          </div>

          <SliderWrap>
            <Slider {...settings} ref={ref}>
              {/* <!-- web essential plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="WordPress Basic"
                productMoto="A great way to get started for WordPress Newbies/Beginners."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[0]
                    : billingCycle === "annually"
                    ? prices.annually[0]
                    : prices.triennially[0]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-basic&billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
              >
                <>
                  <div class="mt-8 space-y-8">
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <img
                          src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c77a4fd-550b-4f9c-79a8-b2fbc57dd500/public"
                          loading="lazy"
                          width="20px"
                          alt="London Data Center"
                        />
                        <p>
                          <span class="font-semibold">London</span> Data Center
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <img
                          src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/19908e6a-fc74-4332-3bdb-72e46a212400/public"
                          loading="lazy"
                          width="20px"
                          alt="DA Control Panel"
                        />
                        <p>
                          <span class="font-semibold">DA</span> Control Panel
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <img
                          src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea151a49-dfdd-4ddb-581f-f216f1af5d00/public"
                          loading="lazy"
                          width="20px"
                          alt="Cloud based"
                        />
                        <p>
                          <span class="font-semibold">Cloud</span> based
                        </p>
                      </li>
                    </ul>
                    <div>
                      <h3 class="font-semibold">Top features</h3>
                      <ul class="space-y-4 mt-4">
                        <li>
                          <i class="bi bi-check2"></i> Single Website
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> 250% Faster Performance
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Unmetered Bandwidth &
                          Storage
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Unlimited Databases &
                          Email Accounts
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Performance & Security</h3>
                      <ul class="space-y-4 mt-4">
                        <li>
                          <i class="bi bi-check2"></i> Let's Encrypt Certificate
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> LiteSpeed Web Server
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Imunify Malware Scans &
                          Protection
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Utlilities & Tools</h3>
                      <ul class="space-y-4 mt-4">
                        <li>
                          <i class="bi bi-check2"></i> Daily Automated Backups
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Softaculous Installer
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Free Website Migration
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> WordPress Cache
                          Optimization
                        </li>
                        <li class="font-semibold">LVE RAM : 2 GB</li>
                        <li class="font-semibold">vCPU : 2</li>
                      </ul>
                    </div>
                  </div>
                </>
              </EachPlan>
              {/* <!-- web plus plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="WordPress Regular"
                productMoto="An economical, 3-Site plan with a Free Domain Registration."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[1]
                    : billingCycle === "annually"
                    ? prices.annually[1]
                    : prices.triennially[1]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-regular?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
              >
                <>
                  <div class="mt-8 space-y-8">
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <img
                          src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c77a4fd-550b-4f9c-79a8-b2fbc57dd500/public"
                          loading="lazy"
                          width="20px"
                          alt="London Data Center"
                        />
                        <p>
                          <span class="font-semibold">London</span> Data Center
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <img
                          src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/19908e6a-fc74-4332-3bdb-72e46a212400/public"
                          loading="lazy"
                          width="20px"
                          alt="DA Control Panel"
                        />
                        <p>
                          <span class="font-semibold">DA</span> Control Panel
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <img
                          src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea151a49-dfdd-4ddb-581f-f216f1af5d00/public"
                          loading="lazy"
                          width="20px"
                          alt="Cloud based"
                        />
                        <p>
                          <span class="font-semibold">Cloud</span> based
                        </p>
                      </li>
                    </ul>
                    <div>
                      <h3 class="font-semibold">Top features</h3>
                      <ul class="space-y-4 mt-4">
                        <li>
                          <i class="bi bi-check2"></i> Free{" "}
                          <span class="font-semibold">.com</span> Domain
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Three Websites
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> 400% Faster Performance
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Unmetered Bandwidth &
                          Storage
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Unlimited Databases &
                          Email Accounts
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Performance & Security</h3>
                      <ul class="space-y-4 mt-4">
                        <li>
                          <i class="bi bi-check2"></i> Let's Encrypt Certificate
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> LiteSpeed Web Server
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Imunify Malware Scans &
                          Protection
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 class="font-semibold">Utlilities & Tools</h3>
                      <ul class="space-y-4 mt-4">
                        <li>
                          <i class="bi bi-check2"></i> Daily Automated Backups
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Softaculous Installer
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> Free Website Migration
                        </li>
                        <li>
                          <i class="bi bi-check2"></i> WordPress Cache
                          Optimization
                        </li>
                        <li class="font-semibold">LVE RAM : 4 GB</li>
                        <li class="font-semibold">vCPU : 3</li>
                      </ul>
                    </div>
                  </div>
                </>
              </EachPlan>
              {/* <!-- web pro plan starts here --> */}
              <EachPlanBest
                bgColor="bg-[#1818B3]"
                productTitle="WordPress Ideal"
                productMoto="For the Optimal Performance of eCommerce Sites with High Loads."
                price={
                  billingCycle === "monthly"
                    ? prices.monthly[2]
                    : billingCycle === "annually"
                    ? prices.annually[2]
                    : prices.triennially[2]
                }
                billingCycle={billingCycle}
                duration="mo"
                buyLink={`https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-ideal?billingcycle=${
                  billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                    ? "annually"
                    : "triennially"
                }`}
              >
                <div class="mt-8 space-y-8">
                  <ul class="space-y-4 mt-4">
                    <li class="flex items-center gap-3">
                      <img
                        src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c77a4fd-550b-4f9c-79a8-b2fbc57dd500/public"
                        loading="lazy"
                        width="20px"
                        alt="London Data Center"
                      />
                      <p>
                        <span class="font-semibold">London</span> Data Center
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <img
                        src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/19908e6a-fc74-4332-3bdb-72e46a212400/public"
                        loading="lazy"
                        width="20px"
                        alt="DA Control Panel"
                      />
                      <p>
                        <span class="font-semibold">DA</span> Control Panel
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <img
                        src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea151a49-dfdd-4ddb-581f-f216f1af5d00/public"
                        loading="lazy"
                        width="20px"
                        alt="Cloud based"
                      />
                      <p>
                        <span class="font-semibold">Cloud</span> based
                      </p>
                    </li>
                  </ul>
                  <div>
                    <h3 class="font-semibold">Top features</h3>
                    <ul class="space-y-4 mt-4">
                      <li>
                        <i class="bi bi-check2"></i> Free{" "}
                        <span class="font-medium">.com/.net/.org</span>
                        Domain
                      </li>
                      <li>
                        <i class="bi bi-check2"></i> Unlimited Websites
                      </li>
                      <li>
                        <i class="bi bi-check2"></i> 500% Faster Performance
                      </li>
                      <li>
                        <i class="bi bi-check2"></i> Unmetered Bandwidth &
                        Storage
                      </li>
                      <li>
                        <i class="bi bi-check2"></i> Unlimited Databases & Email
                        Accounts
                      </li>
                      <li>
                        <i class="bi bi-check2"></i> Unlimited Addon & Subdomain
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 class="font-semibold">Performance & Security</h3>
                    <ul class="space-y-4 mt-4">
                      <li>
                        <i class="bi bi-check2"></i> Let's Encrypt Certificate
                      </li>
                      <li>
                        <i class="bi bi-check2"></i> LiteSpeed Web Server
                      </li>
                      <li>
                        {" "}
                        <i class="bi bi-check2"></i> Imunify Malware Scans &
                        Protection
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 class="font-semibold">Utlilities & Tools</h3>
                    <ul class="space-y-4 mt-4">
                      <li>
                        <i class="bi bi-check2"></i> Daily Automated Backups
                      </li>
                      <li>
                        {" "}
                        <i class="bi bi-check2"></i> Softaculous Installer
                      </li>
                      <li>
                        {" "}
                        <i class="bi bi-check2"></i> Free Website Migration
                      </li>
                      <li>
                        {" "}
                        <i class="bi bi-check2"></i> WordPress Cache
                        Optimization
                      </li>
                      <li class="font-semibold">LVE RAM : 6 GB</li>
                      <li class="font-semibold">vCPU : 4</li>
                    </ul>
                  </div>
                </div>
              </EachPlanBest>
            </Slider>
          </SliderWrap>

          <div class="grid md:grid-cols-3 mt-16"></div>

          {/* <div class="w-5/6 mx-auto grid md:grid-cols-3 border md:divide-x divide-y md:divide-y-0 mt-8">
            <div class="p-4 md:p-8">
              <h2 class="text-lg font-medium">WordPress Basic</h2>
              <p class="mt-8 mb-5">
                A great way to get started for WordPress Newbies/Beginners.
              </p>
              <p class="font-bold font-['source_serif_pro'] flex items-center gap-3 text-5xl">
                <span class="text-xl">रू.</span>
                2,499
                <span class="text-xl font-[Poppins] font-normal"> /yr</span>
              </p>
              <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] px-2 w-fit">
                With a 3-yr term (30% savings)
              </p>
              <p class="mb-8 text-sm text-gray-500">
                Same Pricing when you renew
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-basic&billingcycle=triennially">
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              <div class="mt-8 space-y-8">
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c77a4fd-550b-4f9c-79a8-b2fbc57dd500/public"
                      loading="lazy"
                      width="20px"
                      alt="London Data Center"
                    />
                    <p>
                      <span class="font-semibold">London</span> Data Center
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/19908e6a-fc74-4332-3bdb-72e46a212400/public"
                      loading="lazy"
                      width="20px"
                      alt="DA Control Panel"
                    />
                    <p>
                      <span class="font-semibold">DA</span> Control Panel
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea151a49-dfdd-4ddb-581f-f216f1af5d00/public"
                      loading="lazy"
                      width="20px"
                      alt="Cloud based"
                    />
                    <p>
                      <span class="font-semibold">Cloud</span> based
                    </p>
                  </li>
                </ul>
                <div>
                  <h3 class="font-semibold">Top features</h3>
                  <ul class="space-y-4 mt-4">
                    <li>
                      <i class="bi bi-check2"></i> Single Website
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> 250% Faster Performance
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Unmetered Bandwidth & Storage
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Unlimited Databases & Email
                      Accounts
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="font-semibold">Performance & Security</h3>
                  <ul class="space-y-4 mt-4">
                    <li>
                      <i class="bi bi-check2"></i> Let's Encrypt Certificate
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> LiteSpeed Web Server
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Imunify Malware Scans &
                      Protection
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="font-semibold">Utlilities & Tools</h3>
                  <ul class="space-y-4 mt-4">
                    <li>
                      <i class="bi bi-check2"></i> Daily Automated Backups
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Softaculous Installer
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Free Website Migration
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> WordPress Cache Optimization
                    </li>
                    <li class="font-semibold">LVE RAM : 2 GB</li>
                    <li class="font-semibold">vCPU : 2</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="p-4 md:p-8">
              <h2 class="text-lg font-medium">WordPress Regular</h2>
              <p class="mt-8 mb-5">
                An economical, 3-Site plan with a Free Domain Registration.
              </p>
              <p class="font-bold font-['source_serif_pro'] flex items-center gap-3 text-5xl">
                <span class="text-xl">रू.</span>
                4,999
                <span class="text-xl font-[Poppins] font-normal"> /yr</span>
              </p>
              <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] px-2 w-fit">
                With a 3-yr term (30% savings)
              </p>
              <p class="mb-8 text-sm text-gray-500">
                Same Pricing when you renew
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-regular&billingcycle=triennially">
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              <div class="mt-8 space-y-8">
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c77a4fd-550b-4f9c-79a8-b2fbc57dd500/public"
                      loading="lazy"
                      width="20px"
                      alt="London Data Center"
                    />
                    <p>
                      <span class="font-semibold">London</span> Data Center
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/19908e6a-fc74-4332-3bdb-72e46a212400/public"
                      loading="lazy"
                      width="20px"
                      alt="DA Control Panel"
                    />
                    <p>
                      <span class="font-semibold">DA</span> Control Panel
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea151a49-dfdd-4ddb-581f-f216f1af5d00/public"
                      loading="lazy"
                      width="20px"
                      alt="Cloud based"
                    />
                    <p>
                      <span class="font-semibold">Cloud</span> based
                    </p>
                  </li>
                </ul>
                <div>
                  <h3 class="font-semibold">Top features</h3>
                  <ul class="space-y-4 mt-4">
                    <li>
                      <i class="bi bi-check2"></i> Free{" "}
                      <span class="font-semibold">.com</span> Domain
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Three Websites
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> 400% Faster Performance
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Unmetered Bandwidth & Storage
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Unlimited Databases & Email
                      Accounts
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="font-semibold">Performance & Security</h3>
                  <ul class="space-y-4 mt-4">
                    <li>
                      <i class="bi bi-check2"></i> Let's Encrypt Certificate
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> LiteSpeed Web Server
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Imunify Malware Scans &
                      Protection
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="font-semibold">Utlilities & Tools</h3>
                  <ul class="space-y-4 mt-4">
                    <li>
                      <i class="bi bi-check2"></i> Daily Automated Backups
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Softaculous Installer
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Free Website Migration
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> WordPress Cache Optimization
                    </li>
                    <li class="font-semibold">LVE RAM : 4 GB</li>
                    <li class="font-semibold">vCPU : 3</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="p-4 md:p-8">
              <h2 class="text-lg font-medium">WordPress Ideal</h2>
              <p class="mt-8 mb-5">
                For the Optimal Performance of eCommerce Sites with High Loads.
              </p>
              <p class="font-bold font-['source_serif_pro'] flex items-center gap-3 text-5xl">
                <span class="text-xl">रू.</span>
                9,999
                <span class="text-xl font-[Poppins] font-normal"> /yr*</span>
              </p>
              <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] px-2 w-fit">
                With a 3-yr term (30% savings)
              </p>
              <p class="mb-8 text-sm text-gray-500">
                Same Pricing when you renew
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-ideal&billingcycle=triennially">
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              <div class="mt-8 space-y-8">
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c77a4fd-550b-4f9c-79a8-b2fbc57dd500/public"
                      loading="lazy"
                      width="20px"
                      alt="London Data Center"
                    />
                    <p>
                      <span class="font-semibold">London</span> Data Center
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/19908e6a-fc74-4332-3bdb-72e46a212400/public"
                      loading="lazy"
                      width="20px"
                      alt="DA Control Panel"
                    />
                    <p>
                      <span class="font-semibold">DA</span> Control Panel
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea151a49-dfdd-4ddb-581f-f216f1af5d00/public"
                      loading="lazy"
                      width="20px"
                      alt="Cloud based"
                    />
                    <p>
                      <span class="font-semibold">Cloud</span> based
                    </p>
                  </li>
                </ul>
                <div>
                  <h3 class="font-semibold">Top features</h3>
                  <ul class="space-y-4 mt-4">
                    <li>
                      <i class="bi bi-check2"></i> Free{" "}
                      <span class="font-medium">.com/.net/.org</span>
                      Domain
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Unlimited Websites
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> 500% Faster Performance
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Unmetered Bandwidth & Storage
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Unlimited Databases & Email
                      Accounts
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> Unlimited Addon & Subdomain
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="font-semibold">Performance & Security</h3>
                  <ul class="space-y-4 mt-4">
                    <li>
                      <i class="bi bi-check2"></i> Let's Encrypt Certificate
                    </li>
                    <li>
                      <i class="bi bi-check2"></i> LiteSpeed Web Server
                    </li>
                    <li>
                      {" "}
                      <i class="bi bi-check2"></i> Imunify Malware Scans &
                      Protection
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 class="font-semibold">Utlilities & Tools</h3>
                  <ul class="space-y-4 mt-4">
                    <li>
                      <i class="bi bi-check2"></i> Daily Automated Backups
                    </li>
                    <li>
                      {" "}
                      <i class="bi bi-check2"></i> Softaculous Installer
                    </li>
                    <li>
                      {" "}
                      <i class="bi bi-check2"></i> Free Website Migration
                    </li>
                    <li>
                      {" "}
                      <i class="bi bi-check2"></i> WordPress Cache Optimization
                    </li>
                    <li class="font-semibold">LVE RAM : 6 GB</li>
                    <li class="font-semibold">vCPU : 4</li>
                  </ul>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </section>

      {/* <div class="mx-auto flex flex-col gap-4 items-center mt-10 container md:4/4 px-4">
        <p
          class={
            "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
            sourceserifprofont
          }
        >
          Compare Nest Nepal WordPress Cloud tech specs{" "}
          <span class="underline">
            {" "}
            <Link href="#comparison">here</Link>{" "}
          </span>
        </p>
        <p class="text-center mb-10 font-thin text-lg font-['source_serif_pro'] flex gap-1 flex-col sm:flex-row sm:items-center">
          For Cloud Hosting with cPanel Access{" "}
          <Link href="/cloud-hosting">
            <span class="underline">explore options here</span>
          </Link>
        </p>
      </div> */}
    </>
  );
}

export default HostingPlans;
