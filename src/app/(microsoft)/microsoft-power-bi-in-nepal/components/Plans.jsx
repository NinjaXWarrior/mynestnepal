"use client";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import "./Plans.css";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import whmcsData from "../../../../../data/whmcs.json";

gsap.registerPlugin(MotionPathPlugin);

const CONFIG = {
  pageText: {
    heading: "Choose the Right Power BI Plan with Nest Nepal",
    subtitle:
      "Select the right Power BI license to turn data into useful business intelligence. ",
    billedText: "All plans billed monthly",
    rateNote: "user/month",
    pricePrefix: "You pay Rs.",
    buyButton: "Buy Now",
    iconAlt: "Power BI feature icon",
  },
  // Hardcoded the explicit paths to make asset loading transparent and reliable
  featureIcons: [
    { src: "/revamp/p1.svg", name: "Feature 1" },
    { src: "/revamp/p2.svg", name: "Feature 2" },
    { src: "/revamp/p3.svg", name: "Feature 3" },
    { src: "/revamp/p4.svg", name: "Feature 4" },
    { src: "/revamp/p5.svg", name: "Feature 5" },
    { src: "/revamp/p6.svg", name: "Feature 6" },
  ],
  plansContent: {
    powerbiPro: {
      title: "Power BI Pro",
      description: "Publish Reports From Your Fingertips.",
      oldPriceLabel: "रु. 2250",
      badgeLabel: "30 Days",
      bullets: [
        "Ideal for businesses seeking modern, self-service analytics.",
        "Full access to Power BI features, including real-time dashboards & interactive insights.",
        "Mobile access and unlimited secure sharing & collaboration across your team.",
        "Local customer support for setup, licensing, and troubleshooting.",
      ],
      link: "https://myaccount.nestwebhost.com/store/microsoft-office-365/power-bi-pro",
    },
    powerbiPremium: {
      title: "Power BI Premium",
      description: "License To Access Enterprise-Scale Features.",
      oldPriceLabel: "रु. 3550",
      badgeLabel: "30 Days",
      bullets: [
        "Ideal for organizations seeking flexibility to license Power BI features on a per-user basis.",
        "Includes all features available with Power BI Pro, plus advanced AI, prep for big data, & more.",
        "Access larger data model sizes with more frequent refreshes.",
        "Local customer support for setup, license, and troubleshooting.",
      ],
      link: "https://myaccount.nestwebhost.com/store/microsoft-office-365/power-bi-premium",
    },
  },
};

const Plans = () => {
  const [planPrices, setPlanPrices] = useState({
    powerbiPro: 0,
    powerbiPremium: 0,
  });

  useEffect(() => {
    const getPrices = () => {
      const data = whmcsData.products.product;
      const updatedPlanPrices = {
        powerbiPro: 0,
        powerbiPremium: 0,
      };

      data.forEach((item) => {
        if (item.slug === "power-bi-pro") {
          updatedPlanPrices.powerbiPro = item.pricing.NPR.annually;
        } else if (item.slug === "power-bi-premium") {
          updatedPlanPrices.powerbiPremium = item.pricing.NPR.annually;
        }
      });

      setPlanPrices(updatedPlanPrices);
    };

    getPrices();
  }, []);

  return (
    <section
      className="bg-gradient-to-tr from-[#F6FAE5] via-[#F9EDD9] to-[#F8E0C7] py-10 sm:py-12 lg:py-16"
      id="plans"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 my-6">
        <div className="relative overflow-hidden">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 text-center pb-6">
            <h2
              className="text-center font-bold sm:font-medium text-[22px] sm:text-4xl md:text-5xl sm:leading-[44px] sm:items-center mb-0"
              id="plans"
            >
              {CONFIG.pageText.heading}
            </h2>
            <h3 className="text-center text-[#424B57] font-normal text-sm sm:text-base leading-6 md:text-lg max-w-[750px] sm:mt-2">
              {CONFIG.pageText.subtitle}
            </h3>
          </div>
          <div className="bg-[#F8F9FA] pt-3 p-5 rounded-[36px] mt-8">
            <div className="justify-between flex flex-row items-center py-2 px-1">
              {/* Displaying feature icons using explicit source definitions */}
              <div className="flex flex-wrap items-center gap-3">
                {CONFIG.featureIcons.map((icon, index) => (
                  <Image
                    key={index}
                    src={icon.src}
                    width={48}
                    height={48}
                    alt={`${CONFIG.pageText.iconAlt} - ${icon.name}`}
                    className="h-auto w-auto"
                  />
                ))}
              </div>
              <p className="text-sm my-auto text-gray-600">
                {CONFIG.pageText.billedText}
              </p>
            </div>
            <div className="rounded-[24px] border border-white/50 bg-white p-4 shadow-[0_20px_80px_rgba(15,23,42,0.08)] sm:p-6 lg:p-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 flex flex-col lg:flex-row ">
              {Object.entries(CONFIG.plansContent).map(([key, content]) => (
                <div
                  className="flex flex-col gap-2 py-6 lg:py-0 lg:px-6 w-full"
                  key={key}
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/optimized/power-bi/powericon.png"
                      height={40}
                      width={40}
                      alt="Power BI"
                      className="h-10 w-10"
                    />
                    <div>
                      <h3 className="font-semibold text-[18px] sm:text-[28px] leading-tight text-slate-900">
                        {content.title}
                      </h3>
                      <p className="font-medium text-sm sm:text-base text-slate-500">
                        {content.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-end gap-2">
                    <span className="text-base md:text-2xl lg:text-[40px] font-semibold leading-none text-slate-900">
                      रु.
                    </span>
                    <p className="font-semibold text-3xl sm:text-[44px] leading-none text-slate-900">
                      {(planPrices[key] / 12).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex gap-2 items-center">
                    <p className="text-sm sm:text-base text-slate-500 font-semibold leading-none">
                      {CONFIG.pageText.rateNote}
                    </p>
                    <div className="flex items-center">
                      <span className="inline-flex items-center justify-center rounded-full bg-[#FF5A43] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white leading-none h-full">
                        {content.badgeLabel}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-500">
                    {CONFIG.pageText.pricePrefix}
                    {planPrices[key]} today.
                  </p>

                  <div className="mt-4">
                    <Link
                      href={content.link}
                      target="_blank"
                      className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#FFD74E] to-[#FF7C05] px-6 py-4 text-sm font-semibold text-slate-950 shadow-sm transition hover:scale-[1.02]"
                    >
                      {CONFIG.pageText.buyButton}
                    </Link>
                  </div>

                  {content.bullets.map((bullet, idx) => (
                    <li className="flex items-start gap-3" key={idx}>
                      <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFD74E] text-slate-950">
                        <Check size={16} />
                      </div>
                      <div className="justify-center my-auto leading-5">
                        {bullet}
                      </div>
                    </li>
                  ))}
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
