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
              {/* <!-- web essential plan starts here --> */}
              <EachPlan
                bgColor="bg-white"
                productTitle="WordPress Basic"
                productMoto="A great way to get started for WordPress Newbies/Beginners."
                price={billingCycle ? "2,499" : "2,999"}
                duration={billingCycle ? "yr" : "mo"}
                buyLink={
                  billingCycle
                    ? "https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-basic&billingcycle=annually"
                    : "https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-basic&billingcycle=annually"
                }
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
                price={billingCycle ? "2,499" : "2,999"}
                duration={billingCycle ? "yr" : "mo"}
                buyLink={
                  billingCycle
                    ? "https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-regular?billingcycle=annually"
                    : "https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-regular?billingcycle=annually"
                }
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
                price={billingCycle ? "2,499" : "2,999"}
                duration={billingCycle ? "yr" : "mo"}
                buyLink={
                  billingCycle
                    ? "https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-ideal?billingcycle=annually"
                    : "https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-ideal?billingcycle=annually"
                }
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
