"use client";

import Link from "next/link";
import { useMemo, useEffect, useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

import whmcsData from "../../../../../data/whmcs.json";

import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import {
  dateAfter1Month,
  dateAfter1Year,
  dateAfter2Years,
  dateAfter3Years,
  dateAfter6Months,
  months,
} from "@/utils/date.util";

import ComparisonHeader from "./ComparisonHeader";

function Comparison() {
  const [planData, setPlanData] = useState([
    {
      planName: "Workplace Standard",
      price: {
        monthly: 666,
        annually: 5040,
      },
      planLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/zoho-workplace-standard",
      feaures: [
        "30 GB",
        "10 GB",
        "✓",
        "✓",
        "✓",
        "✓",
        "30 MB",
        "Upto 500 MB",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "-",
        "✓",
        "-",
        "✓",
        "-",
        "-",
        "✓",
        "✓",
        "✓",
        "✓",
        "1 GB",
        "✓",
        "✓",
        "Multiple external links per file",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "-",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "Unlimited",
        "Unlimited",
        "100 GB for org",
        "100",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "-",
        "-",
        "-",
        "-",
        "-",
        "-",
        "-",
        "-",
        "-",
        "-",
        "-",
        "Upto 10 Participants",
        "✓",
        "✓",
        "✓",
        "-",
        "-",
        "-",
        "-",
        "-",
      ],
    },
    {
      planName: "Workplace Professional",
      price: {
        monthly: 0,
        annually: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/zoho-workplace-professional",
      feaures: [
        "100 GB",
        "100 GB",
        "✓",
        "✓",
        "✓",
        "✓",
        "40 MB",
        "Upto 1 GB",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "-",
        "-",
        "✓",
        "✓",
        "✓",
        "✓",
        "1 GB",
        "✓",
        "✓",
        "Multiple external links per file",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "Unlimited",
        "Unlimited",
        "100 GB for org",
        "100",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "Upto 100 Participants",
        "✓",
        "✓",
        "✓",
        "✓",
        "✓",
        "5 external users per member",
        "✓",
        "✓",
      ],
    },
  ]);
  const [billingCycle, setBillingCycle] = useState("annually");

  const [indexState, setIndexState] = useState({
    initialIndex: 0,
    finalIndex: 2,
  });

  const features = [
    "Mail Storage Per User",
    "WorkDrive Team storage per user",
    "24x7 Support (email, chat, and call)",
    "99.9% Uptime guarantee",
    "Migration tool",
    "Web Mail",
    "Attachment limit (Mail)",
    "Huge Attachment Limit (Mail)",
    "Email Groups",
    "Email Sharing",
    "Folder Sharing with Delegation",
    "Email Recall",
    "Email Forwarding",
    "Active Sync",
    "Email Aliases",
    "Domain Aliases",
    "Custom Login",
    "White Labeling",
    "SAML based SSO integration",
    "S/MIME Encryption",
    "TLS Encryption",
    "Email Retention",
    "eDiscovery (Mail)",
    "Zoho Mail app for iOS and Android",
    "Zoho Mail Admin Mobile App",
    "Streams Mobile app for Team collaboration",
    "Online File Storage (Team Storage)",
    "File Upload Limit",
    "Files & Folder Sharing",
    "Universal Content Search",
    "External File Sharing",
    "Encryption at rest (256-bit AES) and SSL/TLS encryption",
    "Preview of 160+ file formats",
    "Team Folders",
    "Granular access controls",
    "Roles and permissions",
    "Sub-folder Level Sharing",
    "Unread Notifications",
    "Admin Dashboard",
    "User Management",
    "Password Protected Links",
    "Desktop Sync",
    "Online Document Editor",
    "Online Spreadsheet Software",
    "Online Presentation Tool",
    "Zoho Writer App for IOS & Android",
    "Zoho Sheet App for IOS & Android",
    "Zoho Show App for IOS & Android",
    "Integrated Calendar",
    "Resource Booking",
    "Calendar Sync",
    "Group Calendars",
    "Appointment Scheduling",
    "Calendar on Mobile",
    "Tasks",
    "Sub-tasks",
    "Group Tasks",
    "Share Tasks",
    "Recurring Tasks",
    "Attachment Support in Tasks",
    "Add Mail as Tasks",
    "Link Task to Mail",
    "Mobile access to Tasks via Streams app",
    "Notes",
    "Group Notes",
    "Sticky Notes",
    "Share Notes",
    "Attachment Support in Notes",
    "Add Mail as Notes",
    "Link Note to Mail",
    "Mobile Access to Notes via Stream Apps",
    "Real Time Messaging",
    "Group Chat/Channels",
    "Voice & Video Calls",
    "Zoho Cliq App for IOS & Android",
    "Searchable Messages",
    "Searchable Messages",
    "File Storage",
    "Max. participants per channel",
    "User provisioning and deprovisioning",
    "Google/Google Apps sign-on",
    "Screen Sharing",
    "Remote Work",
    "Read Receipts",
    "Rebranding",
    "Custom Domain",
    "Custom Email",
    "Custom User Roles & Permission",
    "User groups (Teams)",
    "External channels",
    "Multi-team channels",
    "Announcement channels",
    "Exclusive security policy for teams",
    "Reports",
    "Guest Chat",
    "Video Conferencing",
    "Screen Sharing",
    "Cloud Storage for Upto 10 Recordings",
    "Zoho Meeting app for iOS and Android",
    "Social Media style Intranet with unlimited groups",
    "Task & Knowledge Management",
    "External User Access",
    "Forums",
    "Zoho Connect App for IOS & Android"
  ];

  useEffect(() => {
    if (window?.innerWidth <= 768) {
      setIndexState({
        initialIndex: 0,
        finalIndex: 1,
      });
    }
  }, []);

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "zoho-workplace-standard") {
          setPlanData((prev) => [
            {
              ...prev[0],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
              },
            },
            prev[1],
          ]);
        } else if (item.slug === "zoho-workplace-professional") {
          setPlanData((prev) => [
            prev[0],
            {
              ...prev[1],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
              },
            },
          ]);
        }
      });
    };
    getPrices();
  }, []);

  return (
    <div className="container pb-10">
      <ComparisonHeader />
      {/* <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
        <div
          className={
            "flex bg-[#F4F4F4] rounded-[2px] px-2 md:px-3 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
            poppinsfont
          }
        >
          <div
            className={
              billingCycle === "monthly"
                ? "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[2px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                : "py-2 md:py-3 px-2 md:px-4 me-[8px] rounded-[2px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
            }
            onClick={() => setBillingCycle("monthly")}
          >
            Monthly
          </div>
          <div
            className={
              billingCycle === "annually"
                ? "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[2px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                : "py-2 md:py-3 px-2 md:px-4 ms-[8px] rounded-[2px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
            }
            onClick={() => setBillingCycle("annually")}
          >
            Annually
          </div>
        </div>
      </div> */}
      <div className="mt-16 flex flex-col">
        <div className="grid grid-cols-2 lg:grid-cols-3 lg:gap-10">
          <div className="flex flex-col">
            <span className={`text-[#707070] text-[18px] ${poppinsfont}`}>
              Plan
            </span>
            <div className="flex items-center justify-start gap-4 mt-3">
              <button
                onClick={() => {
                  setIndexState({
                    initialIndex: indexState.initialIndex - 1,
                    finalIndex: indexState.finalIndex - 1,
                  });
                }}
                disabled={indexState.initialIndex === 0}
                className="px-2 py-2 border-[#242424] disabled:border-[#888888] border-[2.5px] disabled:border-2 rounded-md w-fit"
              >
                <ArrowLeft
                  size={24}
                  strokeWidth={indexState.initialIndex === 0 ? 2 : 2.5}
                  color={indexState.initialIndex === 0 ? "#888888" : "#242424"}
                />
              </button>
              <button
                onClick={() => {
                  setIndexState({
                    initialIndex: indexState.initialIndex + 1,
                    finalIndex: indexState.finalIndex + 1,
                  });
                }}
                disabled={indexState.finalIndex === planData.length}
                className="px-2 py-2 border-[#242424] disabled:border-[#888888] border-[2.5px] disabled:border-2 rounded-md w-fit"
              >
                <ArrowRight
                  size={24}
                  strokeWidth={
                    indexState.finalIndex === planData.length ? 2 : 2.5
                  }
                  color={
                    indexState.finalIndex === planData.length
                      ? "#888888"
                      : "#242424"
                  }
                />
              </button>
            </div>
          </div>
          {planData
            .slice(indexState.initialIndex, indexState.finalIndex)
            .map((plan, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-start"
              >
                <div className="flex flex-col items-start justify-center">
                  <span
                    className={`text-[#707070] text-[18px] font-[400] ${poppinsfont}`}
                  >
                    {plan.planName}
                  </span>
                  <div className="mt-2">
                    <p className="text-5xl font-bold gap-3 text-[#242424]">
                      <span className="text-lg">रू.</span>
                      {plan.forcePrice
                        ? plan.price[billingCycle]
                        : plan.price[billingCycle] /
                          (billingCycle === "monthly"
                            ? 1
                            : billingCycle === "annually"
                            ? 12
                            : billingCycle === "semiannually"
                            ? 6
                            : 36)}
                      <span className={"text-lg font-[300] " + poppinsfont}>
                        /mo
                      </span>
                    </p>
                  </div>
                  {/* <div className="mt-4 bg-[#BBFFAA] px-2 py-1">
                    <span
                      className={`text-[#00A871] font-[500] text-[14px] ${poppinsfont}`}
                    >
                      save{" "}
                      {billingCycle === "monthly"
                        ? "nothing"
                        : billingCycle === "annually"
                        ? "50%"
                        : "70%"}{" "}
                      with{" "}
                      {billingCycle === "monthly"
                        ? "monthly"
                        : billingCycle === "annually"
                        ? "1 Year"
                        : "3 Year"}{" "}
                      Term
                    </span>
                  </div> */}
                  <p
                    className={`text-[14px] font-[400] text-[#707070] mt-4 ${montserratfont}`}
                  >
                    {`You pay Rs. ${
                      plan.price[billingCycle]
                    } today. Renews at same price on ${
                      billingCycle === "monthly"
                        ? dateAfter1Month.getDate()
                        : billingCycle === "semiannually"
                        ? dateAfter6Months.getDate()
                        : billingCycle === "annually"
                        ? dateAfter1Year.getDate()
                        : billingCycle === "biennially"
                        ? dateAfter2Years.getDate()
                        : dateAfter3Years.getDate()
                    } ${
                      billingCycle === "monthly"
                        ? months[dateAfter1Month.getMonth()]
                        : billingCycle === "semiannually"
                        ? months[dateAfter6Months.getMonth()]
                        : billingCycle === "annually"
                        ? months[dateAfter1Year.getMonth()]
                        : billingCycle === "biennially"
                        ? months[dateAfter2Years.getMonth()]
                        : months[dateAfter3Years.getMonth()]
                    }, ${
                      billingCycle === "monthly"
                        ? dateAfter1Month.getFullYear()
                        : billingCycle === "semiannually"
                        ? dateAfter6Months.getFullYear()
                        : billingCycle === "annually"
                        ? dateAfter1Year.getFullYear()
                        : billingCycle === "biennially"
                        ? dateAfter2Years.getFullYear()
                        : dateAfter3Years.getFullYear()
                    }.`}
                  </p>
                  <Link
                    href={plan.planLink}
                    className={`mt-5 text-center flex items-center justify-center w-full bg-[#242424] text-white rounded font-[500] py-2.5 ${poppinsfont} hover:scale-105 transition-all ease-in-out duration-300`}
                  >
                    Select Plan
                  </Link>
                </div>
              </div>
            ))}
        </div>
        <div className="w-full bg-[#FAFAFA] py-3 px-4 mt-6">
          <span className={`text-[#707070] text-[18px] ${poppinsfont}`}>
            Features
          </span>
        </div>
        <div
          className={`w-full gap-5 divide-y text-[#242424] text-[16px] max-h-[480px] overflow-y-scroll ${poppinsfont}`}
        >
          {features.map((feature, feature_index) => (
            <div className="grid grid-cols-2 lg:grid-cols-3 px-4 py-3.5 ">
              <div>{features[feature_index]}</div>
              {planData
                .slice(indexState.initialIndex, indexState.finalIndex)
                .map((plan, plan_index) => (
                  <div className="w-full text-center font-medium">
                    {plan.feaures[feature_index]}
                  </div>
                ))}
            </div>
          ))}
        </div>
        {/* <div className="grid grid-cols-2 lg:grid-cols-4 px-4 py-3 lg:gap-10">
            <div></div>
            {planData
              .slice(indexState.initialIndex, indexState.finalIndex)
              .map((plan, index) => (
                <Link
                  href={plan.planLink + `?billingcycle=${billingCycle}`}
                  className={`mt-5 text-center flex items-center justify-center w-full bg-[#242424] text-white rounded font-[500] py-2.5 ${poppinsfont}`}
                >
                  Select Plan
                </Link>
              ))}
          </div> */}
      </div>
    </div>
  );
}

export default Comparison;
