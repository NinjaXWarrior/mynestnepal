"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
import EachPlan from "@/components/reusables/universal/eachPlan";
import EachPlanBest from "@/components/reusables/universal/eachPlanBest";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { poppinsfont } from "@/components/font/poppins";
import { useState } from "react";
import Image from "next/image";
import onWheelSlider from "@/lib/plansScroll";
import { useMemo } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import { useSearchParams } from "next/navigation";
import EachPlans from "@/components/reusables/universal/EachPlans";

function HostingPlans() {
  const searchParams = useSearchParams();
  const refFrom = searchParams.get("offer");

  // const refFrom = "none";

  const activeOffer = "nestraksha";

  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    basic: {
      annually: 0,
      biennially: 0,
      triennially: 0,
    },
    starter: {
      annually: 0,
      biennially: 0,
      triennially: 0,
    },
    extreme: {
      annually: 0,
      biennially: 0,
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
        breakpoint: 1024,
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
        if (item.slug === "basic") {
          setUpdatedPrices((prev) => ({
            ...prev,
            basic: {
              annually: item.pricing.NPR.annually,
              biennially: item.pricing.NPR.biennially,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "starter") {
          setUpdatedPrices((prev) => ({
            ...prev,
            starter: {
              annually: item.pricing.NPR.annually,
              biennially: item.pricing.NPR.biennially,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "extreme") {
          setUpdatedPrices((prev) => ({
            ...prev,
            extreme: {
              annually: item.pricing.NPR.annually,
              biennially: item.pricing.NPR.biennially,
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
      <section class="px-6  mt-16 flex justify-between items-start" id="plans">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-bold text-4xl md:text-5xl flex gap-4 flex-col sm:flex-row sm:items-center mb-9 md:mb-0 " +
                sourceserifprofont
              }
            >
              Choose Your{" "}
              <span className="text-primaryBlue">E-commerce Hosting</span> Plan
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
                {/* <!-- web essential plan starts here --> */}
                <EachPlans
                  planTitle="Basic Plan"
                  planBg="bg-gradient-to-l from-[#363698] to-[#6262B5]"
                  priceColor="text-[#212121]"
                  border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Basic"
                  productMoto="For Multiple Websites & better SEO Optimizations"
                  price={
                    billingCycle === "annually"
                      ? updatedPrices.basic.annually
                      : billingCycle === "biennially"
                      ? updatedPrices.basic.biennially
                      : updatedPrices.basic.triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/store/dedicated-hosting/basic${
                    refFrom ? "?promocode=" + refFrom.toUpperCase() : ""
                  }`}
                >
                  {basic.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      <h3 className={`${item?.bgColor} font-semibold w-fit `}>
                        {item?.title}
                      </h3>
                      {item?.description?.map((desc, descIndex) => (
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
                <EachPlans
                  planTitle="Best Selling"
                  planBg="bg-gradient-to-r from-[#499636] to-[#1E9001]"
                  priceColor="text-primaryBlue"
                  border=" shadow-[0_3px_10px_rgb(0,0,0,0.2)] border-[#1818B3] "
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Extreme"
                  productMoto="Designed for NGO's, INGO's or Governmental Sites"
                  price={
                    billingCycle === "annually"
                      ? updatedPrices.extreme.annually
                      : billingCycle === "biennially"
                      ? updatedPrices.extreme.biennially
                      : updatedPrices.extreme.triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/store/dedicated-hosting/extreme${
                    refFrom ? "?promocode=" + refFrom.toUpperCase() : ""
                  }`}
                >
                  {extreme.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      <h3 className={`font-semibold ${item?.bgColor} w-fit`}>
                        {item?.title}
                      </h3>
                      {item?.description?.map((desc, descIndex) => (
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
                <EachPlans
                  planTitle="Basic Standard"
                  planBg="bg-gradient-to-l from-[#4545D6] to-[#3B3BD0]"
                  priceColor="text-[#212121]"
                  border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Starter"
                  productMoto="For Multiple Websites & better SEO Optimizations"
                  price={
                    billingCycle === "annually"
                      ? updatedPrices.starter.annually
                      : billingCycle === "biennially"
                      ? updatedPrices.starter.biennially
                      : updatedPrices.starter.triennially
                  }
                  billingCycle={billingCycle}
                  duration="mo"
                  buyLink={`https://myaccount.nestwebhost.com/store/dedicated-hosting/starter${
                    refFrom ? "?promocode=" + refFrom.toUpperCase() : ""
                  }`}
                >
                  {starter.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      <h3 className={`font-semibold ${item?.bgColor} w-fit`}>
                        {item?.title}
                      </h3>
                      {item?.description?.map((desc, descIndex) => (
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

// array
const basic = [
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
        title: "2",
        subtitle: "Cloud Backups Per Day",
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
    title: "Free",
    description: [
      {
        title: "Free (or Paid)* ",
        subtitle: "SSL Certificate",
        icon: "/images/svgicons/i2.svg",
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
      {
        title: "Free .com",
        subtitle: "Domain",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },

  {
    title: "Others",
    description: [
      {
        title: "WordPress",
        subtitle: "Cache Optimization",
        icon: "/images/svgicons/i3.svg",
      },

      {
        title: "1",
        subtitle: "Website",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title:"",
        subtitle:"Softaculous Installer",
        icon:"/images/ecom/Softaculous.png"
      }
    ],
  },
  {
    title: "Dedicated vCPU: 2 Cores",
    bgColor: "bg-[#FFEEA9]",
  },
  {
    title: "Dedicated LVE RAM: 2 GB",
  },
];

const starter = [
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
        title: "2",
        subtitle: "Cloud Backups Per Day",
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
    title: "Free",
    description: [
      {
        title: "Free (or Paid)* ",
        subtitle: "SSL Certificate",
        icon: "/images/svgicons/i2.svg",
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
      {
        title: "Free",
        subtitle: "Domain",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },

  {
    title: "Others",
    description: [
      {
        title: "WordPress",
        subtitle: "Cache Optimization",
        icon: "/images/svgicons/i3.svg",
      },

      {
        title: "1",
        subtitle: "Website",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title:"",
        subtitle:"Softaculous Installer",
        icon:"/images/ecom/Softaculous.png"
      }
    ],
  },
  {
    title: "Dedicated vCPU: 2 Cores",
    bgColor: "bg-[#FFEEA9]",
  },
  {
    title: "Dedicated LVE RAM: 2 GB",
  },
];

const extreme = [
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
        title: "4",
        subtitle: "Cloud Backups Per Day",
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
    title: "Free",
    description: [
      {
        title: "Free (or Paid)* ",
        subtitle: "SSL Certificate",
        icon: "/images/svgicons/i2.svg",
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
      {
        title: "Free .com/.NET/.ORG",
        subtitle: "Domain",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },

  {
    title: "Others",
    description: [
      {
        title: "WordPress",
        subtitle: "Cache Optimization",
        icon: "/images/svgicons/i3.svg",
      },

      {
        title: "5",
        subtitle: "Website",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title:"",
        subtitle:"Softaculous Installer",
        icon:"/images/ecom/Softaculous.png"
      }
    ],
  },
  {
    title: "Dedicated vCPU: 4 Cores",
    bgColor: "bg-[#FFEEA9]",
  },
  {
    title: "Dedicated LVE RAM: 4 GB",
  },
];
