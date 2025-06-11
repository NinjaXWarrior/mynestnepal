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
    title: "Power Bi Pro",
    price: 0,
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "power-bi-pro") {
          setPlan({
            ...plan,
            price: item.pricing.NPR.annually,
          });
        }
      });
    };
    getPrices();
  }, []);

  return (
    <div className="container my-8 sm:my-12" id="plans">
      <div className="sm:bg-[#1d1f1e] rounded-xl sm:rounded-2xl relative overflow-hidden z-[1] md:p-24 sm:p-6">
        <p
          className={
            "font-[600] text-[14px] sm:text-base leading-6 sm:leading-7 text-black sm:text-[#FFFFFF] text-center pb-3 sm:pb-4 " +
            poppinsfont
          }
        >
          Find The Right Business Intelligence Plan to Meet Your Needs.
        </p>
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-[40px] !leading-[120%] text-black sm:text-[#FFFFFF] text-center max-w-2xl mx-auto " +
            montserratfont
          }
        >
          Built for Analysts, Developers, and Decision-Makers
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y-2 lg:divide-y-0 lg:divide-x-2 mt-8 lg:mt-12 gap-6 lg:gap-0 p-6 lg:p-12 items-center bg-[linear-gradient(205.04deg,_rgba(140,140,140,0.2)_-15.77%,_rgba(1,1,1,0.2)_51.46%)] rounded-lg sm:rounded-xl my-element">
          <div className="flex flex-col h-full justify-between gap-4 pb-6 sm:pb-0">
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
                    "font-[600] text-[18px] sm:text-[28px] lg:text-[34px] leading-7 sm:leading-[42px] text-white " +
                    poppinsfont
                  }
                >
                  Power BI Pro
                </h3>
                <p
                  className={
                    "font-[500] text-[14px] md:text-base sm:text-sm leading-5 sm:leading-6 text-white " +
                    dmsansfont
                  }
                >
                  Publish Complete Reports From Your Fingertips.
                </p>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 sm:gap-4">
                <span className="text-4xl text-white md:text-6xl lg:text-[72px] leading-none">
                  रु.
                </span>{" "}
                <p
                  className={
                    "font-[600] text-3xl sm:text-[44px] lg:text-[72px] leading-5 text-white " +
                    poppinsfont
                  }
                >
                  {(plan.price / 12).toFixed(2)}
                </p>
                <div>
                  <div className="flex items-center gap-2">
                    <p
                      className={
                        "font-[300] text-xs sm:text-sm text-white/60 line-through " +
                        dmsansfont
                      }
                    >
                      रु. 2250
                    </p>
                    <span
                      className={
                        "font-[500] text-xs text-[#FFFFFF] bg-[#FF5A43] px-2 py-0.5 rounded-full " +
                        dmsansfont
                      }
                    >
                      30 Days
                    </span>
                  </div>
                  <p
                    className={
                      "font-[600] text-sm text-white/60 mt-1 " + poppinsfont
                    }
                  >
                    user/month
                  </p>
                </div>
              </div>
              <p
                className={
                  "font-[400] text-xs sm:text-sm text-white/80 pt-1 " +
                  dmsansfont
                }
              >
                * Billed annually
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between h-full gap-6 pt-6 lg:pt-0 lg:pl-8">
            <ul
              className={
                "space-y-3 font-[400] text-sm sm:text-base lg:text-xl text-white " +
                dmsansfont
              }
            >
              <li className="flex items-start gap-3">
                <div className="bg-[#FFD74E] rounded-full p-1 flex-shrink-0 mt-1">
                  <Check size={16} className="text-[#010101]" />
                </div>
                Ideal for businesses seeking modern, self-service analytics.
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-[#FFD74E] rounded-full p-1 flex-shrink-0 mt-1">
                  <Check size={16} className="text-[#010101]" />
                </div>
                Full access to Power BI Pro features, including real-time
                dashboards & interactive reports.
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-[#FFD74E] rounded-full p-1 flex-shrink-0 mt-1">
                  <Check size={16} className="text-[#010101]" />
                </div>
                Unlimited secure sharing & collaboration
                across your team and outside your organization.
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-[#FFD74E] rounded-full p-1 flex-shrink-0 mt-1">
                  <Check size={16} className="text-[#010101]" />
                </div>
                Instant license activation and VAT invoices for business
                purchases with local customer support
              </li>
            </ul>

            <Link
              href="https://myaccount.nestwebhost.com/store/microsoft-office-365/power-bi-pro"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy Power BI Pro now. Opens in a new tab"
              className={
                "bg-gradient-to-r from-[#FFD74E] to-[#FF7C05] text-[#FFFFFF] font-medium text-xs sm:text-[14.5px] py-2 sm:py-3 rounded-md px-4 sm:px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap text-center mt-4 sm:mt-8 w-full sm:w-fit " +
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
