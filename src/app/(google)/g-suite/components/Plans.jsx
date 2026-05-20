"use client";

import Image from "next/image";
import React, { useRef, useState, useMemo } from "react";

import whmcsData from "../../../../../data/whmcs.json";
import { poppinsfont } from "@/components/font/poppins";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";
import { useEffect } from "react";
import { GoogleWorkspaceWord } from "./NewHero";

function Plans() {
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    if (window?.innerWidth <= 768) {
      setIsPhone(true);
    }
  }, []);
  const [billingCycle, setBillingCycle] = useState("annually");

  const [updatedPrices, setUpdatedPrices] = useState({
    "business-starter": {
      monthly: 0,
      annually: 0,
    },
    "business-standard": {
      monthly: 0,
      annually: 0,
    },
    "business-plus": {
      monthly: 0,
      annually: 0,
    },
  });



  const ref = useRef(null);

  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const updatePageCount = () => {
      const pages = Math.ceil(container.scrollWidth / container.clientWidth);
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
        if (item.slug === "gsuite-business-starter") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-starter": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "gsuite-business-standard") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-standard": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "gsuite-business-plus") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-plus": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <section
      className="py-16 relative max-w-[100vw] overflow-hidden"

      id="plans"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="h-full w-full relative">
          <Image src="/images/optimized/g-suite/plansbg.svg" alt="background" fill className="object-cover object-center" />
        </div>
      </div>
      <div className="container relative z-30 mx-auto">
        <div className="mx-auto flex flex-col gap-4 items-center">
          <h2
            className={
              "text-center font-bold sm:font-bold md:font-medium sm:leading-11 text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
              poppinsfont
            }
            id="plans"
          >
            Get{" "}
            <GoogleWorkspaceWord />with Nest Nepal
          </h2>
          <h3
            className={
              "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-175 sm:mt-2" +
              poppinsfont
            }
          >
            Tailored Plans to Elevate and Empower Every Aspect of Your Online
            Presence.
          </h3>
        </div>
        <div className="flex justify-center my-8 gap-4">
          {pageCount > 1 && (
            <div className="flex justify-center my-8 gap-4">
              {Array.from({ length: pageCount }, (_, i) => (
                <button
                  key={i}
                  onClick={() => scrollToSlide(i)}
                  className={`h-2 rounded-full transition-all ${activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
                    }`}
                />
              ))}
            </div>
          )}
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
          <div
            className="w-full h-full flex mx-auto overflow-x-scroll"
            ref={ref}
            style={{ scrollbarWidth: "none" }}
          >
            <EachPlans
              height={"min-h-[1150px] bg-white!"}
              border="border-[2px] border-[#e5e7eb]"
              productTitle="Business Starter"
              productMoto="Look professional with a personalised email"
              renewOption={"different"}
              price={
                billingCycle === "monthly"
                  ? updatedPrices["business-starter"].monthly
                  : billingCycle === "annually"
                    ? 5988
                    : 0
              }
              billingCycle={billingCycle}
              buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-starter&billingcycle=annually&promocode=GOOGLENEW"
              duration="user/mo"
              buttonName={"Buy Now"}
              savings={
                billingCycle === "monthly"
                  ? "with a 1-mo term (No Savings)"
                  : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
              }
            >
              <div className={cn(dmsansfont)}>
                <div className="mt-8 space-y-5">
                  <div>
                    <h3 className="font-semibold">Storage</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i1.png"
                          width={25}
                          height={25}
                          alt="Google drive"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">
                            30GB Pooled&nbsp;
                          </span>
                          Storage per user
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Communicate</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i2.png"
                          width={25}
                          height={25}
                          alt="gmail"
                        />
                        <p className="text-sm">Secured & Personalized Gmail</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i3.png"
                          width={25}
                          height={25}
                          alt="google calendar"
                        />
                        <p className="text-sm">Always in Track with Schedule</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i4.png"
                          width={25}
                          height={25}
                          alt="google meet"
                        />
                        <p className="text-sm">
                          HD Video Calls{" "}
                          <span className="font-semibold">(100 Users)</span>
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i5.png"
                          width={25}
                          height={25}
                          alt="google chat"
                        />
                        <p className="text-sm">Gossip Secretly in your Group</p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Collaborate</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i6.png"
                          width={25}
                          height={25}
                          alt="google docs"
                        />
                        <p className="text-sm">Documents with Google Docs</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i7.png"
                          width={25}
                          height={25}
                          alt="google sheets"
                        />
                        <p className="text-sm">
                          Data Insights with Google Sheets
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i8.png"
                          width={25}
                          height={25}
                          alt="google slides"
                        />
                        <p className="text-sm">Present with Google Slides</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i9.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">Surveys, To-dos and Many More</p>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold">Control</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i10.png"
                          width={25}
                          height={25}
                          alt="google admin console"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Basic </span>
                          Security & Admin Control
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i11.png"
                          width={25}
                          height={25}
                          alt="google endpoint"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Standard </span>
                          Endpoint Management
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i12.png"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <s className="text-sm">Smart Search with Workspace</s>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i13.png"
                          width={25}
                          height={25}
                          alt="vault"
                        />
                        <s className="text-sm">Vault for eDiscovery</s>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i1.png"
                          width={25}
                          height={25}
                          alt="google drive"
                        />
                        <s className="text-sm">
                          Backup options for Drive and Gmail
                        </s>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </EachPlans>
            <EachPlans
              border="border-y-[2px] border-[#e5e7eb]"
              height={"min-h-[1150px] bg-white!"}
              productTitle="Business Standard"
              productMoto="Get all the tools your team needs to collaborate"
              renewOption={"different"}
              price={
                billingCycle === "monthly"
                  ? updatedPrices["business-standard"].monthly
                  : billingCycle === "annually"
                    ? updatedPrices["business-standard"].annually
                    : 0
              }
              billingCycle={billingCycle}
              buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-standard&billingcycle=annually&promocode=GOOGLENEW"
              duration="user/mo"
              buttonName={"Buy Now"}
              savings={
                billingCycle === "monthly"
                  ? "with a 1-mo term (No Savings)"
                  : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
              }
            >
              <div className={cn(dmsansfont)}>
                <div className="mt-8 space-y-5">
                  <div>
                    <h3 className="font-semibold">Storage</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i1.png"
                          width={25}
                          height={25}
                          alt="Google drive"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">
                            2TB Pooled&nbsp;
                          </span>
                          Storage per user
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Communicate</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i2.png"
                          width={25}
                          height={25}
                          alt="gmail"
                        />
                        <p className="text-sm">Secured & Personalized Gmail</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i3.png"
                          width={25}
                          height={25}
                          alt="google calendar"
                        />
                        <p className="text-sm">Always in Track with Schedule</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i4.png"
                          width={25}
                          height={25}
                          alt="google meet"
                        />
                        <p className="text-sm">
                          HD Video Calls with record{" "}
                          <span className="font-semibold">(150 Users)</span>
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i5.png"
                          width={25}
                          height={25}
                          alt="google chat"
                        />
                        <p className="text-sm">Gossip Secretly in your Group</p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Collaborate</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i6.png"
                          width={25}
                          height={25}
                          alt="google docs"
                        />
                        <p className="text-sm">Documents with Google Docs</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i7.png"
                          width={25}
                          height={25}
                          alt="google sheets"
                        />
                        <p className="text-sm">
                          Data Insights with Google Sheets
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i8.png"
                          width={25}
                          height={25}
                          alt="google slides"
                        />
                        <p className="text-sm">Present with Google Slides</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i9.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">Surveys, To-dos and Many More</p>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold">Control</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i10.png"
                          width={25}
                          height={25}
                          alt="google admin console"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Standard </span>
                          Security & Admin Control
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i11.png"
                          width={25}
                          height={25}
                          alt="google endpoint"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Standard </span>
                          Endpoint Management
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i12.png"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <p className="text-sm">Smart Search with Workspace</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i13.png"
                          width={25}
                          height={25}
                          alt="vault"
                        />
                        <s className="text-sm">Vault for eDiscovery</s>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i1.png"
                          width={25}
                          height={25}
                          alt="google drive"
                        />
                        <s className="text-sm">
                          Backup options for Drive and Gmail
                        </s>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </EachPlans>
            <EachPlans
              border="border-[2px] border-[#e5e7eb]"
              height={"min-h-[1150px] bg-white!"}
              productTitle="Business Plus"
              productMoto="Get the right set of tools for your growing online business"
              renewOption={"different"}
              price={
                billingCycle === "monthly"
                  ? updatedPrices["business-plus"].monthly
                  : billingCycle === "annually"
                    ? updatedPrices["business-plus"].annually
                    : 0
              }
              billingCycle={billingCycle}
              buyLink="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-plus&billingcycle=annually&promocode=GOOGLENEW"
              duration="user/mo"
              buttonName={"Buy Now"}
              featured={true}
              savings={
                billingCycle === "monthly"
                  ? "with a 1-mo term (No Savings)"
                  : billingCycle === "annually"
                    ? "with a 1-yr term (25% savings)"
                    : ""
              }
            >
              <div className={cn(dmsansfont)}>
                <div className="mt-8 space-y-5">
                  <div>
                    <h3 className="font-semibold">Storage</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i1.png"
                          width={25}
                          height={25}
                          alt="Google drive"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">
                            5TB Pooled&nbsp;
                          </span>
                          Storage per user
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Communicate</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i2.png"
                          width={25}
                          height={25}
                          alt="gmail"
                        />
                        <p className="text-sm">Secured & Personalized Gmail</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i3.png"
                          width={25}
                          height={25}
                          alt="google calendar"
                        />
                        <p className="text-sm">Always in Track with Schedule</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i4.png"
                          width={25}
                          height={25}
                          alt="google meet"
                        />
                        <p className="text-sm">
                          HD Video Calls with recording and attendance tracking{" "}
                          <span className="font-semibold">(250 Users)</span>
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i5.png"
                          width={25}
                          height={25}
                          alt="google chat"
                        />
                        <p className="text-sm">Gossip Secretly in your Group</p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Collaborate</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i6.png"
                          width={25}
                          height={25}
                          alt="google docs"
                        />
                        <p className="text-sm">Documents with Google Docs</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i7.png"
                          width={25}
                          height={25}
                          alt="google sheets"
                        />
                        <p className="text-sm">
                          Data Insights with Google Sheets
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i8.png"
                          width={25}
                          height={25}
                          alt="google slides"
                        />
                        <p className="text-sm">Present with Google Slides</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i9.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">Surveys, To-dos and Many More</p>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold">Control</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i10.png"
                          width={25}
                          height={25}
                          alt="google admin console"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Enhanced </span>
                          Security & Admin Control
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i11.png"
                          width={25}
                          height={25}
                          alt="google endpoint"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Advanced </span>
                          Endpoint Management
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i12.png"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <p className="text-sm">Smart Search with Workspace</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i13.png"
                          width={25}
                          height={25}
                          alt="vault"
                        />
                        <p className="text-sm">Vault for eDiscovery</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i1.png"
                          width={25}
                          height={25}
                          alt="google drive"
                        />
                        <s className="text-sm">
                          Backup options for Drive and Gmail
                        </s>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </EachPlans>
            <EachPlans
              height={"min-h-[1150px] bg-white!"}
              border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
              productTitle="Enterprise"
              productMoto="Use intelligent, cloud-based apps to collaborate"
              renewOption={"different"}
              price="X,XXX"
              buyLink="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2"
              duration="user/mo"
              buttonName="Get A Quotation"
              renews="Our team will contact you with a custom quote as per your requirements."
              savings="contact us for a custom quote"
            >
              <div className={cn(dmsansfont)}>
                <div className="mt-8 space-y-5">
                  <div>
                    <h3 className="font-semibold">Storage</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i1.png"
                          width={25}
                          height={25}
                          alt="Google drive"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">
                            5TB Pooled&nbsp;
                          </span>
                          Storage per user
                        </p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Communicate</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i2.png"
                          width={25}
                          height={25}
                          alt="gmail"
                        />
                        <p className="text-sm">Secured & Personalized Gmail</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i3.png"
                          width={25}
                          height={25}
                          alt="google calendar"
                        />
                        <p className="text-sm">Always in Track with Schedule</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i4.png"
                          width={25}
                          height={25}
                          alt="google meet"
                        />
                        <p className="text-sm">
                          HD Video Calls with recording, <br /> attendance tracking and
                          in-domain live streaming{" "}
                          <span className="font-semibold">(250/500 Users)</span>
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i5.png"
                          width={25}
                          height={25}
                          alt="google chat"
                        />
                        <p className="text-sm">Gossip Secretly in your Group</p>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Collaborate</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i6.png"
                          width={25}
                          height={25}
                          alt="google docs"
                        />
                        <p className="text-sm">Documents with Google Docs</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i7.png"
                          width={25}
                          height={25}
                          alt="google sheets"
                        />
                        <p className="text-sm">
                          Data Insights with Google Sheets
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i8.png"
                          width={25}
                          height={25}
                          alt="google slides"
                        />
                        <p className="text-sm">Present with Google Slides</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i9.png"
                          width={25}
                          height={25}
                          alt="google surveys"
                        />
                        <p className="text-sm">Surveys, To-dos and Many More</p>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold">Control</h3>
                    <ul className="space-y-3 mt-2">
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i10.png"
                          width={25}
                          height={25}
                          alt="google admin console"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Advanced </span>
                          Security & Admin Control
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i11.png"
                          width={25}
                          height={25}
                          alt="google endpoint"
                        />
                        <p className="text-sm">
                          <span className="font-semibold">Enterprise </span>
                          Endpoint Management
                        </p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i12.png"
                          width={25}
                          height={25}
                          alt="smart search"
                        />
                        <p className="text-sm">Smart Search with Workspace</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i13.png"
                          width={25}
                          height={25}
                          alt="vault"
                        />
                        <p className="text-sm">Vault for eDiscovery</p>
                      </li>
                      <li className="flex items-center gap-3">
                        <Image
                          src="/images/optimized/g-suite/i1.png"
                          width={25}
                          height={25}
                          alt="google drive"
                        />
                        <p className="text-sm">
                          Backup options for Drive and Gmail
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </EachPlans>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Plans;