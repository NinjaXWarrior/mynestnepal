"use client";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import whmcsData from "../../../../../data/whmcs.json";
import DefenderIcon from "./DefenderIcon";

gsap.registerPlugin(MotionPathPlugin);

// Updated with MS Defender configurations while maintaining the new optimized component structure
const CONFIG = {
  pageText: {
    heading: "Choose the Right Defender Plan with Nest Nepal",
    billedText: "All plans billed monthly",
    rateNote: "user/month",
    pricePrefix: "You pay Rs.",
    buyButton: "Buy Now",
    iconAlt: "MS Defender feature icon",
    desc:"Select the right Defender license to turn data into useful business intelligence."
  },
  plansContent: {
    defenderPro: {
      title: "Microsoft Defender Business Pro",
      description: "Standalone Device Protection",
      oldPriceLabel: "रु. 320",
      badgeLabel: "30 Days",
      bullets: [
        "Protection against email and collaboration-based cyberattacks across email, Teams, SharePoint, and OneDrive",
        "Real-time protection for malicious links and QR codes",
        "Protection against zero-day malware and viruses in attachments",
        "Language model-based sentiment analysis to protect against phishing campaigns",
        "Protection for internal email",
        "Real-time reporting",
      ],
      link: "https://myaccount.nestwebhost.com/store/microsoft-office-365/microsoft-defender-for-office-365-plan-1",
    },
    defenderPremium: {
      title: "Microsoft Defender Business Premium",
      description: "License To Access Enterprise-Scale Features.",
      oldPriceLabel: "रु. 760",
      badgeLabel: "30 Days",
      bullets: [
        "Advanced protection for Teams",
        "Support to open documents in protected view for added security",
        "Attack simulation training",
        "Detailed reporting to identify and analyze recent cyberthreats",
        "Tracking of cyberthreat campaigns that might impact your organization",
        "Automated investigation and response",
        "XDR capabilities, such as cross-domain hunting and incident correlation",
      ],
      link: "https://myaccount.nestwebhost.com/store/microsoft-office-365/microsoft-defender-for-office-365-plan-2",
    },
  },
  featureIcons: [
    "/revamp/defender/p7.svg",
    "/revamp/defender/p8.svg",
    "/revamp/defender/p9.svg",
    "/revamp/defender/p10.svg",
    "/revamp/defender/p11.svg",
    "/revamp/defender/p12.svg",
  ],
};

const Plans = () => {
  const [planPrices, setPlanPrices] = useState({
    defenderPro: 0,
    defenderPremium: 0,
  });

  useEffect(() => {
    const getPrices = () => {
      const data = whmcsData.products.product;
      const updatedPlanPrices = {
        defenderPro: 0,
        defenderPremium: 0,
      };

      data.forEach((item) => {
        if (item.slug === "microsoft-defender-for-office-365-plan-1") {
          updatedPlanPrices.defenderPro = item.pricing.NPR.annually;
        } else if (item.slug === "microsoft-defender-for-office-365-plan-2") {
          updatedPlanPrices.defenderPremium = item.pricing.NPR.annually;
        }
      });

      setPlanPrices(updatedPlanPrices);
    };

    getPrices();
  }, []);

  return (
    <section className="bg-[#cfe0fc] py-10 sm:py-12 lg:py-16" id="plans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center pb-6">
            <h2
              className="text-center font-bold sm:font-medium text-[22px] sm:text-4xl md:text-5xl sm:leading-[44px] sm:items-center mb-0"
              id="plans"
            >
              {CONFIG.pageText.heading}
            </h2>
            <p className="text-center text-[#424B57] font-normal text-sm sm:text-base leading-6 md:text-lg max-w-[750px] ">
              {CONFIG.pageText.desc}
            </p>
          </div>
          <div className=" rounded-[36px] max-w-6xl mx-auto mt-4">
            {/* <div className="justify-between flex flex-row items-center py-2 px-1">
              <div className="flex flex-wrap items-center gap-3">
                {CONFIG.featureIcons.map((item) => (
                  <Image
                    key={item}
                    src={item}
                    width={48}
                    height={48}
                    alt={item}
                    className="h-auto w-auto"
                  />
                ))}
              </div>
              <p className="text-sm my-auto text-gray-600">
                {CONFIG.pageText.billedText}
              </p>
            </div> */}
            <div className="rounded-[24px] border border-white/50 bg-white p-4 shadow-[0_20px_80px_rgba(15,23,42,0.08)] sm:p-6 lg:p-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 flex flex-col lg:flex-row relative">
              {Object.entries(CONFIG.plansContent).map(([key, content]) => (
                <div
                  className="flex flex-col gap-6 py-6 lg:py-0 lg:px-6 relative w-full"
                  key={key}
                >
                  <div className="flex items-center gap-3">
                    <DefenderIcon />
                    <div>
                      <h3 className="font-semibold text-[18px] sm:text-[28px] leading-tight text-slate-900 max-w-sm">
                        {content.title}
                      </h3>
                      <p className="font-medium text-sm sm:text-base text-slate-500">
                        {content.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div className="flex items-end gap-2">
                      <span className="text-base md:text-2xl lg:text-[40px] font-semibold leading-none text-slate-900">
                        रु.
                      </span>
                      <p className="font-semibold text-3xl sm:text-[44px] leading-none text-slate-900">
                        {(planPrices[key] / 12).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="flex gap-2 items-center">
                      <p className="text-sm sm:text-base text-slate-500 font-semibold leading-none">
                        {/* Added 'leading-none' to remove extra spacing around the text */}
                        {CONFIG.pageText.rateNote}
                      </p>
                      <div className="flex items-center">
                        {/* <p className="line-through text-xs sm:text-sm text-slate-400">
                          {content.oldPriceLabel}
                        </p> */}
                        <span className="inline-flex items-center justify-center rounded-full bg-[#FF5A43] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white leading-none h-full">
                          {/* Changed to 'inline-flex items-center justify-center' and added 'leading-none' */}
                          {content.badgeLabel}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-500 mt-1">
                      {CONFIG.pageText.pricePrefix}
                      {planPrices[key]} today.
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link
                      href={content.link}
                      className="inline-flex w-full items-center justify-center rounded-full bg-[#2A446F] text-[#FFFFFF] px-6 py-3.5 text-sm font-medium transition-all ease-in-out duration-300 hover:scale-[1.03] whitespace-nowrap text-center"
                    >
                      {CONFIG.pageText.buyButton}
                    </Link>
                  </div>

                  <ul className="space-y-3 sm:space-y-4 font-normal text-sm sm:text-base leading-5 sm:leading-6 text-[#202020] pt-4">
                    {content.bullets.map((bullet, idx) => (
                      <li className="flex items-start gap-3" key={idx}>
                        <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2A446F] text-white p-0.5">
                          <Check size={14} />
                        </div>
                        <div className="leading-5 text-slate-700">{bullet}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
