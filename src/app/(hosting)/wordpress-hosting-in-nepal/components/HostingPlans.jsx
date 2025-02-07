"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { poppinsfont } from "@/components/font/poppins";
import "./style.css";
import Image from "next/image";
import onWheelSlider from "@/lib/plansScroll";
import whmcsData from "../../../../../data/whmcs.json";
import { useMemo } from "react";
import { schoolbellFont } from "@/components/font/schoolbell";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { dmsansfont } from "@/components/font/dmsans";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = React.useState("triennially");

  const [updatedPrices, setUpdatedPrices] = React.useState({
    "wordpress-basic": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "wordpress-regular": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "wordpress-ideal": {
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
      margin-top: 3.5rem !important;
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
        if (item.slug === "wordpress-basic") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "wordpress-basic": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "wordpress-regular") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "wordpress-regular": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "wordpress-ideal") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "wordpress-ideal": {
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
      <section
        class="px-4 mt-16 flex justify-between items-start -wfull"
        id="plans"
      >
        <div class="container mx-auto w-full">
          <div class="mx-auto flex flex-col gap-4 items-center">
          <h2
              class={
                "text-center font-bold text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your <span className="text-gradient">Wordpress Hosting</span>{" "}
              plan !
            </h2>
            <div
              class={
                "text-center text-[#424B57] font-normal text-lg max-w-[700px] mt-2 " +
                poppinsfont
              }
            >
              Tailored Plans to Elevate and Empower Every Aspect of Your Online
              Presence.
            </div>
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
                  billingCycle === "annually"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  A balanced choice for steady progress.
                </span>
              </div>
              <div
                className={
                  billingCycle === "triennially"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("triennially")}
              >
                Tri-Annually
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  Great for long-term value and growth
                </span>
              </div>
              <div>
                <div className="w-[100px] bg-blue-500 absolute md:-top-[26px] md:right-[24px] -top-[27px] right-[32px] h-[26px] md:hidden rounded-t-md" />
                <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[58px] font-[500] z-[1] md:hidden">
                  70% off
                </div>

                <Image
                  src="/images/other/arrow.png"
                  width={70}
                  height={40}
                  className="hidden lg:block absolute top-[10px] -right-[60px] lg:-right-[65px] h-[30px] lg:h-[40px] object-contain"
                  alt="70% off"
                />
                <div
                  className={
                    `hidden lg:block absolute top-0 -right-[140px] lg:-right-[175px] h-[40px] object-contain text-[#707070] lg:text-[18px] ` +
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
                  bgColor="bg-white"
                  productTitle="WordPress Basic"
                  border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                  productMoto="For a Seamless Start and Reliable Performance of Small Business Websites."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["wordpress-basic"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["wordpress-basic"].annually
                      : updatedPrices["wordpress-basic"].triennially
                  }
                  billedTitle={
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "tri-annually"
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
                  {wordpressBasic?.map((item, index) => (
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
                  planTitle="Basic Standard"
                  planBg="bg-gradient-to-l from-[#4545D6] to-[#3B3BD0]"
                  priceColor="text-[#212121]"
                  bgColor="bg-white"
                  border="shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-[#F0F0F0]"
                  productTitle="WordPress Regular"
                  productMoto="For Growing Websites That Need Stability, Security, and Consistent Speed."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["wordpress-regular"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["wordpress-regular"].annually
                      : updatedPrices["wordpress-regular"].triennially
                  }
                  billedTitle={
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "tri-annually"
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
                  {wordpressRegular?.map((item, index) => (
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
                  planTitle="Best Selling"
                  planBg="bg-gradient-to-r from-[#499636] to-[#1E9001]"
                  priceColor="text-primaryBlue"
                  bgColor="bg-white"
                  productTitle="WordPress Ideal"
                  border=" shadow-[0_3px_10px_rgb(0,0,0,0.2)] border-[#1818B3] "
                  productMoto="For High-Performance Websites Requiring Speed, Security, and Scalability."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["wordpress-ideal"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["wordpress-ideal"].annually
                      : updatedPrices["wordpress-ideal"].triennially
                  }
                  billedTitle={
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "tri-annually"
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
                  {wordpressIdeal?.map((item, index) => (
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
                  planTitle="Best Selling"
                  planBg="bg-gradient-to-r from-[#499636] to-[#1E9001]"
                  priceColor="text-primaryBlue"
                  bgColor="bg-white"
                  productTitle="WordPress Ultimate"
                  border=" shadow-[0_3px_10px_rgb(0,0,0,0.2)] border-[#1818B3] "
                  productMoto="For the Optimal Performance of eCommerce Sites with High Loads."
                  price={
                    billingCycle === "monthly"
                      ? updatedPrices["wordpress-ideal"].monthly
                      : billingCycle === "annually"
                      ? updatedPrices["wordpress-ideal"].annually
                      : updatedPrices["wordpress-ideal"].triennially
                  }
                  billedTitle={
                    billingCycle === "monthly"
                      ? "monthly"
                      : billingCycle === "annually"
                      ? "annually"
                      : "tri-annually"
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
                  {wordpressUltimate?.map((item, index) => (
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

          <div class="grid md:grid-cols-3 mt-16"></div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;

// const wordpressBasic = [
//   {
//     description: [
//       {
//         title: "London",
//         subtitle: "Data Center ",
//         icon: "/images/svgicons/i16.svg",
//       },
//       {
//         title: "DA",
//         subtitle: "Control Panel",
//         icon: "/images/svgicons/i15.svg",
//       },
//       {
//         title: "Cloud",
//         subtitle: "Based",
//         icon: "/images/svgicons/i14.svg",
//       },
//     ],
//   },
//   {
//     title: "Top features",
//     description: [
//       {
//         title: "",
//         subtitle: "Single Website ",
//         icon: "/images/svgicons/i1.svg",
//       },
//       {
//         title: "",
//         subtitle: "250% Faster Performance",
//         icon: "/images/svgicons/i6.svg",
//       },
//       {
//         title: "",
//         subtitle: "Unmetered Bandwidth & Storage",
//         icon: "/images/svgicons/i5.svg",
//       },
//       {
//         title: "",
//         subtitle: "Unmetered Databases & Email Accounts",
//         icon: "/images/svgicons/i9.svg",
//       },
//     ],
//   },
//   {
//     title: "Performance & Security",
//     description: [
//       {
//         title: "",
//         subtitle: "Let’s Encrypt Certificate",
//         icon: "/images/svgicons/i12.svg",
//       },
//       {
//         title: "",
//         subtitle: "LiteSpeed Web Server",
//         icon: "/images/svgicons/i8.svg",
//       },
//       {
//         title: "",
//         subtitle: "Immunify Malware Scans & Protection",
//         icon: "/images/svgicons/i11.svg",
//       },
//     ],
//   },

//   {
//     title: "Utilites & Tools",
//     description: [
//       {
//         title: "",
//         subtitle: "Daily Automated Backups",
//         icon: "/images/svgicons/i4.svg",
//       },
//       {
//         title: "",
//         subtitle: "Softaculous Installer",
//         icon: "/images/svgicons/i2.svg",
//       },
//       {
//         title: "",
//         subtitle: "Free Website Migration",
//         icon: "/images/svgicons/i7.svg",
//       },
//       {
//         title: "",
//         subtitle: "Wordpress Cache Optimization",
//         icon: "/images/svgicons/i4.svg",
//       },
//     ],
//   },
//   {
//     title: "LVE RAM : 2 GB",
//   },
//   {
//     title: "vCPU : 2",
//   },
// ];

// const wordpressRegular = [
//   {
//     description: [
//       {
//         title: "London",
//         subtitle: "Data Center ",
//         icon: "/images/svgicons/i16.svg",
//       },
//       {
//         title: "DA",
//         subtitle: "Control Panel",
//         icon: "/images/svgicons/i15.svg",
//       },
//       {
//         title: "Cloud",
//         subtitle: "Based",
//         icon: "/images/svgicons/i14.svg",
//       },
//     ],
//   },
//   {
//     title: "Top features",
//     description: [
//       {
//         title: "",
//         subtitle: "Free .com Domain",
//         icon: "/images/svgicons/i13.svg",
//       },
//       {
//         title: "",
//         subtitle: "Unlimited Website ",
//         icon: "/images/svgicons/i1.svg",
//       },
//       {
//         title: "",
//         subtitle: "400% Faster Performance",
//         icon: "/images/svgicons/i6.svg",
//       },
//       {
//         title: "",
//         subtitle: "Unmetered Bandwidth & Storage",
//         icon: "/images/svgicons/i5.svg",
//       },
//       {
//         title: "",
//         subtitle: "Unmetered Databases & Email Accounts",
//         icon: "/images/svgicons/i9.svg",
//       },
//     ],
//   },
//   {
//     title: "Performance & Security",
//     description: [
//       {
//         title: "",
//         subtitle: "Let’s Encrypt Certificate",
//         icon: "/images/svgicons/i12.svg",
//       },
//       {
//         title: "",
//         subtitle: "LiteSpeed Web Server",
//         icon: "/images/svgicons/i8.svg",
//       },
//       {
//         title: "",
//         subtitle: "Immunify Malware Scans & Protection",
//         icon: "/images/svgicons/i11.svg",
//       },
//     ],
//   },

//   {
//     title: "Utilites & Tools",
//     description: [
//       {
//         title: "",
//         subtitle: "Daily Automated Backups",
//         icon: "/images/svgicons/i4.svg",
//       },
//       {
//         title: "",
//         subtitle: "Softaculous Installer",
//         icon: "/images/svgicons/i2.svg",
//       },
//       {
//         title: "",
//         subtitle: "Free Website Migration",
//         icon: "/images/svgicons/i7.svg",
//       },
//       {
//         title: "",
//         subtitle: "Wordpress Cache Optimization",
//         icon: "/images/svgicons/i4.svg",
//       },
//     ],
//   },
//   {
//     title: "LVE RAM : 4 GB",
//   },
//   {
//     title: "vCPU : 3",
//   },
// ];
// const wordpressIdeal = [
//   {
//     description: [
//       {
//         title: "London",
//         subtitle: "Data Center ",
//         icon: "/images/svgicons/i16.svg",
//       },
//       {
//         title: "DA",
//         subtitle: "Control Panel",
//         icon: "/images/svgicons/i15.svg",
//       },
//       {
//         title: "Cloud",
//         subtitle: "Based",
//         icon: "/images/svgicons/i14.svg",
//       },
//     ],
//   },
//   {
//     title: "Top features",
//     description: [
//       {
//         title: "",
//         subtitle: "Free .com/.net/.org Domain",
//         icon: "/images/svgicons/i13.svg",
//       },
//       {
//         title: "",
//         subtitle: "Unlimited Website ",
//         icon: "/images/svgicons/i1.svg",
//       },
//       {
//         title: "",
//         subtitle: "500% Faster Performance",
//         icon: "/images/svgicons/i6.svg",
//       },
//       {
//         title: "",
//         subtitle: "Unmetered Bandwidth & Storage",
//         icon: "/images/svgicons/i5.svg",
//       },
//       {
//         title: "",
//         subtitle: "Unmetered Databases & Email Accounts",
//         icon: "/images/svgicons/i9.svg",
//       },
//     ],
//   },
//   {
//     title: "Performance & Security",
//     description: [
//       {
//         title: "",
//         subtitle: "Let’s Encrypt Certificate",
//         icon: "/images/svgicons/i12.svg",
//       },
//       {
//         title: "",
//         subtitle: "LiteSpeed Web Server",
//         icon: "/images/svgicons/i8.svg",
//       },
//       {
//         title: "",
//         subtitle: "Immunify Malware Scans & Protection",
//         icon: "/images/svgicons/i11.svg",
//       },
//     ],
//   },

//   {
//     title: "Utilites & Tools",
//     description: [
//       {
//         title: "",
//         subtitle: "Daily Automated Backups",
//         icon: "/images/svgicons/i4.svg",
//       },
//       {
//         title: "",
//         subtitle: "Softaculous Installer",
//         icon: "/images/svgicons/i2.svg",
//       },
//       {
//         title: "",
//         subtitle: "Free Website Migration",
//         icon: "/images/svgicons/i7.svg",
//       },
//       {
//         title: "",
//         subtitle: "Wordpress Cache Optimization",
//         icon: "/images/svgicons/i4.svg",
//       },
//     ],
//   },
//   {
//     title: "LVE RAM : 6 GB",
//   },
//   {
//     title: "vCPU : 4",
//   },
// ];

const wordpressBasic = [
  {
    feature: "<b>Basic</b> Performance",
    bg: "",
  },
  {
    feature: "<b>Single</b> Website",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth & Storage",
    bg: "",
  },
  {
    feature: "<b>Weekly Backups</b>",
    bg: "",
  },
  {
    feature: "<b>3</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>DA</b> Control Panel",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support & <b>99.99%</b> Uptime",
    bg: "",
  },
  {
    feature: "<b>Single</b> Data Center",
    bg: "",
  },
  {
    feature: "<b>Wordpress</b> Cache Optimization",
    bg: "",
  },
  {
    feature: "<b>Litespeed</b> Enabled Servers",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>2GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>File Limit: 1,00,000</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "bg-[#BBFFAA]",
  },
];
const wordpressRegular = [
  {
    feature: "<b>Standard</b> Performance",
    bg: "",
  },
  {
    feature: "<b>3</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth & Storage",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>5</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>DA</b> Control Panel",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support & <b>99.99%</b> Uptime",
    bg: "",
  },
  {
    feature: "<b>Single</b> Data Center",
    bg: "",
  },
  {
    feature: "<b>Wordpress</b> Cache Optimization",
    bg: "",
  },
  {
    feature: "<b>Litespeed</b> Enabled Servers + LSCache",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>4GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>File Limit: 2,50,000</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "bg-[#BBFFAA]",
  },
];
const wordpressIdeal = [
  {
    feature: "<b>Standard</b> Performance",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Website",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth & Storage",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>10</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>DA</b> Control Panel",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support & <b>99.99%</b> Uptime",
    bg: "",
  },
  {
    feature: "<b>Multiple</b> Data Centers",
    bg: "",
  },
  {
    feature: "<b>Wordpress</b> Cache Optimization",
    bg: "",
  },
  {
    feature: "<b>Litespeed</b> Enabled Servers + LSCache",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>6GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>File Limit: 5,00,000</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const wordpressUltimate = [
  {
    feature: "<b>Boosted</b> Performance",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Websites",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth & Storage",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>DA</b> Control Panel",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support & <b>99.99%</b> Uptime",
    bg: "",
  },
  {
    feature: "<b>Multiple</b> Data Centers",
    bg: "",
  },
  {
    feature: "<b>Wordpress</b> Cache Optimization",
    bg: "",
  },
  {
    feature: "<b>Litespeed</b> Enabled Servers + LSCache",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>8GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>File Limit: Unlimited</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free</b> SSL Certificate",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
];
