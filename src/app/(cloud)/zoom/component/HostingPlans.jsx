"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { schoolbellFont } from "@/components/font/schoolbell";
import EachPlans from "@/components/reusables/universal/EachPlans";
import onWheelSlider from "@/lib/plansScroll";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useMemo, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import styled from "styled-components";
import whmcsData from "../../../../../data/whmcs.json";

function HostingPlans() {
  const searchParams = useSearchParams();
  let plans = searchParams.get("plans");
  // const refFrom = searchParams.get("offer");
  const refFrom = "none";

  const activeOffer = "nestraksha";

  const [billingCycle, setBillingCycle] = React.useState("annually");

  const [updatedPrices, setUpdatedPrices] = React.useState({
    "zoom-pro": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "zoom-business": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "500-user-addon": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "1000-user-addon": {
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
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    adaptiveHeight: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1140,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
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
      margin-top: 4.5rem !important;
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
        if (item.slug === "zoom-pro") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoom-pro": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "zoom-business") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "zoom-business": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "500-user-addon") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "500-user-addon": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "1000-user-addon") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "1000-user-addon": {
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
      <section class="mt-16" id="plans">
        <div class="container">
          <div class="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              class={
                "text-center font-[700] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your <span className="text-[#008DFF]">Zoom</span> plan !
            </h2>
            <h3
              class={
                "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-[700px] sm:mt-2 " +
                poppinsfont
              }
            >
              Tailored Plans to Elevate and Empower Every Aspect of Your Online
              Presence.
            </h3>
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
                  featured={true}
                  productTitle="Zoom Pro"
                  productMoto="Enhance collaboration and productivity with Zoom Pro."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["zoom-pro"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["zoom-pro"].annually
                      : updatedPrices["zoom-pro"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/zoom/zoom-pro?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={"Min. 5 Users or Large Meetings Required*"}
                >
                  {zoomPro?.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      {item.divider ? (
                        <div className="min-h-[1px] w-full bg-gray-200"></div>
                      ) : (
                        <li className="flex items-center justify-start gap-1">
                          <Check
                            size={18}
                            color="#00A871"
                            strokeWidth={2}
                            className="min-h-[18px] min-w-[18px]"
                          />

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
                  productTitle="Zoom Business"
                  productMoto="Transform team communication & collaboration with Zoom Business."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["zoom-business"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["zoom-business"].annually
                      : updatedPrices["zoom-business"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/zoom/zoom-business?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={"Min. 10 Users Required*"}
                >
                  {zoomBusiness?.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      {item.divider ? (
                        <div className="min-h-[1px] w-full bg-gray-200"></div>
                      ) : (
                        <li className="flex items-center justify-start gap-1">
                          <Check
                            size={18}
                            color="#00A871"
                            strokeWidth={2}
                            className="min-h-[18px] min-w-[18px]"
                          />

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
                  productTitle="Large Meetings - 500 Participants"
                  productMoto="Host larger meetings with the Large Meetings add-on for up to 500 participants."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["500-user-addon"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["500-user-addon"].annually
                      : updatedPrices["500-user-addon"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/zoom/500-user-addon?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={"Zoom Pro or Business Required*"}
                >
                  {addon500?.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      {item.divider ? (
                        <div className="min-h-[1px] w-full bg-gray-200"></div>
                      ) : (
                        <li className="flex items-center justify-start gap-1">
                          <Check
                            size={18}
                            color="#00A871"
                            strokeWidth={2}
                            className="min-h-[18px] min-w-[18px]"
                          />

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
                  productTitle="Large Meetings - 1000 Participants"
                  productMoto="Expand your reach with the Large Meetings add-on for up to 1000 participants."
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["1000-user-addon"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["1000-user-addon"].annually
                      : updatedPrices["1000-user-addon"].triennially
                  }
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/zoom/1000-user-addon?billingcycle=${
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={"Zoom Pro or Business Required*"}
                >
                  {addon1000?.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      {item.divider ? (
                        <div className="min-h-[1px] w-full bg-gray-200"></div>
                      ) : (
                        <li className="flex items-center justify-start gap-1">
                          <Check
                            size={18}
                            color="#00A871"
                            strokeWidth={2}
                            className="min-h-[18px] min-w-[18px]"
                          />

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

export default HostingPlans;

const zoomPro = [
  {
    feature: "<b>Meetings</b> up to 30 hours per meeting",
    bg: "",
  },
  {
    feature: "<b>100 Participants</b> per meeting",
    bg: "",
  },
  {
    feature: "<b>AI Companion</b>",
    bg: "",
  },
  {
    feature: "<b>Cloud Storage</b> upto 5GB",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Docs",
    bg: "",
  },
  {
    feature: "<b>Unlimited videos</b> by Clips Plus",
    bg: "",
  },
  {
    feature: "<b>Mail and Calendar</b>",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Free premium apps</b> for 1 year (terms apply)",
    bg: "bg-[#BBFFAA]",
  },
];

const zoomBusiness = [
  {
    feature: "<b>Meetings</b> up to 30 hours per meeting",
    bg: "",
  },
  {
    feature: "<b>300 Participants</b> per meeting",
    bg: "",
  },
  {
    feature: "<b>AI Companion</b>",
    bg: "",
  },
  {
    feature: "<b>Cloud Storage</b> upto 5GB",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Docs",
    bg: "",
  },
  {
    feature: "<b> Unlimited videos</b> by Clips Plus",
    bg: "",
  },
  {
    feature: "<b>Mail and Calendar</b>",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Free premium apps</b> for 1 year (terms apply)",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Unlimited</b> Boards in Whiteboard",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Schedule Meetings</b> with Scheduler",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Extras</b> SSO, managed domains & more",
    bg: "bg-[#BBFFAA]",
  },
];

const addon500 = [
  {
    feature:
      "<b>Increase participant capacity</b> to support up to 500 live interactive participants",
    bg: "",
  },
  {
    feature: "<b>All participants</b> can share their audio, video, and screen",
    bg: "",
  },
];

const addon1000 = [
  {
    feature:
      "<b>Increase participant capacity</b> to support up to 1000 live interactive participants",
    bg: "",
  },
  {
    feature: "<b>All participants</b> can share their audio, video, and screen",
    bg: "",
  },
];
