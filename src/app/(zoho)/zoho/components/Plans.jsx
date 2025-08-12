"use client";

import Slider from "react-slick";
import styled from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useState, useRef, useMemo } from "react";

import whmcsData from "../../../../../data/whmcs.json";
import onWheelSlider from "@/lib/plansScroll";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { poppinsfont } from "@/components/font/poppins";
import { Check } from "lucide-react";
import { dmsansfont } from "@/components/font/dmsans";
import { cn } from "@/lib/utils";
import Image from "next/image";

function Plans() {
  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "mail-lite-5": {
      annually: 0,
    },
    "mail-lite-10": {
      annually: 0,
    },
    "zoho-workplace-standard": {
      annually: 0,
    },
    "zoho-workplace-professional": {
      annually: 0,
    },
  });

  var settings = {
    dots: true,
    dotsClass: "custom-dots",
    infinite: false,
    speed: 500,
    slidesToShow: 4,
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
          .slick-slide > div:first-child {
            height: 100% !important;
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
        if (item.slug === "zoho-mail-lite") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-lite-5": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "mail-lite-10-gb") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-lite-10": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "zoho-workplace-standard") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-workplace-standard": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "zoho-workplace-professional") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoho-workplace-professional": {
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
        class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden"
        id="plans"
      >
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              class={
                "text-center font-[700] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:leading-[44px] sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Get <span className="zohows-text-gradient">Zoho Workplace</span>{" "}
              with Nest Nepal
            </h2>
            <h3
              class={
                "text-center text-[#424B57] font-normal text-sm sm:text-base leading-6 md:text-lg max-w-[700px] sm:mt-2 " +
                poppinsfont
              }
            >
              Tailored Plans to Elevate and Empower Every Aspect of Your Online
              Presence.
            </h3>
          </div>
          <div className="w-full pb-10 md:pb-0 relative"></div>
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
                <EachPlans
                  productTitle="Mail Lite - 5 GB"
                  productMoto="Upgrade to Zoho Mail's 5GB package for a professional email solution that's both personalized and cost-effective solution."
                  renewOption={"same"}
                  price={updatedPrices["mail-lite-5"].annually}
                  billingCycle={billingCycle}
                  buyLink="https://myaccount.nestwebhost.com/store/zoho-mail/zoho-mail-lite?billingcycle=annually"
                  duration="user/mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (25% savings)"
                      : ""
                  }
                >
                  <>
                    {mailLite5?.map((item, index) => (
                      <ul key={index} className="space-y-1 mt-4">
                        {item.divider ? (
                          <div className="min-h-[1px] w-full bg-gray-200"></div>
                        ) : (
                          <li className="flex items-center justify-start gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />

                            <div
                              className={cn(item.bg, "text-sm", dmsansfont)}
                              dangerouslySetInnerHTML={{
                                __html: item.feature,
                              }}
                            ></div>
                          </li>
                        )}
                      </ul>
                    ))}
                  </>
                </EachPlans>
                <EachPlans
                  productTitle="Mail Lite - 10 GB"
                  productMoto="Store 10GB per user and keep your team's email flowing smoothly. Zoho Mail helps you collaborate and get work done faster."
                  renewOption={"same"}
                  price={updatedPrices["mail-lite-10"].annually}
                  billingCycle={billingCycle}
                  buyLink="https://myaccount.nestwebhost.com/store/zoho-mail/mail-lite-10-gb?billingcycle=annually"
                  duration="user/mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (25% savings)"
                      : ""
                  }
                >
                  <>
                    {mailLite10?.map((item, index) => (
                      <ul key={index} className="space-y-1 mt-4">
                        {item.divider ? (
                          <div className="min-h-[1px] w-full bg-gray-200"></div>
                        ) : (
                          <li className="flex items-center justify-start gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />

                            <div
                              className={cn(item.bg, "text-sm", dmsansfont)}
                              dangerouslySetInnerHTML={{
                                __html: item.feature,
                              }}
                            ></div>
                          </li>
                        )}
                      </ul>
                    ))}
                  </>
                </EachPlans>
                <EachPlans
                  productTitle="Workplace Standard"
                  productMoto="Get the right set of tools for your growing online business for increased productivity & performance."
                  featured={true}
                  renewOption={"same"}
                  price={updatedPrices["zoho-workplace-standard"].annually}
                  billingCycle={billingCycle}
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/zoho-workplace-standard"
                  duration="user/mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (25% savings)"
                      : ""
                  }
                >
                  <div className={cn(dmsansfont)}>
                    <div class="mt-4 space-y-6">
                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zmic.png"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho Mail
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                30 GB Mail&nbsp;
                              </span>
                              storage per user
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                Multi-domain hosting&nbsp;
                              </span>
                              & email routing
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                500 MB attachments,&nbsp;
                              </span>
                              email & folder sharing
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                Streams collaboration&nbsp;
                              </span>
                              & offline access
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">IMAP/POP,&nbsp;</span>
                              Exchange ActiveSync, mobile apps
                            </p>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zwsic.avif"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho WorkDrive
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">10 GB&nbsp;</span>
                              file upload, team folders, secure sharing
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                Encryption&nbsp;
                              </span>
                              , admin dashboard, desktop & mobile access
                            </p>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zosic.png"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho Office Suite
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                {" "}
                                Writer, Sheet&nbsp;
                              </span>
                              & Show with unlimited files
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">Up to 50&nbsp;</span>
                              collaborators per document
                            </p>
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zcic.avif"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho Cliq
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                {" "}
                                Unlimited messages,&nbsp;
                              </span>
                              100GB storage, 100 users per channel
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                Screen sharing,&nbsp;
                              </span>
                              SSO, reports, remote work tools
                            </p>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zmtic.png"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho Meeting
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                {" "}
                                Video calls (10 participants),&nbsp;
                              </span>
                              screen sharing, cloud storage
                            </p>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zvic.png"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho Vault
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                {" "}
                                Secure password storage,&nbsp;
                              </span>
                              sharing & passwordless login
                            </p>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </EachPlans>
                <EachPlans
                  productTitle="Workplace Professional"
                  productMoto="Use intelligent, cloud-based apps to collaborate and manage your team for boosted productivity."
                  renewOption={"same"}
                  price={updatedPrices["zoho-workplace-professional"].annually}
                  billingCycle={billingCycle}
                  buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/zoho-workplace-professional"
                  duration="user/mo"
                  buttonName={"Buy Now"}
                  savings={
                    billingCycle === "monthly"
                      ? "with a 1-mo term (No Savings)"
                      : billingCycle === "annually"
                      ? "with a 1-yr term (25% savings)"
                      : ""
                  }
                >
                  <div className={cn(dmsansfont)}>
                    <div class="mt-4 space-y-6">
                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zmic.png"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho Mail
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                100 GB Mail&nbsp;
                              </span>
                              storage per user
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                1 GB attachments,&nbsp;
                              </span>
                              email & folder sharing
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">Retention&nbsp;</span>
                              & eDiscovery, with whitelabeling and S/MIME
                            </p>
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zmtic.png"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho Meeting
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                {" "}
                                Video calls (100 participants),&nbsp;
                              </span>
                              screen sharing, cloud storage
                            </p>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zcic.png"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho Connect
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                {" "}
                                Unlimited groups,&nbsp;
                              </span>
                              forums, and task management
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                {" "}
                                Custom apps &&nbsp;
                              </span>
                              external user access
                            </p>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h3 class="font-semibold flex items-center justify-start gap-2">
                          <Image
                            src={"/images/optimized/zoho/zcic.avif"}
                            width={18}
                            height={18}
                            alt="Mail"
                          />
                          Zoho Cliq
                        </h3>
                        <ul class="space-y-4 mt-3">
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                {" "}
                                Unlimited messages,&nbsp;
                              </span>
                              100GB storage, 20,000 users per channel
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                Rebranding, custom roles,&nbsp;
                              </span>
                              team security policies
                            </p>
                          </li>
                          <li class="flex items-center gap-1">
                            <Check size={18} color="#00A871" strokeWidth={2} />
                            <p class="text-sm">
                              <span class="font-semibold">
                                Guest chat,&nbsp;
                              </span>
                              bulk team import, IP restrictions
                            </p>
                          </li>
                        </ul>
                      </div>
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                      <div className="font-[700] bg-[#BBFFAA] w-fit px-2 py-0.5 text-[14px]">
                        + Everything in Standard
                      </div>
                    </div>
                  </div>
                </EachPlans>
              </Slider>
            </SliderWrap>
          </div>
        </div>
      </section>
    </>
  );
}

