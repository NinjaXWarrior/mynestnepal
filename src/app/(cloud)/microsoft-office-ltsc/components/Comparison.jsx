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
      planName: "Business Basic",
      price: {
        monthly: 666,
        annually: 5040,
      },
      planLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-starter",
      feaures: [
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
        "Addon Only",
        "✓",
        "✓",
        "300",
        "✓",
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
        "-",
        "-",
        "-",
      ],
    },
    {
      planName: "Business Standard",
      price: {
        monthly: 0,
        annually: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-standard",
      feaures: [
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
        "Addon Only",
        "✓",
        "✓",
        "300",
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
      ],
    },
    {
      planName: "Business Premium",
      price: {
        monthly: 0,
        annually: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-plus",
      feaures: [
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
        "300",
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
      ],
    },
    {
      planName: "Apps for business",
      price: {
        monthly: 0,
        annually: 0,
      },
      planLink:
        "https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2",
      feaures: [
        "-",
        "-",
        "-",
        "-",
        "-",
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
        "-",
        "✓",
        "✓",
        "300",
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
        "-",
        "-",
        "-",
        "-",
        "-",
        "-",
      ],
    },
  ]);
  const [billingCycle, setBillingCycle] = useState("annually");

  const [indexState, setIndexState] = useState({
    initialIndex: 0,
    finalIndex: 3,
  });

  const features = [
    "Host online meetings and video calls for up to 300 people with Microsoft Teams",
    "Chat with your team from your desktop or on the go with Microsoft Teams",
    "Bring together all your team’s chats, meetings, files, and apps so you can easily connect and collaborate from one place with Microsoft Teams",
    "Host webinars that include attendee registration pages, email confirmations, and reporting",
    "Microsoft Teams: meet, chat and collaborate with your team, customers or suppliers",
    "Web versions of Word, Excel, PowerPoint, and OneNote",
    "Always up-to-date versions of Word, Excel, PowerPoint, and OneNote for iOS and Android on up to five mobile devices and five tablets",
    "Real-time coauthoring so multiple users can work in the same document, simultaneously",
    "Email hosting with 50 GB mailbox",
    "Use your own custom domain name (for example, yourname@yourcompany.com)",
    "Business-class email on mobile devices, tablets, desktops, and the web with Exchange",
    "Manage your calendar, share available meeting times, schedule meetings, and get reminders",
    "Schedule meetings and respond to invitations with ease using shared calendars",
    "Set up new user emails, restore deleted accounts, create custom scripts, and more from anywhere",
    "Enable large cloud archive and long-term preservation policies with Exchange Online Archiving",
    "Store and share files with 1 TB of OneDrive cloud storage per user",
    "Work on a file and save it directly to OneDrive or SharePoint; your changes are updated across your synced devices",
    "Share files with external contacts by providing access or guest links",
    "Securely share documents and send emails so only those with the right permissions can accessthe information",
    "Access and sync files on PC or Mac and mobile devices",
    "Access and sync files on PC or Mac and mobile devices",
    "Protect your email against spam, malware, and known threats with Exchange Online Protection",
    "Meets key international, regional, and industry-specific standards and terms, with more than 1,000 security and privacy controls",
    "Control who and when someone has access to your business information with security groups and custom permissions",
    "Create password policies that require users to reset their passwords after a specified number of days",
    "Defender for Business",
    "Around-the-clock phone and online support",
    "Have peace of mind with a financially backed 99.9% uptime guarantee",
    "Maximum number of users",
    "Licensed for commercial use",
    "Gather feedback from your customers and employees with Microsoft Forms",
    "Gather feedback from your customers and employees with Microsoft Forms",
    "Plan schedules and daily tasks with Microsoft Teams",
    "Track information and work that matters most to your team with Microsoft Lists",
    "Make it easier for your customers to schedule and manage appointments with Microsoft Bookings",
    "Fully installed and always-up-to-date versions of Outlook, Word, Excel, PowerPoint, OneNote for Windows or Mac (plus Access and Publisher for PC only)",
    "Each user can install the Microsoft 365 apps on up to five PCs or Macs",
    "Get enterprise-grade endpoint security across your devices to protect against ransomware and other cyberthreats",
    "Help protect against sophisticated threats hidden in email attachments and links, and protect against phishing attacks with Defender for Office 365",
    "Restrict the copying or saving of company information to unauthorized apps and locations with app protection for Microsoft 365 mobile apps",
    "Control who has access to company information by applying restrictions like do not copy and do not forward with Information Rights Management",
    "Apply policies that provide pre-breach threat resistance in Windows 11 and Windows 10 with attack surface reduction and exploit protection capabilities",
    "Help employees securely access business apps wherever they work with conditional access, while helping prevent unauthorized access",
    "Configure security features and settings on Windows 11 and Windows 10 PCs and mobile devices running iOS or Android® with an easy-to-use setup wizard",
    "Use simplified controls to manage policies applied to Windows 11 and Windows 10 PCs",
    "Automatically deploy the Microsoft 365 apps to Windows 11 and Windows 10 PCs",
    "Configure your PCs to automatically install Microsoft 365, Windows 11, and Windows 10 updates",
    "Apply security policies to protect business data on all your devices, including iOS, Android®, and Windows PCs with mobile device management from Intune",
    "Remotely wipe company data from lost or stolen devices with selective wipe from Intune",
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
        if (item.slug === "office365-business-basic") {
          setPlanData((prev) => [
            {
              ...prev[0],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
              },
            },
            prev[1],
            prev[2],
            prev[3],
          ]);
        } else if (item.slug === "business-standard-1") {
          setPlanData((prev) => [
            prev[0],
            {
              ...prev[1],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
              },
            },
            prev[2],
            prev[3],
          ]);
        } else if (item.slug === "business-premium") {
          setPlanData((prev) => [
            prev[0],
            prev[1],
            {
              ...prev[2],
              price: {
                monthly: item.pricing.NPR.monthly,
                annually: item.pricing.NPR.annually,
              },
            },
            prev[3],
          ]);
        } else if (item.slug === "apps-for-business") {
          setPlanData((prev) => [
            prev[0],
            prev[1],
            prev[2],
            {
              ...prev[3],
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
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:gap-10">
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
            <div className="grid grid-cols-2 lg:grid-cols-4 px-4 py-3.5 ">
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
