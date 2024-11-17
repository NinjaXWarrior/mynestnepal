"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import EachPlans from "@/components/reusables/universal/EachPlans";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { useState } from "react";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import onWheelSlider from "@/lib/plansScroll";
import whmcsData from "../../../data/whmcs.json";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { schoolbellFont } from "@/components/font/schoolbell";

function Plans() {
  const searchParams = useSearchParams();
  // const refFrom = searchParams.get("offer");

  const refFrom = "none";

  const activeOffer = "nestnew81";

  const [billingCycle, setBillingCycle] = useState("triennially");

  const reference = useRef(null);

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

  const modifiedCloudBabaal = cloudBabaal.map((item) => {
    if (item.title === "Free") {
      return {
        ...item,
        description: item.description.map((desc) => {
          if (billingCycle === "monthly" && desc.subtitle === "Domain") {
            return {
              ...desc,
              title: "No",
              subtitle:"Free Domain"
            };
          }
          return desc;
        }),
      };
    }
    return item;
  });

  return (
    <>
      <section ref={reference} class="mt-16 flex justify-between items-start">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <h2
              class={
                "text-center font-bold text-4xl md:text-5xl sm:items-center mb-0 " +
                sourceserifprofont
              }
              id="plans"
            >
              Choose Your{" "}
              <span className="text-primaryBlue">Cloud Hosting</span> Plan
            </h2>
            <div
              class={
                "text-center text-[#424B57] font-normal text-lg max-w-[600px] " +
                poppinsfont
              }
            >
              Crash free, steady hosting with 99% Uptime.
            </div>
          </div>

          <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
            <div
              className={
                "flex bg-[#F4F4F4] rounded-[2px] sm:rounded-[110px] px-2 md:px-3 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  billingCycle === "monthly"
                    ? "py-1 whitespace-nowrap md:py-2 px-2 md:px-4 me-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-1 whitespace-nowrap md:py-2 px-2 md:px-4 me-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("monthly")}
              >
                Monthly
              </div>
              <div
                className={
                  billingCycle === "annually"
                    ? "py-1 whitespace-nowrap md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-1 whitespace-nowrap md:py-2 px-2 md:px-4 mx-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
              </div>
              <div
                className={
                  billingCycle === "triennially"
                    ? "py-1 whitespace-nowrap md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                    : "py-1 whitespace-nowrap md:py-2 px-2 md:px-4 ms-[8px] rounded-[2px] sm:rounded-[110px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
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
                  Flat 70% off on <br /> Tri-annually Plan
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
              <Slider {...settings} ref={ref}>
                <EachPlans
                  planTitle="Basic Plan"
                  planBg="bg-gradient-to-l from-[#363698] to-[#6262B5]"
                  priceColor="text-[#212121]"
                  border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Cloud Thikka"
                  productMoto="Empower Your Business with Cloud Hosting"
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["cloud-thikka"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["cloud-thikka"].annually
                      : updatedPrices["cloud-thikka"].triennially
                  }
                  billedTitle={
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "tri-annually"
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
                  viewMoreLink="/cloud-hosting#plans"
                >
                  <>
                    {cloudThikka.map((item, index) => (
                      <ul key={index} className="space-y-1 mt-4">
                        <li>
                          <h3 className="font-semibold">{item?.title}</h3>
                        </li>
                        {item.description.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="flex items-center gap-3 px-2"
                          >
                            <Image
                              height={16}
                              width={16}
                              src={desc.icon}
                              alt="icons"
                            />
                            <p className="text-sm">
                              <span className="font-semibold">
                                {desc.title}
                              </span>
                              &nbsp;{desc.subtitle}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </>
                </EachPlans>
                <EachPlans
                  planTitle="Best Selling"
                  planBg="bg-gradient-to-l from-[#4545D6] to-[#3B3BD0]"
                  priceColor="text-primaryBlue"
                  border=" shadow-[0_3px_10px_rgb(0,0,0,0.2)] border-[#1818B3] "
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Cloud Babaal"
                  productMoto="Unleash Business Potential with Cloud Hosting"
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["cloud-babaal"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["cloud-babaal"].annually
                      : updatedPrices["cloud-babaal"].triennially
                  }
                  billedTitle={
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "tri-annually"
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
                  viewMoreLink="/cloud-hosting#plans"
                >
                  {modifiedCloudBabaal.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      <li>
                        <h3 className="font-semibold">{item?.title}</h3>
                      </li>
                      {item.description.map((desc, descIndex) => (
                        <li
                          key={descIndex}
                          className="flex items-center gap-3 px-2"
                        >
                          <Image
                            height={16}
                            width={16}
                            src={desc.icon}
                            alt="icons"
                          />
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
                  planBg="bg-gradient-to-r from-[#499636] to-[#1E9001]"
                  priceColor="text-[#212121]"
                  border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                  offer={refFrom === activeOffer ? "active" : "inactive"}
                  bgColor="bg-white"
                  productTitle="Cloud Ramro"
                  productMoto="Transform Your Business with Cloud Power"
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["cloud-ramro"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["cloud-ramro"].annually
                      : updatedPrices["cloud-ramro"].triennially
                  }
                  billedTitle={
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "tri-annually"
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
                  viewMoreLink="/cloud-hosting#plans"
                >
                  <>
                    {cloudRamro.map((item, index) => (
                      <ul key={index} className="space-y-1 mt-4">
                        <li>
                          <h3 className="font-semibold">{item?.title}</h3>
                        </li>
                        {item.description.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="flex items-center gap-3 px-2"
                          >
                            <Image
                              height={16}
                              width={16}
                              src={desc.icon}
                              alt="icons"
                            />
                            <p className="text-sm">
                              <span className="font-semibold">
                                {desc.title}
                              </span>
                              &nbsp;{desc.subtitle}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </>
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

export default Plans;

// array
const cloudThikka = [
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
      // {
      //   title: "Unlimited PostgreSQL",
      //   subtitle: "Databases",
      //   icon: "/images/svgicons/i19.svg",
      // },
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
        title: "cPanel",
        subtitle: "+ 1 Click Installer",
        icon: "/images/svgicons/cPanel.svg",
      },
      {
        title: "SSH",
        subtitle: "Access",
        icon: "/images/svgicons/i22.svg",
      },
      {
        title: "Managed",
        subtitle: "WordPress",
        icon: "/images/svgicons/i3.svg",
      },
      {
        title: "Multiple",
        subtitle: "PHP Versions",
        icon: "/images/svgicons/php.svg",
      },
    ],
  },
  {
    title: "Language Support",
    description: [
      {
        title: "PHP",
        icon: "/images/svgicons/php.svg",
      },
      {
        title: "NodeJS",
        icon: "/images/svgicons/nodeJS.svg",
      },
      {
        title: "Python",
        icon: "/images/svgicons/python.svg",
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
        title: "Single",
        subtitle: "Data Centers",
        icon: "/images/svgicons/dataCenter.svg",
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
        subtitle: "Nameservers",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },
];

const cloudBabaal = [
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
      // {
      //   title: "Unlimited PostgreSQL",
      //   subtitle: "Databases",
      //   icon: "/images/svgicons/i19.svg",
      // },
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
        title: "cPanel",
        subtitle: "+ 1 Click Installer",
        icon: "/images/svgicons/cPanel.svg",
      },
      {
        title: "SSH",
        subtitle: "Access",
        icon: "/images/svgicons/i22.svg",
      },
      {
        title: "Managed",
        subtitle: "WordPress",
        icon: "/images/svgicons/i3.svg",
      },
      {
        title: "Multiple",
        subtitle: "PHP Versions",
        icon: "/images/svgicons/php.svg",
      },
    ],
  },
  {
    title: "Language Support",
    description: [
      {
        title: "PHP",
        icon: "/images/svgicons/php.svg",
      },
      {
        title: "NodeJS",
        icon: "/images/svgicons/nodeJS.svg",
      },
      {
        title: "Python",
        icon: "/images/svgicons/python.svg",
      },
    ],
  },
  {
    title: "Free",
    description: [
      {
        title: "Free .COM/.NET/.ORG ",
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
        subtitle: "Nameservers",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },
];

const cloudRamro = [
  {
    title: "Backups & Storage ",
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
      // {
      //   title: "Unlimited PostgreSQL",
      //   subtitle: "Databases",
      //   icon: "/images/svgicons/i19.svg",
      // },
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
        title: "cPanel",
        subtitle: "+ 1 Click Installer",
        icon: "/images/svgicons/cPanel.svg",
      },
      {
        title: "SSH",
        subtitle: "Access",
        icon: "/images/svgicons/i22.svg",
      },
      {
        title: "Managed",
        subtitle: "WordPress",
        icon: "/images/svgicons/i3.svg",
      },
      {
        title: "Multiple",
        subtitle: "PHP Versions",
        icon: "/images/svgicons/php.svg",
      },
    ],
  },
  {
    title: "Language Support",
    description: [
      {
        title: "PHP",
        icon: "/images/svgicons/php.svg",
      },
      {
        title: "NodeJS",
        icon: "/images/svgicons/nodeJS.svg",
      },
      {
        title: "Python",
        icon: "/images/svgicons/python.svg",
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
        subtitle: " SSL",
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
        subtitle: "Websites",
        icon: "/images/svgicons/i13.svg",
      },
      {
        title: "Anycast ",
        subtitle: "Nameservers",
        icon: "/images/svgicons/i13.svg",
      },
    ],
  },
];