export default Plans;

const mailLite5 = [
  {
    feature: "<b>5 GB</b> Mail Storage per user",
    bg: "",
  },
  {
    feature: "<b>Email</b> Routing",
    bg: "",
  },
  {
    feature: "<b>Email and Folder</b> Sharing",
    bg: "",
  },
  {
    feature: "<b>Streams</b> - Collaboration Tool",
    bg: "",
  },
  {
    feature: "<b>Offline</b> Access",
    bg: "",
  },
  {
    feature: "<b>Email</b> Recall",
    bg: "",
  },
  {
    feature: "<b>eWidget</b> and Developer Space",
    bg: "",
  },
  {
    feature: "<b>Tasks, Notes</b> and Bookmarks",
    bg: "",
  },

  {
    feature: "<b>Huge Attachments</b> up to 250 MB",
    bg: "",
  },
  {
    feature: "<b>Exchange</b> ActiveSync",
    bg: "",
  },
  {
    feature: "<b>Mobile Apps</b> for iOS and Android",
    bg: "",
  },
  {
    feature: "<b>Shared</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Group</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Appointment</b> Scheduling",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> Sync",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> on Mobile",
    bg: "",
  },
  {
    feature: "<b>Resource</b> Booking",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>Email Hosting</b> for Multiple Domains",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>IMAP/POP/SMTP</b> Access in Email Clients",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>SecurePass</b> Email",
    bg: "bg-[#BBFFAA]",
  },
];

const mailLite10 = [
  {
    feature: "<b>10 GB</b> Mail Storage per user",
    bg: "",
  },
  {
    feature: "<b>Email</b> Routing",
    bg: "",
  },
  {
    feature: "<b>Email and Folder</b> Sharing",
    bg: "",
  },
  {
    feature: "<b>Streams</b> - Collaboration Tool",
    bg: "",
  },
  {
    feature: "<b>Offline</b> Access",
    bg: "",
  },
  {
    feature: "<b>Email</b> Recall",
    bg: "",
  },
  {
    feature: "<b>eWidget</b> and Developer Space",
    bg: "",
  },
  {
    feature: "<b>Tasks, Notes</b> and Bookmarks",
    bg: "",
  },

  {
    feature: "<b>Huge Attachments</b> up to 250 MB",
    bg: "",
  },
  {
    feature: "<b>Exchange</b> ActiveSync",
    bg: "",
  },
  {
    feature: "<b>Mobile Apps</b> for iOS and Android",
    bg: "",
  },
  {
    feature: "<b>Shared</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Group</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Appointment</b> Scheduling",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> Sync",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> on Mobile",
    bg: "",
  },
  {
    feature: "<b>Resource</b> Booking",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>Email Hosting</b> for Multiple Domains",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>IMAP/POP/SMTP</b> Access in Email Clients",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>SecurePass</b> Email",
    bg: "bg-[#BBFFAA]",
  },
];
