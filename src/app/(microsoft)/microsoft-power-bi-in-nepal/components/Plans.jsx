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
<<<<<<< Updated upstream
    heading: "Choose the Right <span class='bg-linear-to-r from-[#FFAA00] to-[#F56F00] bg-clip-text text-transparent font-bold'> Power BI </span> Plan with Nest Nepal",
    className:
      "bg-linear-to-r from-[#FFAF0F]/30 to-[#FF7605]/30 text-[#1C1C1C]",
=======
    heading: "Choose the Right <span class='bg-gradient-to-r from-[#FFAA00] to-[#F56F00] bg-clip-text text-transparent font-bold'> Power BI </span> Plan with Nest Nepal",
    className:
      "bg-gradient-to-r from-[#FFAF0F]/30 to-[#FF7605]/30 text-[#1C1C1C]",
>>>>>>> Stashed changes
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
      className="mt-8"
      id="plans"
    >
      <div className="container mx-auto my-6">
        <div className="relative overflow-hidden">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 text-center pb-6">
            {/* FIXED: Added dangerouslySetInnerHTML and raw HTML attributes to render the gradient span */}
            <h2
              className="text-center font-bold sm:font-medium text-[22px] md:text-4xl sm:leading-[44px] sm:items-center mb-0"
              id="plans"
              dangerouslySetInnerHTML={{ __html: CONFIG.pageText.heading }}
            />
            <p className="text-center text-[#393939] font-normal text-sm sm:text-base leading-6 md:text-lg max-w-[750px] sm:mt-2">
              {CONFIG.pageText.subtitle}
            </p>
          </div>
          <div className="pt-3 p-5 rounded-[36px] mt-8">
            <div className="justify-between flex flex-row items-center py-2 px-1">

              <div className="flex justify-between mb-4 items-center gap-4 flex-wrap">
                {/* Trust badges */}
                <div className="flex gap-4 items-center flex-wrap">
                  <p className="flex gap-2 items-center text-sm">
                    <span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.8382 6.51795C11.1341 6.22119 11.1341 5.74004 10.8382 5.44327C10.5423 5.14651 10.0625 5.14651 9.76649 5.44327L7.47109 7.74518L6.45669 6.72784C6.16077 6.43106 5.68098 6.43105 5.38505 6.7278C5.08911 7.02455 5.08909 7.50571 5.38501 7.80248L6.93244 9.3544L6.93524 9.35723C7.23117 9.654 7.71096 9.654 8.00688 9.35723L10.8382 6.51795Z" fill="#9D9EA4" />
                        <path fillRule="evenodd" clipRule="evenodd" d="M1.00313 4.4006C0.957265 3.57273 1.41895 2.80035 2.16866 2.45073L7.01856 0.188965C7.54876 -0.0582929 8.15976 -0.0631121 8.69377 0.175751L13.8024 2.46086C14.5681 2.80335 15.0434 3.58445 14.9969 4.42395L14.991 4.52938C14.7631 8.64456 12.9301 12.7809 9.22471 14.5639C8.6685 14.8316 8.18618 15 7.85317 15C7.51519 15 7.03626 14.8265 6.48985 14.5519C2.94198 12.7689 1.24391 8.74698 1.02378 4.77339L1.00313 4.4006ZM13.4837 4.33964L13.4778 4.44508C13.267 8.2506 11.5897 11.7402 8.56908 13.1937C8.32818 13.3096 8.13375 13.389 7.98661 13.437C7.92403 13.4574 7.88085 13.4685 7.85483 13.4744C7.83022 13.4685 7.7902 13.4578 7.73294 13.4384C7.5912 13.3906 7.40293 13.3108 7.16886 13.1932C4.29874 11.7507 2.74115 8.37464 2.53698 4.68909L2.51633 4.3163C2.50486 4.10933 2.62028 3.91624 2.80771 3.82883L7.65761 1.56707C7.79016 1.50525 7.94291 1.50405 8.07642 1.56377L13.1851 3.84887C13.3765 3.9345 13.4953 4.12977 13.4837 4.33964Z" fill="#9D9EA4" />
                      </svg>
                    </span>
                    30-day money-back guarantee
                  </p>
                  <p className="flex gap-2 items-center text-sm">
                    <span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M2.25 6C2.25 2.82436 4.82436 0.25 8 0.25C11.1756 0.25 13.75 2.82436 13.75 6C13.75 6.0479 13.7455 6.09474 13.7369 6.14015C14.4768 6.43355 15 7.15568 15 8V10C15 10.8393 14.483 11.5579 13.75 11.8546V12C13.75 13.7949 12.2949 15.25 10.5 15.25H9.5C9.08579 15.25 8.75 14.9142 8.75 14.5C8.75 14.0857 9.08579 13.75 9.5 13.75H10.5C11.4665 13.75 12.25 12.9665 12.25 12V11.8546C11.517 11.5579 11 10.8393 11 10V8C11 7.15568 11.5232 6.43355 12.2631 6.14015C12.2545 6.09474 12.25 6.0479 12.25 6C12.25 3.65279 10.3472 1.75 8 1.75C5.65279 1.75 3.75 3.65279 3.75 6V6.14538C4.48296 6.44207 5 7.16066 5 8V10C5 11.1045 4.10457 12 3 12C1.89543 12 1 11.1045 1 10V8C1 7.16066 1.51704 6.44207 2.25 6.14538V6ZM3.5 10V8C3.5 7.72386 3.27614 7.5 3 7.5C2.72386 7.5 2.5 7.72386 2.5 8V10C2.5 10.2761 2.72386 10.5 3 10.5C3.27614 10.5 3.5 10.2761 3.5 10ZM13.5 8V10C13.5 10.2761 13.2761 10.5 13 10.5C12.7239 10.5 12.5 10.2761 12.5 10V8C12.5 7.72386 12.7239 7.5 13 7.5C13.2761 7.5 13.5 7.72386 13.5 8Z" fill="#9D9EA4" />
                      </svg>
                    </span>
                    24/7 support
                  </p>
                  <p className="flex gap-2 items-center text-sm">
                    <span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.75016 2C8.75016 1.58579 9.08595 1.25 9.50016 1.25H12.5557C12.9699 1.25 13.3057 1.58579 13.3057 2C13.3057 2.41421 12.9699 2.75 12.5557 2.75H11.7471C12.0238 3.00171 12.3374 3.29786 12.6925 3.64647C15.1398 6.04929 15.1398 9.95082 12.6925 12.3536C11.8277 13.2027 10.7722 13.7508 9.66324 13.9979C9.25894 14.0879 8.85817 13.8332 8.76811 13.4289C8.67804 13.0246 8.93278 12.6238 9.33708 12.5338C10.1828 12.3453 10.9843 11.9286 11.6416 11.2833C13.49 9.46841 13.49 6.5317 11.6416 4.71681C11.0562 4.14204 10.6004 3.72757 10.2502 3.42963V5.00003C10.2502 5.41424 9.91437 5.75003 9.50016 5.75003C9.08595 5.75003 8.75016 5.41424 8.75016 5.00003V2Z" fill="#9D9EA4" />
                        <path d="M7.23249 2.57146C7.32256 2.97576 7.06782 3.37653 6.66352 3.46659C5.81776 3.655 5.01625 4.07176 4.35902 4.71705C2.51054 6.53193 2.51054 9.46865 4.35902 11.2836C4.94443 11.8584 5.40023 12.2728 5.75044 12.5708V11.0005C5.75044 10.5863 6.08622 10.2505 6.50044 10.2505C6.91465 10.2505 7.25044 10.5863 7.25044 11.0005V14.0004C7.25044 14.4146 6.91465 14.7504 6.50044 14.7504H3.44488C3.03067 14.7504 2.69488 14.4146 2.69488 14.0004C2.69488 13.5862 3.03067 13.2504 3.44488 13.2504H4.25352C3.97677 12.9987 3.6632 12.7025 3.30813 12.3539C0.860833 9.95106 0.860834 6.04952 3.30813 3.64671C4.1729 2.79765 5.22843 2.24952 6.33736 2.00248C6.74166 1.91241 7.14243 2.16715 7.23249 2.57146Z" fill="#9D9EA4" />
                      </svg>
                    </span>
                    Cancel anytime
                  </p>
                </div>


              </div>
              {/* Billing toggle */}
              <div className="flex items-center gap-2 select-none">
                {/* Discount Badge */}
                <span className="text-sm text-[#2EA254] px-2.5 py-1 rounded-full">
                  (Save 70%)
                </span>

                {/* Annual Pill Button */}
                <div className="p-1 rounded-full border border-gray-200">
                  <button
                    type="button"
