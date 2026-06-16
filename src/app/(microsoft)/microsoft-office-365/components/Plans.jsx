"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import Image from "next/image";
import EachPlans from "@/components/reusables/universal/EachPlans";

function Plans() {
  const refFrom = "none";
  const activeOffer = "nestnew81";

  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "business-basic": {
      annually: 0,
    },
    "business-standard": {
      annually: 0,
    },
    "business-premium": {
      annually: 0,
    },
    "apps-for-business": {
      annually: 0,
    },
  });

  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const updatePageCount = () => {
      const pages = Math.round(container.scrollWidth / container.clientWidth);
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

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "business-basic-with-teams") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-basic": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "business-standard-1") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-standard": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "business-premium") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-premium": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "apps-for-business") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "apps-for-business": {
              annually: item.pricing.NPR.annually,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <section className="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
      <div className="container mx-auto">
        {/* ── Title ── */}
        <div className="mx-auto flex flex-col gap-2 sm:gap-2 items-center pb-10 md:pb-16">
          <h2
            className="text-center font-bold sm:font-bold sm:leading-[44px] text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0"
            id="plans"
          >
            Choose the Best{" "}
            <span className="ms-office-365-text-gradient">
              Microsoft 365 Plan{" "}
            </span>
            for Your Business
          </h2>
          <p className="md:text-xl text-center text-[#424B57] font-normal text-sm sm:text-base max-w-4xl">
            Simplify communication, collaboration, and productivity with Microsoft Office 365.
          </p>
        </div>

        {/* ── Dot pagination (mobile only) ── */}
        <div className="flex justify-center my-8 gap-4 lg:hidden">
          {pageCount > 1 &&
            Array.from({ length: pageCount }, (_, i) => (
              <button
                key={i}
                onClick={() => scrollToSlide(i)}
                aria-label={`Go to page ${i + 1}`}
                aria-current={activeIndex === i ? "page" : undefined}
                role="tab"
                className={`h-2 rounded-full transition-all ${activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
                  }`}
              >
                <span className="sr-only">
                  {activeIndex === i ? `Current page, ${i + 1}` : `Page ${i + 1}`}
                </span>
              </button>
            ))}
        </div>

        {/* ── Top bar: badges + billing toggle ── */}
        <div className="flex justify-between mb-4 items-center gap-10 flex-wrap">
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

          {/* Billing toggle */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-nowrap text-gray-600">
              Annual billing
            </span>
            <div className="flex items-center justify-center w-full relative">
              <div className="flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 relative items-center justify-center">
                <div
                  className={
                    billingCycle === "annually"
                      ? "whitespace-nowrap py-2 px-4 rounded-[36px] bg-gradient-to-r from-[#1A326D] to-[#045DC3] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[16px] font-[500] md:font-bold"
                      : "whitespace-nowrap py-2 px-4 rounded-[36px] transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[16px] font-[500] md:font-bold"
                  }
                  onClick={() => setBillingCycle("annually")}
                >
                  Annually
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Plan cards ── */}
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
          {/* Scroll container */}
          <div
            ref={ref}
            className="flex lg:grid lg:grid-cols-4 gap-4
                       overflow-x-auto bg-white snap-x snap-mandatory
                       pb-4 lg:pb-0 w-full rounded-[20px] h-full mx-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {/* Each card wrapper: full width on mobile, snaps into place */}
            <div className="snap-center shrink-0 w-[calc(100vw-2rem)] lg:w-auto">
              <EachPlans
                height={"h-auto"}
                productTitle="Business Basic"
                productMoto="Boost teamwork with Microsoft 365 Business Basic."
                price={updatedPrices["business-basic"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-basic-with-teams"
                duration="user/mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer ? "10% Savings" : "No Savings"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer ? "60% Savings" : "50% Savings"
                      : refFrom === activeOffer ? "80% Savings" : "70% Savings"
                }
              >
                <div>
                  <div className="mt-8 space-y-4">
                    <div>
                      <h3 className="font-semibold">Storage</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi1.svg" width={25} height={25} alt="Google drive" />
                          <p className="text-sm"><span className="font-semibold">1 TB&nbsp;</span>Cloud Storage</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Communicate</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi2.webp" width={25} height={25} alt="gmail" />
                          <p className="text-sm">Secured & Professional Email (50 GB Mailbox)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi3.png" width={25} height={25} alt="google calendar" />
                          <p className="text-sm">HD Video Calls and Online Meetings (Upto 300 users)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi4.svg" width={25} height={25} alt="google meet" />
                          <p className="text-sm">Shared Calendars and Scheduling</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Collaborate</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi5.png" width={25} height={25} alt="google docs" />
                          <p className="text-sm">Create and Edit Documents Online</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi6.png" width={25} height={25} alt="google sheets" />
                          <p className="text-sm">Advanced Data Analysis Online</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi7.png" width={25} height={25} alt="google slides" />
                          <p className="text-sm">Online Presentations</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi8.png" width={25} height={25} alt="google surveys" />
                          <p className="text-sm">Team Sites and Document Libraries</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Control</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi9.png" width={25} height={25} alt="google admin console" />
                          <p className="text-sm"><span className="font-semibold">Basic </span>Security & Admin Control</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi10.png" width={25} height={25} alt="google endpoint" />
                          <p className="text-sm"><span className="font-semibold">Standard </span>Endpoint Management</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi11.png" width={25} height={25} alt="smart search" />
                          <p className="text-sm">Basic Data Protection and Compliance</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
            </div>

            <div className="snap-center shrink-0 w-[calc(100vw-2rem)] lg:w-auto">
              <EachPlans
                height={"h-auto"}
                productTitle="Business Standard"
                productMoto="Achieve More with Microsoft 365 Business Standard."
                price={updatedPrices["business-standard"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-standard-1"
                duration="user/mo"
                buttonName="Buy Now"
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer ? "10% Savings" : "No Savings"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer ? "60% Savings" : "50% Savings"
                      : refFrom === activeOffer ? "80% Savings" : "70% Savings"
                }
              >
                <div>
                  <div className="mt-8 space-y-4">
                    <div>
                      <h3 className="font-semibold">Storage</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi1.svg" width={25} height={25} alt="Google drive" />
                          <p className="text-sm"><span className="font-semibold">1 TB&nbsp;</span>Cloud Storage</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Communicate</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi2.webp" width={25} height={25} alt="gmail" />
                          <p className="text-sm">Secured & Professional Email (50 GB Mailbox)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi3.png" width={25} height={25} alt="google calendar" />
                          <p className="text-sm">HD Video Calls and Online Meetings (Upto 300 users)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi4.svg" width={25} height={25} alt="google meet" />
                          <p className="text-sm">Shared Calendars and Scheduling</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Collaborate</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi5.png" width={25} height={25} alt="google docs" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi6.png" width={25} height={25} alt="google sheets" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi7.png" width={25} height={25} alt="google slides" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi8.png" width={25} height={25} alt="google surveys" />
                          <p className="text-sm">Team Sites and Document Libraries</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi12.png" width={25} height={25} alt="google surveys" />
                          <p className="text-sm">Advanced Database Management (PC Only)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi13.png" width={25} height={25} alt="google surveys" />
                          <p className="text-sm">Professional Publications (PC Only)</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Control</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi9.png" width={25} height={25} alt="google admin console" />
                          <p className="text-sm"><span className="font-semibold">Enhanced </span>Security & Admin Control</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi10.png" width={25} height={25} alt="google endpoint" />
                          <p className="text-sm"><span className="font-semibold">Standard </span>Endpoint Management</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi11.png" width={25} height={25} alt="smart search" />
                          <p className="text-sm">Basic Data Protection and Compliance</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi14.png" width={25} height={25} alt="smart search" />
                          <p className="text-sm">Appointment Scheduling</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
            </div>

            <div className="snap-center shrink-0 w-[calc(100vw-2rem)] lg:w-auto">
              <EachPlans
                border="border-[4px]! border-[#1A73E8] rounded-2xl"
                height={"h-auto"}
                productTitle="Business Premium"
                productMoto="Unlock success with Microsoft 365 Business Premium."
                featured={true}
                price={updatedPrices["business-premium"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-premium"
                duration="user/mo"
                buttonName="Buy Now"
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer ? "10% Savings" : "No Savings"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer ? "60% Savings" : "50% Savings"
                      : refFrom === activeOffer ? "80% Savings" : "70% Savings"
                }
              >
                <div>
                  <div className="mt-8 space-y-4">
                    <div>
                      <h3 className="font-semibold">Storage</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi1.svg" width={25} height={25} alt="Google drive" />
                          <p className="text-sm"><span className="font-semibold">1 TB&nbsp;</span>Cloud Storage</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Communicate</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi2.webp" width={25} height={25} alt="gmail" />
                          <p className="text-sm">Secured & Professional Email (50 GB Mailbox)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi3.png" width={25} height={25} alt="google calendar" />
                          <p className="text-sm">HD Video Calls and Online Meetings (Upto 300 users)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi4.svg" width={25} height={25} alt="google meet" />
                          <p className="text-sm">Shared Calendars and Scheduling</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Collaborate</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi5.png" width={25} height={25} alt="google docs" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi6.png" width={25} height={25} alt="google sheets" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi7.png" width={25} height={25} alt="google slides" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi8.png" width={25} height={25} alt="google surveys" />
                          <p className="text-sm">Team Sites and Document Libraries</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi12.png" width={25} height={25} alt="google surveys" />
                          <p className="text-sm">Advanced Database Management (PC Only)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi13.png" width={25} height={25} alt="google surveys" />
                          <p className="text-sm">Professional Publications (PC Only)</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Control</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi9.png" width={25} height={25} alt="google admin console" />
                          <p className="text-sm"><span className="font-semibold">Advanced </span>Security & Admin Control</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi10.png" width={25} height={25} alt="google endpoint" />
                          <p className="text-sm"><span className="font-semibold">Advanced </span>Device Management</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi15.png" width={25} height={25} alt="google endpoint" />
                          <p className="text-sm"><span className="font-semibold">Advanced </span>Data Encryption</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi11.png" width={25} height={25} alt="smart search" />
                          <p className="text-sm">Advanced Threat Protection</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi16.png" width={25} height={25} alt="smart search" />
                          <p className="text-sm">Identity and Access Management</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi17.svg" width={25} height={25} alt="smart search" />
                          <p className="text-sm">Intelligent Security Management</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
            </div>

            <div className="snap-center shrink-0 w-[calc(100vw-2rem)] lg:w-auto">
              <EachPlans
                height={"h-auto"}
                productTitle="Apps for business"
                productMoto="Transform your workflow with Microsoft 365 Apps for Business."
                price={updatedPrices["apps-for-business"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/microsoft-office-365/apps-for-business"
                duration="user/mo"
                buttonName="Buy Now"
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer ? "10% Savings" : "No Savings"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer ? "60% Savings" : "50% Savings"
                      : refFrom === activeOffer ? "80% Savings" : "70% Savings"
                }
              >
                <div>
                  <div className="mt-8 space-y-4">
                    <div>
                      <h3 className="font-semibold">Storage</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi1.svg" width={25} height={25} alt="Google drive" />
                          <p className="text-sm"><span className="font-semibold">1 TB&nbsp;</span>Cloud Storage</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Communicate</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <p className="text-sm">(No dedicated email or calendar services included)</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Collaborate</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi5.png" width={25} height={25} alt="google docs" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi6.png" width={25} height={25} alt="google sheets" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi7.png" width={25} height={25} alt="google slides" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi18.png" width={25} height={25} alt="google slides" />
                          <p className="text-sm">Full Desktop and Online Versions</p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Control</h3>
                      <ul className="space-y-2 mt-2">
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi9.png" width={25} height={25} alt="google admin console" />
                          <p className="text-sm"><span className="font-semibold">Basic </span>Admin Control</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi10.png" width={25} height={25} alt="google endpoint" />
                          <p className="text-sm"><span className="font-semibold">Advanced </span>Device Management (Optional Addon)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi15.png" width={25} height={25} alt="google endpoint" />
                          <p className="text-sm"><span className="font-semibold">Advanced </span>Data Encryption (Optional Addon)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi11.png" width={25} height={25} alt="smart search" />
                          <p className="text-sm">Advanced Threat Protection (Optional Addon)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi16.png" width={25} height={25} alt="smart search" />
                          <p className="text-sm">Identity and Access Management (Optional Addon)</p>
                        </li>
                        <li className="flex items-center gap-3">
                          <Image src="/images/optimized/microsoft-ltsc/pi17.svg" width={25} height={25} alt="smart search" />
                          <p className="text-sm">Intelligent Security Management</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </EachPlans>
            </div>
          </div>
        </div>

        {/* ── Footer note ── */}
        <div className="flex justify-between items-center gap-8 flex-wrap my-4 text-sm tracking-wide text-[#5F6368]">
          <p>All plans billed annually</p>
          <p>All Price in NPR</p>
        </div>

        <div className="lg:max-w-[90%] mx-auto mt-8 text-center text-sm">
          <p>
            Business Basic, Business Standard, and Business Premium plans can be purchased for a maximum of 300 users.
            There is no minimum or maximum user limit for Enterprise plans. Microsoft 365 customers may have access to
            additional features for a limited promotional period.
          </p>
        </div>

        <div className="grid md:grid-cols-3 mt-16"></div>
      </div>
    </section>
  );
}

export default Plans;