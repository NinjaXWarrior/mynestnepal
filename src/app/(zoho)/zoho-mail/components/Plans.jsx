"use client";

import Slider from "react-slick";
import styled from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useState, useRef, useMemo } from "react";

import whmcsData from "../../../../../data/whmcs.json";
import onWheelSlider from "@/lib/plansScroll";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";

function Plans() {
  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "mail-lite-5": {
      annually: 0,
    },
    "mail-lite-10": {
      annually: 0,
    },
    "mail-premium": {
      annually: 0,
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
        } else if (item.slug === "zoho-mail-premium") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-premium": {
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
                "text-center font-[700] sm:leading-[44px] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Get <span className="text-[#2E6BC3]">Zoho Mail</span> with Nest
              Nepal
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
                <EachPlans
                  productTitle="Mail Lite - 5 GB"
                  productMoto="Upgrade to Zoho Mail's 5GB package for a professional email solution that's both personalized and cost-effective solution."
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
                </EachPlans>
                <EachPlans
                  productTitle="Mail Lite - 10 GB"
                  productMoto="Store 10GB per user and keep your team's email flowing smoothly. Zoho Mail helps you collaborate and get work done faster."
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
                </EachPlans>
                <EachPlans
                  productTitle="Mail Premium - 50 GB"
                  productMoto="Unlock next-level teamwork with Zoho and collaborate in real-time, automate tasks, and boost productivity - all within the Zoho suite."
                  price={updatedPrices["mail-premium"].annually}
                  billingCycle={billingCycle}
                  buyLink="https://myaccount.nestwebhost.com/store/zoho-mail/zoho-mail-premium?billingcycle=annually"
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
                  {mailPremium?.map((item, index) => (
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

const mailPremium = [
  {
    feature: "<b>Email Hosting</b> for Multiple Domains",
    bg: "",
  },
  {
    feature: "<b>Domain</b> Aliases",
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
    feature: "<b>SecurePass</b> Email",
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
    feature: "<b>IMAP/POP</b> Access in Email Clients",
    bg: "",
  },
  {
    feature: "<b>Huge Attachments</b> up to 1 GB",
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
    feature: "<b>Archival</b> and eDiscovery",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Email Backup</b> and Restoration",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>White</b> Labeling",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>S-MIME</b>",
    bg: "bg-[#BBFFAA]",
  },
];