<<<<<<< Updated upstream
                    className="bg-linear-to-r from-[#FFD74E] to-[#FF7C05] text-[#141414] font-medium text-sm px-5 py-1.5 rounded-full"
=======
                    className="bg-gradient-to-r from-[#FFD74E] to-[#FF7C05] text-[#141414] font-medium text-sm px-5 py-1.5 rounded-full"
>>>>>>> Stashed changes
                  >
                    Annual
                  </button>
                </div>
              </div>
            </div>
            <div className="rounded-[24px] border border-white/50 bg-white p-4  sm:p-6 lg:p-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 flex flex-col lg:flex-row ">
              {Object.entries(CONFIG.plansContent).map(([key, content]) => (
                <div
                  className="flex flex-col gap-2 py-6 lg:py-0 lg:px-6 w-full"
                  key={key}
                >
                  <div className="flex items-center gap-3">
                    <div>
                      <h3 className="font-semibold text-[18px] sm:text-[28px] leading-tight text-[#202124]">
                        {content.title}
                      </h3>
                      <p className="font-medium text-sm sm:text-base text-[#141414]">
                        {content.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-end gap-2">
                    <span className="text-base md:text-2xl lg:text-[40px] font-semibold leading-none text-[#202124]">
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
<<<<<<< Updated upstream
                      className="inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-[#FFD74E] to-[#FF7C05] px-6 py-4 text-sm font-semibold text-slate-950 shadow-sm transition hover:scale-[1.02]"
=======
                      className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#FFD74E] to-[#FF7C05] px-6 py-4 text-sm font-semibold text-slate-950 shadow-sm transition hover:scale-[1.02]"
>>>>>>> Stashed changes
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
          {/* ── Footer note ── */}
          <div className="flex justify-between container items-center gap-8 flex-wrap my-4 text-sm tracking-wide text-[#5F6368]">
            <p>All plans billed annually</p>
            <p>All Price in NPR</p>
          </div>

          <div className="lg:max-w-[85%] mx-auto mt-8 text-center text-sm text-[#515151]">
            <p>
              Business Basic, Business Standard, and Business Premium plans can be purchased for a maximum of 300 users.
              There is no minimum or maximum user limit for Enterprise plans. Microsoft 365 customers may have access to
              additional features for a limited promotional period.
            </p>
          </div>

          <div className="grid md:grid-cols-3 mt-16"></div>
        </div>
      </div>
    </section>
  );
};

export default Plans;