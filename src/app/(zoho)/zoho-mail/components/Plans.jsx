"use client";

import React, { useState, useRef, useMemo, useEffect } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";

function Plans() {
  const [billingCycle, setBillingCycle] = useState("annually");
  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [updatedPrices, setUpdatedPrices] = useState({
    "mail-lite-5": {
      annually: 0,
    },
    "mail-lite-10": {
      annually: 0,
    },
    "mail-premium": {
      annually: 0,
    },
  });

  const ref = useRef(null);

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "zoho-mail-lite") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-lite-5": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "mail-lite-10-gb") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-lite-10": {
              annually: item.pricing.NPR.annually,
            },
          }));
        } else if (item.slug === "zoho-mail-premium") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-premium": {
              annually: item.pricing.NPR.annually,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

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

  return (
    <>
      <section
        className="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden"
        id="plans"
      >
        <div className="container mx-auto">
          <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              className={
                "text-center font-bold sm:leading-[44px] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose the Best <span className="text-[#2E6BC3]">Zoho Mail</span> for Your Business
            </h2>
            <h3
              className={
                "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-[750px] md:mt-2 " +
                poppinsfont
              }
            >
              Select the perfect plan to optimize email management and enhance teamwork.
            </h3>
          </div>
          <div className="flex justify-center my-8 gap-4">
            {pageCount > 1 && (
              <div className="flex justify-center my-8 gap-4">
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToSlide(i)}
                    className={`h-2 rounded-full transition-all ${
                      activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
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
                height={"min-h-[1340px]"}
                border="border-[2px] border-[#e5e7eb]"
                productTitle="Mail Lite - 5 GB"
                productMoto="Upgrade to Zoho Mail's 5GB package for a professional email solution that's both personalized and cost-effective solution."
                price={updatedPrices["mail-lite-5"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/zoho-mail/zoho-mail-lite?billingcycle=annually"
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
                {mailLite5?.map((item, index) => (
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
                border="border-y-[2px] border-[#e5e7eb]"
                height={"min-h-[1340px]"}
                productTitle="Mail Lite - 10 GB"
                productMoto="Store 10GB per user and keep your team's email flowing smoothly. Zoho Mail helps you collaborate and get work done faster."
                price={updatedPrices["mail-lite-10"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/zoho-mail/mail-lite-10-gb?billingcycle=annually"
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
                {mailLite10?.map((item, index) => (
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
                height={"min-h-[1340px]"}
                border="border-[2px] border-[#e5e7eb]"
                productTitle="Mail Premium - 50 GB"
                productMoto="Unlock next-level teamwork with Zoho and collaborate in real-time, automate tasks, and boost productivity - all within the Zoho suite."
                price={updatedPrices["mail-premium"].annually}
                billingCycle={billingCycle}
                buyLink="https://myaccount.nestwebhost.com/store/zoho-mail/zoho-mail-premium?billingcycle=annually"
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
                {mailPremium?.map((item, index) => (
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
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Plans;

const mailLite5 = [
  {
    feature: "<b>5 GB</b> Mail Storage per user",
    bg: "",
  },
  {
    feature: "<b>Email</b> Routing",
    bg: "",
  },
  {
    feature: "<b>Email and Folder</b> Sharing",
    bg: "",
  },
  {
    feature: "<b>Streams</b> - Collaboration Tool",
    bg: "",
  },
  {
    feature: "<b>Offline</b> Access",
    bg: "",
  },
  {
    feature: "<b>Email</b> Recall",
    bg: "",
  },
  {
    feature: "<b>eWidget</b> and Developer Space",
    bg: "",
  },
  {
    feature: "<b>Tasks, Notes</b> and Bookmarks",
    bg: "",
  },

  {
    feature: "<b>Huge Attachments</b> up to 250 MB",
    bg: "",
  },
  {
    feature: "<b>Exchange</b> ActiveSync",
    bg: "",
  },
  {
    feature: "<b>Mobile Apps</b> for iOS and Android",
    bg: "",
  },
  {
    feature: "<b>Shared</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Group</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Appointment</b> Scheduling",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> Sync",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> on Mobile",
    bg: "",
  },
  {
    feature: "<b>Resource</b> Booking",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>Email Hosting</b> for Multiple Domains",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>IMAP/POP/SMTP</b> Access in Email Clients",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>SecurePass</b> Email",
    bg: "bg-[#BBFFAA]",
  },
];

const mailLite10 = [
  {
    feature: "<b>10 GB</b> Mail Storage per user",
    bg: "",
  },
  {
    feature: "<b>Email</b> Routing",
    bg: "",
  },
  {
    feature: "<b>Email and Folder</b> Sharing",
    bg: "",
  },
  {
    feature: "<b>Streams</b> - Collaboration Tool",
    bg: "",
  },
  {
    feature: "<b>Offline</b> Access",
    bg: "",
  },
  {
    feature: "<b>Email</b> Recall",
    bg: "",
  },
  {
    feature: "<b>eWidget</b> and Developer Space",
    bg: "",
  },
  {
    feature: "<b>Tasks, Notes</b> and Bookmarks",
    bg: "",
  },

  {
    feature: "<b>Huge Attachments</b> up to 250 MB",
    bg: "",
  },
  {
    feature: "<b>Exchange</b> ActiveSync",
    bg: "",
  },
  {
    feature: "<b>Mobile Apps</b> for iOS and Android",
    bg: "",
  },
  {
    feature: "<b>Shared</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Group</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Appointment</b> Scheduling",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> Sync",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> on Mobile",
    bg: "",
  },
  {
    feature: "<b>Resource</b> Booking",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>Email Hosting</b> for Multiple Domains",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>IMAP/POP/SMTP</b> Access in Email Clients",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>SecurePass</b> Email",
    bg: "bg-[#BBFFAA]",
  },
];

const mailPremium = [
  {
    feature: "<b>Email Hosting</b> for Multiple Domains",
    bg: "",
  },
  {
    feature: "<b>Domain</b> Aliases",
    bg: "",
  },
  {
    feature: "<b>Email</b> Routing",
    bg: "",
  },
  {
    feature: "<b>Email and Folder</b> Sharing",
    bg: "",
  },
  {
    feature: "<b>Streams</b> - Collaboration Tool",
    bg: "",
  },
  {
    feature: "<b>Offline</b> Access",
    bg: "",
  },
  {
    feature: "<b>SecurePass</b> Email",
    bg: "",
  },
  {
    feature: "<b>Email</b> Recall",
    bg: "",
  },
  {
    feature: "<b>eWidget</b> and Developer Space",
    bg: "",
  },
  {
    feature: "<b>Tasks, Notes</b> and Bookmarks",
    bg: "",
  },
  {
    feature: "<b>IMAP/POP</b> Access in Email Clients",
    bg: "",
  },
  {
    feature: "<b>Huge Attachments</b> up to 1 GB",
    bg: "",
  },
  {
    feature: "<b>Exchange</b> ActiveSync",
    bg: "",
  },
  {
    feature: "<b>Mobile Apps</b> for iOS and Android",
    bg: "",
  },
  {
    feature: "<b>Shared</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Group</b> Calendars",
    bg: "",
  },
  {
    feature: "<b>Appointment</b> Scheduling",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> Sync",
    bg: "",
  },
  {
    feature: "<b>Calendar</b> on Mobile",
    bg: "",
  },
  {
    feature: "<b>Resource</b> Booking",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>Archival</b> and eDiscovery",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Email Backup</b> and Restoration",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>White</b> Labeling",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>S-MIME</b>",
    bg: "bg-[#BBFFAA]",
  },
];
