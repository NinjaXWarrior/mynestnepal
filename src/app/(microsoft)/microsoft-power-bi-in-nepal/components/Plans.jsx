"use client";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./Plans.css";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import whmcsData from "../../../../../data/whmcs.json";

gsap.registerPlugin(MotionPathPlugin);

const Plans = () => {
  const [plan, setPlan] = useState({
    powerbiPro: {
      title: "Power BI Pro",
      price: 0,
    },
    powerbiPremium: {
      title: "Power BI Premium",
      price: 0,
    },
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;
      const updatedPlan = { ...plan };
      data.forEach((item) => {
        if (item.slug === "power-bi-pro") {
          updatedPlan.powerbiPro.price = item.pricing.NPR.annually;
        } else if (item.slug === "power-bi-premium") {
          updatedPlan.powerbiPremium.price = item.pricing.NPR.annually;
        }
      });

      setPlan(updatedPlan);
    };
    getPrices();
  }, []);
  // const containerRef = useRef(null);
  // const leftCircleRef = useRef(null);
  // const rightCircleRef = useRef(null);

  // useEffect(() => {
  //   let ctx = gsap.context(() => {
  //     gsap.to(leftCircleRef.current, {
  //       motionPath: {
  //         path: [
  //           { x: 0, y: 0 },
  //           { x: 200, y: -200 },
  //           { x: 400, y: 0 },
  //           { x: 200, y: 200 },
  //           { x: 0, y: 0 },
  //         ],
  //         curviness: 1.5,
  //       },
  //       duration: 10,
  //       repeat: -1,
  //       ease: "sine.inOut",
  //     });

  //     gsap.to(rightCircleRef.current, {
  //       motionPath: {
  //         path: [
  //           { x: 0, y: 0 },
  //           { x: -200, y: 200 },
  //           { x: -400, y: 0 },
  //           { x: -200, y: -200 },
  //           { x: 0, y: 0 },
  //         ],
  //         curviness: 1.5,
  //       },
  //       duration: 12,
  //       repeat: -1,
  //       ease: "sine.inOut",
  //     });
  //   }, containerRef);

  //   return () => ctx.revert();
  // }, []);

  return (
    <div className="container my-8 sm:my-12" id="plans">
      <div className="lg:bg-[#1d1f1e] rounded-xl sm:rounded-2xl relative overflow-hidden z-[1]">
        <p
          className={
            "font-[600] text-[14px] sm:text-base leading-6 sm:leading-7 text-black lg:text-[#FFFFFF] text-center sm:pt-10 pb-3 sm:pb-4 " +
            poppinsfont
          }
        >
          Right Business Intelligence Plan for You
        </p>
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-[40px] !leading-[120%] text-black lg:text-[#FFFFFF] text-center max-w-2xl mx-auto " +
            montserratfont
          }
        >
          Built for Analysts, Developers, and Decision-Makers
        </h2>
        <div className="z-[-1] absolute -bottom-16 -left-16 h-[483px] w-[365px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(56,46,12,_1)_0%,_rgba(29,31,30,_0.2)_70%,_rgba(29,31,30,_0.2)_100%)] rounded-full"></div>
        <div className="z-[-1] absolute -top-16 -right-16 h-[483px] w-[365px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(56,46,12,_1)_0%,_rgba(29,31,30,_0.2)_70%,_rgba(29,31,30,_0.2)_100%)] rounded-full"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-6 sm:py-12 max-w-5xl mx-auto">
          <div className="bg-[#1d1f1e] sm:bg-[linear-gradient(205.04deg,_rgba(140,140,140,0.2)_-15.77%,_rgba(1,1,1,0.2)_51.46%)] border border-[#FFFFFF1A] rounded-lg sm:rounded-xl p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex flex-col min-h-[40vh] lg:min-h-[65vh]">
              <div className="flex items-center gap-2 sm:gap-3">
                <Image
                  src="/images/optimized/power-bi/powericon.png"
                  height={35}
                  width={35}
                  alt="Power BI"
                  className="h-8 w-8 sm:h-[45px] sm:w-[45px]"
                />
                <div>
                  <h3
                    className={
                      "font-[600] text-[18px] sm:text-[28px] leading-7 sm:leading-[42px] text-white " +
                      poppinsfont
                    }
                  >
                    Power BI Pro
                  </h3>
                  <p
                    className={
                      "font-[500] text-[14px] sm:text-sm leading-5 sm:leading-6 text-white " +
                      dmsansfont
                    }
                  >
                    Publish Reports From Your Fingertips.
                  </p>
                </div>
              </div>
              <hr className="my-4 sm:my-6 h-px bg-[#EAECF7]" />

              <div className="flex flex-wrap items-center gap-2 sm:gap-0 sm:space-x-2">
                <span className="text-base md:text-2xl lg:text-[40px] font-[600] leading-none text-white">
                  रु.
                </span>{" "}
                <p
                  className={
                    "font-[600] text-3xl sm:text-[44px] leading-5 text-white " +
                    poppinsfont
                  }
                >
                  {(plan.powerbiPro.price / 12).toFixed(2)}
                </p>
                <div>
                  <div className="flex items-center gap-1 sm:gap-3">
                    <p
                      className={
                        "font-[300] text-xs sm:text-sm leading-5 text-white/60 line-through " +
                        dmsansfont
                      }
                    >
                      रु. 2250
                    </p>
                    <span
                      className={
                        "font-[500] text-[10px] sm:text-xs leading-5 text-[#FFFFFF] bg-[#FF5A43] px-1.5 sm:px-2 py-0.5 rounded-full " +
                        dmsansfont
                      }
                    >
                      30 Days
                    </span>
                  </div>
                  <p
                    className={
                      "font-[600] text-sm sm:text-base leading-5 text-white/60 mt-1 " +
                      poppinsfont
                    }
                  >
                    user/month
                  </p>
                </div>
                <span
                  className={
                    "font-[400] text-xs sm:text-sm leading-5 text-white/80 w-full sm:w-auto " +
                    dmsansfont
                  }
                >
                  * Billed annually
                </span>
                <br />
                <p
                  className={
                    "font-[400] text-xs sm:text-sm leading-5 text-white/80 w-full sm:w-auto " +
                    dmsansfont
                  }
                >
                  You pay Rs.{plan.powerbiPro.price} today.
                </p>
              </div>

              <hr className="my-4 sm:my-6 h-px bg-[#EAECF7]" />

              <ul
                className={
                  "mt-4 sm:mt-6 space-y-3 sm:space-y-4 font-[400] text-sm sm:text-base leading-5 sm:leading-6 text-white " +
                  dmsansfont
                }
              >
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-[#FFD74E] rounded-full p-0.5 flex-shrink-0 mt-1">
                    <Check size={16} className="text-[#010101]" />
                  </div>
                  Ideal for businesses seeking modern, self-service analytics.{" "}
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-[#FFD74E] rounded-full p-0.5 flex-shrink-0 mt-1">
                    <Check size={16} className="text-[#010101]" />
                  </div>
                  Full access to Power BI features, including real-time
                  dashboards & interactive insights.
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-[#FFD74E] rounded-full p-0.5 flex-shrink-0 mt-1">
                    <Check size={16} className="text-[#010101]" />
                  </div>
                  Mobile access and unlimited secure sharing & collaboration
                  across your team.
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-[#FFD74E] rounded-full p-0.5 flex-shrink-0 mt-1">
                    <Check size={16} className="text-[#010101]" />
                  </div>
                  Local customer support for setup. license, and
                  troubleshooting.{" "}
                </li>
              </ul>
            </div>
            <Link
              href="https://myaccount.nestwebhost.com/store/microsoft-office-365/power-bi-pro"
              target="_blank"
              className={
                "bg-gradient-to-r from-[#FFD74E] to-[#FF7C05] text-[#FFFFFF] font-medium text-xs sm:text-[14.5px] py-3 rounded-md px-4 sm:px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap text-center mt-4 " +
                dmsansfont
              }
            >
              Buy Now
            </Link>
          </div>
          <div className="bg-[linear-gradient(205.04deg,_rgba(140,140,140,0.2)_-15.77%,_rgba(1,1,1,0.2)_51.46%)] rounded-lg sm:rounded-xl p-4 sm:p-6 flex flex-col justify-between my-element">
            <div className="flex flex-col min-h-[40vh] lg:min-h-[55vh]">
              <div className="flex items-center gap-2 sm:gap-3">
                <Image
                  src="/images/optimized/power-bi/powericon.png"
                  height={35}
                  width={35}
                  alt="Power BI"
                  className="h-8 w-8 sm:h-[45px] sm:w-[45px]"
                />
                <div>
                  <h3
                    className={
                      "font-[600] text-[18px] sm:text-[28px] leading-7 sm:leading-[42px] text-white " +
                      poppinsfont
                    }
                  >
                    Power BI Premium
                  </h3>
                  <p
                    className={
                      "font-[500] text-[14px] sm:text-sm leading-5 sm:leading-6 text-white " +
                      dmsansfont
                    }
                  >
                    License To Access Enterprise-Scale Features.
                  </p>
                </div>
              </div>
              <hr className="my-4 sm:my-6 h-px bg-[#EAECF7]" />

              <div className="flex flex-wrap items-center gap-2 sm:gap-0 sm:space-x-2">
                <span className="text-base md:text-2xl lg:text-[40px] font-[600] leading-none text-white">
                  रु.
                </span>{" "}
                <p
                  className={
                    "font-[600] text-3xl sm:text-[44px] leading-5 text-white " +
                    poppinsfont
                  }
                >
                  {(plan.powerbiPremium.price / 12).toFixed(2)}
                </p>
                <div>
                  <div className="flex items-center gap-1 sm:gap-3">
                    <p
                      className={
                        "font-[300] text-xs sm:text-sm leading-5 text-white/60 line-through " +
                        dmsansfont
                      }
                    >
                      रु. 3550
                    </p>
                    <span
                      className={
                        "font-[500] text-[10px] sm:text-xs leading-5 text-[#FFFFFF] bg-[#FF5A43] px-1.5 sm:px-2 py-0.5 rounded-full " +
                        dmsansfont
                      }
                    >
                      30 Days
                    </span>
                  </div>

                  <p
                    className={
                      "font-[600] text-sm sm:text-base leading-5 text-white/60 mt-1 " +
                      poppinsfont
                    }
                  >
                    user/month
                  </p>
                </div>
                <span
                  className={
                    "font-[400] text-xs sm:text-sm leading-5 text-white/80 w-full sm:w-auto " +
                    dmsansfont
                  }
                >
                  * Billed annually
                </span>
                <br />
                <p
                  className={
                    "font-[400] text-xs sm:text-sm leading-5 text-white/80 w-full sm:w-auto " +
                    dmsansfont
                  }
                >
                  You pay Rs.{plan.powerbiPremium.price} today.
                </p>
              </div>
              <hr className="my-4 sm:my-6 h-px bg-[#EAECF7]" />
              <ul
                className={
                  "mt-4 sm:mt-6 space-y-3 sm:space-y-4 font-[400] text-sm sm:text-base leading-5 sm:leading-6 text-white " +
                  dmsansfont
                }
              >
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-[#FFD74E] rounded-full p-0.5 flex-shrink-0 mt-1">
                    <Check size={16} className="text-[#010101]" />
                  </div>
                  Ideal for organizations seeking flexibility to license Power
                  BI features on a per-user basis.{" "}
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-[#FFD74E] rounded-full p-0.5 flex-shrink-0 mt-1">
                    <Check size={16} className="text-[#010101]" />
                  </div>
                  Includes all features available with Power BI Pro, plus
                  advanced AI, prep for big data, & more.
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-[#FFD74E] rounded-full p-0.5 flex-shrink-0 mt-1">
                    <Check size={16} className="text-[#010101]" />
                  </div>
                  Access larger data model sizes with more frequent refreshes.
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-[#FFD74E] rounded-full p-0.5 flex-shrink-0 mt-1">
                    <Check size={16} className="text-[#010101]" />
                  </div>
                  Local customer support for setup. license, and
                  troubleshooting.
                </li>
              </ul>
            </div>
            <Link
              href="https://myaccount.nestwebhost.com/store/microsoft-office-365/power-bi-premium"
              target="_blank"
              className={
                "bg-gradient-to-r from-[#FFD74E] to-[#FF7C05] text-[#FFFFFF] font-medium text-xs sm:text-[14.5px] py-2 sm:py-3 rounded-md px-4 sm:px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap text-center mt-4 " +
                dmsansfont
              }
            >
              Buy Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plans;
