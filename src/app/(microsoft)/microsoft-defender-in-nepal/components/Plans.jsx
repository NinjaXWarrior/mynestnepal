"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";

gsap.registerPlugin(MotionPathPlugin);

const Plans = () => {
  const containerRef = useRef(null);
  const leftCircleRef = useRef(null);
  const rightCircleRef = useRef(null);
  const topCircleRef = useRef(null);
  const bottomCircleRef = useRef(null);

  const [plan, setPlan] = useState({
    defenderPro: {
      title: "Microsoft Defender for Office 365 (Plan 1)",
      price: 0,
    },
    defenderPremium: {
      title: "Microsoft Defender for Office 365 (Plan 2)",
      price: 0,
    },
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      const updatedPlan = { ...plan };

      data.forEach((item) => {
        if (item.slug === "microsoft-defender-for-office-365-plan-1") {
          updatedPlan.defenderPro.price = item.pricing.NPR.annually;
        } else if (item.slug === "microsoft-defender-for-office-365-plan-2") {
          updatedPlan.defenderPremium.price = item.pricing.NPR.annually;
        }
      });

      setPlan(updatedPlan);
    };
    getPrices();
  }, []);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(leftCircleRef.current, {
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: 200, y: -200 },
            { x: 400, y: 0 },
            { x: 200, y: 200 },
            { x: 0, y: 0 },
          ],
          curviness: 1.5,
        },
        duration: 10,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.to(rightCircleRef.current, {
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: -200, y: 200 },
            { x: -400, y: 0 },
            { x: -200, y: -200 },
            { x: 0, y: 0 },
          ],
          curviness: 1.5,
        },
        duration: 12,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to(topCircleRef.current, {
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: 200, y: -200 },
            { x: 400, y: 0 },
            { x: 200, y: 200 },
            { x: 0, y: 0 },
          ],
          curviness: 1.5,
        },
        duration: 12,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to(bottomCircleRef.current, {
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: -200, y: 200 },
            { x: -400, y: 0 },
            { x: -200, y: -200 },
            { x: 0, y: 0 },
          ],
          curviness: 1.5,
        },
        duration: 12,
        repeat: -1,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);
  return (
    <div id="plans" className="container py-8 sm:py-12" ref={containerRef}>
      <div className="bg-[#F4F4F4] rounded-xl sm:rounded-2xl relative overflow-hidden z-[1]">
        <p
          className={
            "font-[600] text-[14px] sm:text-base leading-6 sm:leading-7 text-[#3782F7] text-center pt-6 sm:pt-8 pb-3 sm:pb-4 px-4 " +
            poppinsfont
          }
        >
          Find The Right MS Defender Plan in Nepal
        </p>
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-[40px] !leading-[120%] text-[#242424] text-center pb-8 sm:pb-12 px-4 max-w-[690px] mx-auto " +
            montserratfont
          }
        >
          AI-Powered Security That’s Simple and Cost-Effective{" "}
        </h2>
        <div
          ref={leftCircleRef}
          className="z-[-1] absolute -bottom-16 -left-16 h-[483px] w-[365px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(180,195,243,_1)_0%,_rgba(244,244,244,_0.2)_70%,_rgba(244,244,244,_0.2)_100%)] rounded-full"
        ></div>
        <div
          ref={rightCircleRef}
          className="z-[-1] absolute -top-16 -right-16 h-[483px] w-[365px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(255,222,175,_1)_0%,_rgba(244,244,244,_0.2)_70%,_rgba(244,244,244,_0.2)_100%)] rounded-full"
        ></div>
        <div
          ref={topCircleRef}
          className="z-[-1] absolute -top-16 -left-16 h-[483px] w-[365px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(214,198,255,_1)_0%,_rgba(244,244,244,_0.2)_70%,_rgba(244,244,244,_0.2)_100%)] rounded-full"
        ></div>
        <div
          ref={bottomCircleRef}
          className="z-[-1] absolute -bottom-16 -right-16 h-[483px] w-[365px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(175,232,255,_1)_0%,_rgba(244,244,244,_0.2)_70%,_rgba(244,244,244,_0.2)_100%)] rounded-full"
        ></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 py-6 sm:py-12 max-w-7xl mx-auto px-4 sm:px-0">
          <div className="bg-white border-[0.5px] border-[#FFFFFF1A] rounded-lg sm:rounded-xl p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex flex-col">
              <div className="flex items-center gap-2 sm:gap-3">
                <Image
                  src="/images/optimized/defender/shield.png"
                  height={35}
                  width={35}
                  alt="Power BI icon"
                  className="h-8 w-8 sm:h-[45px] sm:w-[45px]"
                />
                <div>
                  <h3
                    className={
                      "font-[600] text-[18px] sm:text-[28px] leading-7 sm:leading-[42px] text-[#202020] " +
                      poppinsfont
                    }
                  >
                    {plan.defenderPro.title}
                  </h3>
                  <p
                    className={
                      "font-[500] text-[14px] sm:text-sm leading-5 sm:leading-6 text-[#202020] " +
                      dmsansfont
                    }
                  >
                    Standalone Device Protection
                  </p>
                </div>
              </div>
              <hr className="my-4 sm:my-6 h-px bg-[#EAECF7]" />
              <div className="flex flex-wrap items-center gap-2 sm:gap-0 sm:space-x-2">
                <span className="text-base md:text-2xl lg:text-[40px] font-[600] leading-none">
                  रु.
                </span>{" "}
                <p
                  className={
                    "font-[600] text-3xl sm:text-[44px] leading-5 text-[#000000] " +
                    poppinsfont
                  }
                >
                  {(plan.defenderPro.price / 12).toFixed(2)}
                </p>
                <div>
                  <div className="flex items-center gap-1 sm:gap-3">
                    <p
                      className={
                        "font-[300] text-xs sm:text-sm leading-5 text-[#18181F99] line-through " +
                        dmsansfont
                      }
                    >
                      रु. 320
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
                      "font-[600] text-sm sm:text-base leading-5 text-[#18181F99] mt-1 " +
                      poppinsfont
                    }
                  >
                    user/month
                  </p>
                </div>
                <p
                  className={
                    "font-[400] text-xs sm:text-sm leading-5 text-[#494949CC] w-full sm:w-auto " +
                    dmsansfont
                  }
                >
                  * Billed annually
                </p>
              </div>
              <p
                className={
                  "font-[400] text-xs sm:text-sm leading-5 text-[#202020]/80 w-full sm:w-auto " +
                  dmsansfont
                }
              >
                You pay Rs.{plan.defenderPro.price} today.
              </p>
              <hr className="my-4 sm:my-6 h-px bg-[#EAECF7]" />
              <ul
                className={
                  "mt-4 sm:mt-6 space-y-3 sm:space-y-4 font-[400] text-sm sm:text-base leading-5 sm:leading-6 text-[#202020] max-w-lg " +
                  dmsansfont
                }
              >
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Protection against email and collaboration-based cyberattacks
                  across email, Teams, SharePoint, and OneDrive
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Real-time protection for malicious links and QR codes
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Protection against zero-day malware and viruses in attachments
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Language model-based sentiment analysis to protect against
                  phishing campaigns
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Protection for internal email
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Real-time reporting
                </li>
                {/* <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Server protection available as an optional add-on
                </li> */}
              </ul>
            </div>
            <Link
              href="https://myaccount.nestwebhost.com/store/microsoft-office-365/microsoft-defender-for-office-365-plan-1"
              className={
                "bg-gradient-to-r from-[#4798FE] to-[#2267EE] text-[#FFFFFF] font-medium text-[14.5px] py-3 rounded-md px-4 sm:px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap text-center mt-4 sm:mt-12 " +
                dmsansfont
              }
            >
              Buy Now
            </Link>
          </div>
          <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 flex flex-col justify-between relative">
            <div className="absolute -top-2 -right-2 md:-top-6 md:-right-6 md:rotate-12">
              <p
                className={
                  "font-[700] text-sm sm:text-base leading-6 text-white md:border-[10px] bg-[#FFD74E] border-white rounded-full p-1 sm:p-3 " +
                  poppinsfont
                }
              >
                Popular
              </p>
            </div>
            <div className="flex flex-col min-h-[50vh] sm:min-h-[55vh]">
              <div className="flex items-center gap-2 sm:gap-3">
                <Image
                  src="/images/optimized/defender/shield.png"
                  height={35}
                  width={35}
                  alt="Power BI"
                  className="h-8 w-8 sm:h-[45px] sm:w-[45px]"
                />
                <div>
                  <h3
                    className={
                      "font-[600] text-[18px] sm:text-[28px] leading-7 sm:leading-[42px] text-[#202020] " +
                      poppinsfont
                    }
                  >
                    {plan.defenderPremium.title}
                  </h3>
                  <p
                    className={
                      "font-[500] text-[14px] sm:text-sm leading-5 sm:leading-6 text-[#202020] " +
                      dmsansfont
                    }
                  >
                    License To Access Enterprise-Scale Features.
                  </p>
                </div>
              </div>
              <hr className="my-4 sm:my-6 h-px bg-[#EAECF7]" />
              <div className="flex flex-wrap items-center gap-2 sm:gap-0 sm:space-x-2">
                <span className="text-base md:text-2xl lg:text-[40px] font-[600] leading-none">
                  रु.
                </span>{" "}
                <p
                  className={
                    "font-[600] text-3xl sm:text-[44px] leading-5 text-[#202020] " +
                    poppinsfont
                  }
                >
                  {(plan.defenderPremium.price / 12).toFixed(2)}
                </p>
                <div>
                  <div className="flex items-center gap-1 sm:gap-3">
                    <p
                      className={
                        "font-[300] text-xs sm:text-sm leading-5 text-[#202020]/60 line-through " +
                        dmsansfont
                      }
                    >
                      रु. 760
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
                      "font-[600] text-sm sm:text-base leading-5 text-[#202020]/60 mt-1 " +
                      poppinsfont
                    }
                  >
                    user/month
                  </p>
                </div>
                <p
                  className={
                    "font-[400] text-xs sm:text-sm leading-5 text-[#202020]/80 w-full sm:w-auto " +
                    dmsansfont
                  }
                >
                  * Billed annually
                </p>
              </div>
              <p
                className={
                  "font-[400] text-xs sm:text-sm leading-5 text-[#202020]/80 w-full sm:w-auto " +
                  dmsansfont
                }
              >
                You pay Rs.{plan.defenderPremium.price} today.
              </p>
              <hr className="my-4 sm:my-6 h-px bg-[#EAECF7]" />

              <ul
                className={
                  "mt-4 sm:mt-6 space-y-3 sm:space-y-4 font-[400] text-sm sm:text-base leading-5 sm:leading-6 text-[#202020] " +
                  dmsansfont
                }
              >
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Advanced protection for Teams
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Support to open documents in protected view for added security
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Attack simulation training
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Detailed reporting to identify and analyze recent cyberthreats
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Tracking of cyberthreat campaigns that might impact your
                  organization
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  Automated investigation and response
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <div className="bg-gradient-to-b from-[#3661F0] to-[#4A83F1] rounded-full p-0.5 flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-white" />
                  </div>
                  XDR capabilities, such as cross-domain hunting and incident
                  correlation
                </li>
              </ul>
            </div>
            <Link
              href="https://myaccount.nestwebhost.com/store/microsoft-office-365/microsoft-defender-for-office-365-plan-2"
              className={
                "bg-gradient-to-r from-[#4798FE] to-[#2267EE] text-[#FFFFFF] font-medium text-[14.5px] py-3 rounded-md px-4 sm:px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap text-center mt-4 sm:mt-0 " +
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
