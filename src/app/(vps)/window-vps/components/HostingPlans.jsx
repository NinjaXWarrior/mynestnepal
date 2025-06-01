"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import EachPlans from "@/components/reusables/universal/EachPlans";
import onWheelSlider from "@/lib/plansScroll";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import React, { useMemo, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import styled from "styled-components";
import whmcsData from "../../../../../data/whmcs.json";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = React.useState("annually");

  const [updatedPrices, setUpdatedPrices] = React.useState({
    "np-1c-2g": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-2c-4g": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-3c-6g": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "np-4c-8g": {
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
        if (item.slug === "np-1c-2g") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-1c-2g": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-2c-4g") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-2c-4g": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-3c-6g") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-3c-6g": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "np-4c-8g") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-4c-8g": {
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
                "text-center font-[700] sm:font-bold text-[22px] smleading-[44px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your <span className="text-gradient">Windows VPS</span> plan
              !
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
                  productTitle="1C / 2G"
                  productMoto="Affordable web hosting for individuals and small businesses."
                  price={updatedPrices["np-1c-2g"].annually}
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-1c-2g?billingcycle=annually`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={"with a 1-yr term (No Savings)"}
                >
                  {c1g2?.map((item, index) => (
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
                  productTitle="2C / 4G"
                  productMoto="Enhanced rich-features for growing businesses and organizations."
                  price={updatedPrices["np-2c-4g"].annually}
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-2c-4g?billingcycle=annually`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={"with a 1-yr term (No Savings)"}
                >
                  {c2g4?.map((item, index) => (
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
                  productTitle="3C / 6G"
                  productMoto="Advanced tools for ambitious entrepreneurs for their success."
                  featured={true}
                  price={updatedPrices["np-3c-6g"].annually}
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-3c-6g?billingcycle=annually`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={"with a 1-yr term (No Savings)"}
                >
                  {c3g6?.map((item, index) => (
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
                  productTitle="4C / 8G"
                  productMoto="Unparalleled performance and unlimited resources for power users."
                  price={updatedPrices["np-4c-8g"].annually}
                  billingCycle={billingCycle}
                  buyLink={`https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/np-4c-8g?billingcycle=annually`}
                  duration="mo"
                  buttonName={"Buy Now"}
                  savings={"with a 1-yr term (No Savings)"}
                >
                  {c4g8?.map((item, index) => (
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

export default HostingPlans;

const c1g2 = [
  {
    feature: "<b>1</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>2 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>20 GB</b> nvme-SSD",
    bg: "",
  },
  {
    feature: "<b>20 TB</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>1 Dedicated</b> IP",
    bg: "",
  },
  {
    feature: "<b>1 GBPS</b> Network",
    bg: "",
  },
  {
    feature: "<b>Full</b> Root Access",
    bg: "",
  },
  {
    feature: "<b>Linux</b> Operating Systems",
    bg: "",
  },
  {
    feature: "<b>Windows</b> Operating Systems (Optional)",
    bg: "",
  }
];

const c2g4 = [
  {
    feature: "<b>2</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>4 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>40 GB</b> nvme-SSD",
    bg: "",
  },
  {
    feature: "<b>20 TB</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>1 Dedicated</b> IP",
    bg: "",
  },
  {
    feature: "<b>1 GBPS</b> Network",
    bg: "",
  },
  {
    feature: "<b>Full</b> Root Access",
    bg: "",
  },
  {
    feature: "<b>Linux</b> Operating Systems",
    bg: "",
  },
  {
    feature: "<b>Windows</b> Operating Systems (Optional)",
    bg: "",
  }
];

const c3g6 = [
  {
    feature: "<b>3</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>6 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>60 GB</b> nvme-SSD",
    bg: "",
  },
  {
    feature: "<b>20 TB</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>1 Dedicated</b> IP",
    bg: "",
  },
  {
    feature: "<b>1 GBPS</b> Network",
    bg: "",
  },
  {
    feature: "<b>Full</b> Root Access",
    bg: "",
  },
  {
    feature: "<b>Linux</b> Operating Systems",
    bg: "",
  },
  {
    feature: "<b>Windows</b> Operating Systems (Optional)",
    bg: "",
  }
];

const c4g8 = [
  {
    feature: "<b>4</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>8 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>80 GB</b> nvme-SSD",
    bg: "",
  },
  {
    feature: "<b>20 TB</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>1 Dedicated</b> IP",
    bg: "",
  },
  {
    feature: "<b>1 GBPS</b> Network",
    bg: "",
  },
  {
    feature: "<b>Full</b> Root Access",
    bg: "",
  },
  {
    feature: "<b>Linux</b> Operating Systems",
    bg: "",
  },
  {
    feature: "<b>Windows</b> Operating Systems (Optional)",
    bg: "",
  }
];
