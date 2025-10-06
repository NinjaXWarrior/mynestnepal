"use client";

import React, { useEffect } from "react";
import { useState } from "react";
import { poppinsfont } from "@/components/font/poppins";
import whmcsData from "../../../../../data/whmcs.json";
import { useMemo } from "react";
import "./NewHero.css";
import { useRef } from "react";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";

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

  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const updatePageCount = () => {
      const pages = Math.ceil(container.scrollWidth / container.clientWidth);
      setPageCount(pages);
    };

    const handleScroll = () => {
      if (!container) return;
      const index = Math.round(container.scrollLeft / container.clientWidth);
      setActiveIndex(index);
    };

    updatePageCount();
    container.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updatePageCount);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updatePageCount);
    };
  }, []);

  const scrollToSlide = (index) => {
    if (ref.current) {
      const width = ref.current.clientWidth;
      ref.current.scrollTo({
        left: width * index,
        behavior: "smooth",
      });
    }
  };


  const ref = useRef(null);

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
      <section className="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
        <div className="container mx-auto">
          <div className="mx-auto flex flex-col gap-4 items-center">
            <h2
              className={
                "text-center font-[700] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your <span className="text-[#E9BC34]">Tomcat Hosting</span>{" "}
              plan !
            </h2>
            <h3
              className={
                "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-[700px] sm:mt-2 " +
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
          <div className="flex justify-center my-8 gap-4">
            {pageCount > 1 && (
              <div
                className="flex justify-center my-8 gap-4"
                role="tablist"
                aria-label="Hosting plan pages"
              >
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToSlide(i)}
                    aria-label={`Go to page ${i + 1}`}
                    aria-current={activeIndex === i ? "page" : undefined}
                    role="tab"
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
                    }`}
                  >
                    <span className="sr-only">
                      {activeIndex === i
                        ? `Current page, ${i + 1}`
                        : `Page ${i + 1}`}
                    </span>
                  </button>
                ))}
              </div>
            )}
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
              <div
                className="w-full h-full flex mx-auto overflow-x-scroll"
                ref={ref}
                style={{ scrollbarWidth: "none" }}
              >
                <EachPlans
                  height={"min-h-[750px]"}
                  border="border-[2px] border-[#e5e7eb]"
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
                  border="border-y-[2px] border-[#e5e7eb]"
                  height={"min-h-[750px]"}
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
                  border="border-[2px] border-[#e5e7eb]"
                  height={"min-h-[750px]"}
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
                  height={"min-h-[750px]"}
                  border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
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
              </div>
            )}
            {selectedRegion === "eu-us-amd" && (
              <div
                className="w-full h-full flex mx-auto overflow-x-scroll"
                ref={ref}
                style={{ scrollbarWidth: "none" }}
              >
                <EachPlans
                  height={"min-h-[750px]"}
                  border="border-[2px] border-[#e5e7eb]"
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
                  border="border-y-[2px] border-[#e5e7eb]"
                  height={"min-h-[750px]"}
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
                  border="border-[2px] border-[#e5e7eb]"
                  height={"min-h-[750px]"}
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
                  height={"min-h-[750px]"}
                  border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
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
              </div>
            )}
            {selectedRegion === "ap-amd" && (
              <div
                className="w-full h-full flex mx-auto overflow-x-scroll"
                ref={ref}
                style={{ scrollbarWidth: "none" }}
              >
                {" "}
                <EachPlans
                  height={"min-h-[750px]"}
                  border="border-[2px] border-[#e5e7eb]"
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
                  border="border-y-[2px] border-[#e5e7eb]"
                  height={"min-h-[750px]"}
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
                  border="border-[2px] border-[#e5e7eb]"
                  height={"min-h-[750px]"}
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
                  height={"min-h-[750px]"}
                  border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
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
              </div>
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
