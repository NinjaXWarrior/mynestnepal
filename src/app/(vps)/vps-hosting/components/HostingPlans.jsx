"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import EachPlans from "@/components/reusables/universal/EachPlans";
import onWheelSlider from "@/lib/plansScroll";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import styled from "styled-components";
import whmcsData from "../../../../../data/whmcs.json";
import "./NewHero.css";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = useState("annually");

  const [selectedRegion, setSelectedRegion] = useState("eu-intel");

  const [updatedPrices, setUpdatedPrices] = useState({
    "vps-2c-4g-eu-in": {
      annually: 0,
    },
    "vps-4c-8g-eu-in": {
      annually: 0,
    },
    "vps-8c-16g-eu-in": {
      annually: 0,
    },
    "vps-16c-32g-eu-in": {
      annually: 0,
    },
    "vps-4c-8g-eu-us-amd": {
      annually: 0,
    },
    "vps-8c-16g-eu-us-amd": {
      annually: 0,
    },
    "vps-16c-32g-eu-us-amd": {
      annually: 0,
    },
    "vps-4c-8g-ap-amd": {
      annually: 0,
    },
    "vps-8c-16g-ap-amd": {
      annually: 0,
    },
    "vps-16c-32g-ap-amd": {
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
        if (item.slug === "vps-2c-4g-eu-in") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-2c-4g-eu-in": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "vps-4c-8g-eu-in") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-4c-8g-eu-in": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "vps-8c-16g-eu-in") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-8c-16g-eu-in": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "vps-16c-32g-eu-in") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-16c-32g-eu-in": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "vps-4c-8g-eu-us-amd") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-4c-8g-eu-us-amd": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "vps-8c-16g-eu-us-amd") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-8c-16g-eu-us-amd": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "vps-16c-32g-eu-us-amd") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-16c-32g-eu-us-amd": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "vps-4c-8g-ap-amd") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-4c-8g-ap-amd": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "vps-8c-16g-ap-amd") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-8c-16g-ap-amd": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "vps-16c-32g-ap-amd") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-16c-32g-ap-amd": {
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
      <section class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-[700] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your{" "}
              <span className="int-vps-text-gradient">International VPS</span>{" "}
              plan !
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

          <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
            <div
              className={
                "flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  selectedRegion === "eu-intel"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] font-[500]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] font-[500]"
                }
                onClick={() => setSelectedRegion("eu-intel")}
              >
                Europe (Intel)
              </div>
              <div
                className={
                  selectedRegion === "eu-us-amd"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] font-[500]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] font-[500]"
                }
                onClick={() => setSelectedRegion("eu-us-amd")}
              >
                Europe/US (AMD)
              </div>
              <div
                className={
                  selectedRegion === "ap-amd"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] font-[500]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] font-[500]"
                }
                onClick={() => setSelectedRegion("ap-amd")}
              >
                Asia (AMD)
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
            {selectedRegion === "eu-intel" && (
              <SliderWrap onWheel={(e) => onWheelSlider(e, ref)}>
                <Slider {...settings} ref={ref}>
                  <EachPlans
                    productTitle="2C / 4G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-2c-4g-eu-in"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-2c-4g-eu-in?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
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
                    featured={true}
                    productTitle="4C / 8G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-4c-8g-eu-in"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-4c-8g-eu-in?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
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
                  <EachPlans
                    productTitle="8C / 16G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-8c-16g-eu-in"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-8c-16g-eu-in?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
                  >
                    {c8g16?.map((item, index) => (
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
                    productTitle="16C / 32G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-16c-32g-eu-in"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-eu-region-intel/vps-16c-32g-eu-in?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
                  >
                    {c16g32?.map((item, index) => (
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
            )}
            {selectedRegion === "eu-us-amd" && (
              <SliderWrap onWheel={(e) => onWheelSlider(e, ref)}>
                <Slider {...settings} ref={ref}>
                  <EachPlans
                    productTitle="2C / 4G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={"XXX"}
                    billingCycle={billingCycle}
                    buyLink={`#`}
                    duration="mo"
                    buttonName={"Out of Stock"}
                    savings={"with a 1-yr term"}
                    renews={"Renews at $XXX/mo"}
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
                    productTitle="4C / 8G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-4c-8g-eu-us-amd"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-eu-us-region-amd/vps-4c-8g-eu-us-amd?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
                  >
                    {c4g8euusamd?.map((item, index) => (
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
                    featured={true}
                    productTitle="8C / 16G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-8c-16g-eu-us-amd"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-eu-us-region-amd/vps-8c-16g-eu-us-amd?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
                  >
                    {c8g16euusamd?.map((item, index) => (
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
                    productTitle="16C / 32G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-16c-32g-eu-us-amd"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-eu-us-region-amd/vps-16c-32g-eu-us-amd?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
                  >
                    {c16g32euusamd?.map((item, index) => (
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
            )}
            {selectedRegion === "ap-amd" && (
              <SliderWrap onWheel={(e) => onWheelSlider(e, ref)}>
                <Slider {...settings} ref={ref}>
                  <EachPlans
                    productTitle="2C / 4G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={"XXX"}
                    billingCycle={billingCycle}
                    buyLink={`#`}
                    duration="mo"
                    buttonName={"Out of Stock"}
                    savings={"with a 1-yr term"}
                    renews={"Renews at $XXX/mo"}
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
                    productTitle="4C / 8G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-4c-8g-ap-amd"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-ap-region-amd/vps-4c-8g-ap-amd?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
                  >
                    {c4g8euusamd?.map((item, index) => (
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
                    featured={true}
                    productTitle="8C / 16G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-8c-16g-ap-amd"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-ap-region-amd/vps-8c-16g-ap-amd?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
                  >
                    {c8g16euusamd?.map((item, index) => (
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
                    productTitle="16C / 32G"
                    productMoto="Affordable web hosting for individuals and small businesses."
                    price={updatedPrices["vps-16c-32g-ap-amd"].annually}
                    billingCycle={billingCycle}
                    buyLink={`https://myaccount.nestwebhost.com/store/vps-ap-region-amd/vps-16c-32g-ap-amd?billingcycle=annually`}
                    duration="mo"
                    buttonName={"Buy Now"}
                    savings={"with a 1-yr term"}
                  >
                    {c16g32euusamd?.map((item, index) => (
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
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;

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
    feature: "<b>VPS</b> Management Interface",
    bg: "",
  },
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
    feature: "<b>VPS</b> Management Interface",
    bg: "",
  },
];

const c8g16 = [
  {
    feature: "<b>8</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>16 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>160 GB</b> nvme-SSD",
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
    feature: "<b>VPS</b> Management Interface",
    bg: "",
  },
];

const c16g32 = [
  {
    feature: "<b>16</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>32 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>320 GB</b> nvme-SSD",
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
    feature: "<b>VPS</b> Management Interface",
    bg: "",
  },
];

const c4g8euusamd = [
  {
    feature: "<b>4</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>8 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>160 GB</b> nvme-SSD",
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
    feature: "<b>VPS</b> Management Interface",
    bg: "",
  },
];

const c8g16euusamd = [
  {
    feature: "<b>8</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>16 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>240 GB</b> nvme-SSD",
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
    feature: "<b>VPS</b> Management Interface",
    bg: "",
  },
];

const c16g32euusamd = [
  {
    feature: "<b>16</b> vCPU",
    bg: "",
  },
  {
    feature: "<b>32 GB</b> RAM",
    bg: "",
  },
  {
    feature: "<b>360 GB</b> nvme-SSD",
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
    feature: "<b>VPS</b> Management Interface",
    bg: "",
  },
];
