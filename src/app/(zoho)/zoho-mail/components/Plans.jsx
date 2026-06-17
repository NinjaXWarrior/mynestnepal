"use client";

import React, { useState, useRef, useMemo, useEffect } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import EachPlans from "@/components/reusables/universal/EachPlans";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

function Plans() {
  const [billingCycle, setBillingCycle] = useState(
    "annually"
  );
  const [updatedPrices, setUpdatedPrices] = useState({
    "mail-lite-5": { annually: 0, triennially: 0 },
    "mail-lite-10": { annually: 0, triennially: 0 },
    "mail-premium": { annually: 0, triennially: 0 },
  });

  const ref = useRef(null);

  // Fetch prices from whmcs.json (for both annually and triennially)
  useMemo(() => {
    const data = whmcsData.products.product;

    data.forEach((item) => {
      const slug = item.slug;
      const pricing = item.pricing?.NPR;
      if (!pricing) return;

      let key = "";
      if (slug === "zoho-mail-lite") key = "mail-lite-5";
      else if (slug === "mail-lite-10-gb") key = "mail-lite-10";
      else if (slug === "zoho-mail-premium") key = "mail-premium";
      else return;

      setUpdatedPrices((prev) => ({
        ...prev,
        [key]: {
          annually: pricing.annually || 0,
          triennially: pricing.triennially || pricing.annually * 2.5, // fallback if missing
        },
      }));
    });
  }, []);

  // Safari overscroll prevention (same as CRM)
  const handleMouseOver = () => {
    const html = document.querySelector("html");
    if (html) html.style.overscrollBehaviorX = "none";
    const body = document.querySelector("body");
    if (body) body.style.overscrollBehaviorX = "none";
    if (window?.safari) {
      history.pushState(null, null, location.href);
      window.onpopstate = function () {
        history.go(1);
      };
    }
  };

  const handleMouseOut = () => {
    const html = document.querySelector("html");
    if (html) html.style.overscrollBehaviorX = "auto";
    const body = document.querySelector("body");
    if (body) body.style.overscrollBehaviorX = "auto";
  };

  return (
    <section
      className="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden"
      id="plans"
    >
      <div className="container mx-auto">
        {/* Heading & Subtitle */}
        <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
          <h2
            className={
              "text-center font-bold sm:leading-11 sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0"
            }
          >
            Choose the Best{" "}
            <span className="bg-[#2267ee] text-transparent bg-clip-text">
              Zoho Mail
            </span>{" "}
            for Your Business
          </h2>
          <h3
            className={
              "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-187.5 md:mt-2"
            }
          >
            Select the perfect plan to optimize email management and enhance
            teamwork.
          </h3>
        </div>

        {/* Billing Cycle Toggle (like CRM) */}
        <div className="flex justify-between mt-10 items-center gap-10 flex-wrap">
          {/* Optional: if you want a tab switcher like "Email & Collaboration Suite" / "Additional Purchase", add it here.
              For now we only keep the billing toggle. */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-nowrap text-gray-600">
              {billingCycle === "annually"
                ? "Annual (Save 25%)"
                : "Triennial (Save 40%)"}
            </span>

            <div className="flex items-center justify-center w-full relative">
              <div className="flex bg-transparent border border-gray-300 bg-white rounded-[46px] px-1 py-1 relative items-center justify-center">
                <div
                  className={
                    billingCycle === "annually"
                      ? "whitespace-nowrap py-2 px-4 rounded-[36px] bg-[#0067FF] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[16px] font-[500] md:font-bold"
                      : "whitespace-nowrap py-2 px-4 rounded-[36px] transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[16px] font-[500] md:font-bold"
                  }
                  onClick={() => setBillingCycle("annually")}
                >
                  Annually
                </div>
                <div
                  className={
                    billingCycle === "triennially"
                      ? "whitespace-nowrap py-2 px-4 rounded-[36px] bg-[#0067FF] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[16px] font-[500] md:font-bold"
                      : "whitespace-nowrap py-2 px-4 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[16px] font-[500] md:font-bold"
                  }
                  onClick={() => setBillingCycle("triennially")}
                >
                  Tri-Annually
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Plans */}
        <div
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
          className="relative bg-white"
        >
          <div
            className="w-full h-full flex mx-auto overflow-x-scroll mt-4"
            ref={ref}
            style={{ scrollbarWidth: "none" }}
          >
            {/* Plan 1: Mail Lite 5GB */}
            <EachPlans
              height={""}
              border=""
              activeBtn="bg-[#0067FF]"
              inActiveBtn="border-[#DADCE0] text-[#0067FF]"
              productTitle="Mail Lite - 5 GB"
              productMoto="Upgrade to Zoho Mail's 5GB package for a professional email solution that's both personalized and cost-effective solution."
              price={updatedPrices["mail-lite-5"][billingCycle]}
              billingCycle={billingCycle}
              buyLink={`https://myaccount.nestwebhost.com/store/zoho-mail/zoho-mail-lite?billingcycle=${billingCycle}`}
              duration="user/mo"
              buttonName="Buy Now"
              savings={
                billingCycle === "annually"
                  ? "25% Savings"
                  : "40% Savings"
              }
            >
              {mailLite5.map((item, index) => (
                <ul key={index} className="space-y-1 mt-4">
                  {item.divider ? (
                    <div className="min-h-[1px] w-full bg-gray-200"></div>
                  ) : (
                    <li className="flex items-center justify-start gap-1">
                      <Check size={18} color="#00A871" strokeWidth={2} />
                      <div
                        className={cn(item.bg, "text-sm")}
                        dangerouslySetInnerHTML={{ __html: item.feature }}
                      />
                    </li>
                  )}
                </ul>
              ))}
            </EachPlans>

            {/* Plan 2: Mail Lite 10GB */}
            <EachPlans
              height={""}
              border=""
              activeBtn="bg-[#0067FF]"
              inActiveBtn="border-[#DADCE0] text-[#0067FF]"
              productTitle="Mail Lite - 10 GB"
              featured={true}
              productMoto="Store 10GB per user and keep your team's email flowing smoothly. Zoho Mail helps you collaborate and get work done faster."
              price={updatedPrices["mail-lite-10"][billingCycle]}
              billingCycle={billingCycle}
              buyLink={`https://myaccount.nestwebhost.com/store/zoho-mail/mail-lite-10-gb?billingcycle=${billingCycle}`}
              duration="user/mo"
              buttonName="Buy Now"
              savings={
                billingCycle === "annually"
                  ? "25% Savings"
                  : "40% Savings"
              }
            >
              {mailLite10.map((item, index) => (
                <ul key={index} className="space-y-1 mt-4">
                  {item.divider ? (
                    <div className="min-h-[1px] w-full bg-gray-200"></div>
                  ) : (
                    <li className="flex items-center justify-start gap-1">
                      <Check size={18} color="#00A871" strokeWidth={2} />
                      <div
                        className={cn(item.bg, "text-sm")}
                        dangerouslySetInnerHTML={{ __html: item.feature }}
                      />
                    </li>
                  )}
                </ul>
              ))}
            </EachPlans>

            {/* Plan 3: Mail Premium 50GB - marked as featured */}
            <EachPlans
              height={""}
              border=""
              activeBtn="bg-[#0067FF]"
              inActiveBtn="border-[#DADCE0] text-[#0067FF]"
              productTitle="Mail Premium - 50 GB"
              productMoto="Unlock next-level teamwork with Zoho and collaborate in real-time, automate tasks, and boost productivity - all within the Zoho suite."

              price={updatedPrices["mail-premium"][billingCycle]}
              billingCycle={billingCycle}
              buyLink={`https://myaccount.nestwebhost.com/store/zoho-mail/zoho-mail-premium?billingcycle=${billingCycle}`}
              duration="user/mo"
              buttonName="Buy Now"
              savings={
                billingCycle === "annually"
                  ? "25% Savings"
                  : "40% Savings"
              }
            >
              {mailPremium.map((item, index) => (
                <ul key={index} className="space-y-1 mt-4">
                  {item.divider ? (
                    <div className="min-h-[1px] w-full bg-gray-200"></div>
                  ) : (
                    <li className="flex items-center justify-start gap-1">
                      <Check size={18} color="#00A871" strokeWidth={2} />
                      <div
                        className={cn(item.bg, "text-sm")}
                        dangerouslySetInnerHTML={{ __html: item.feature }}
                      />
                    </li>
                  )}
                </ul>
              ))}
            </EachPlans>
          </div>
        </div>
      </div>
    </section>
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
];
