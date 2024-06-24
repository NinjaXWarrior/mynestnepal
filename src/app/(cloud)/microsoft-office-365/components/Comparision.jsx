"use client";

//Packages
import React from "react";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";

//Global components
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import whmcsData from "../../../../../data/whmcs.json";

function Comparision() {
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

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "office365-business-basic") {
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

  useEffect(() => {
    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          window.scrollTo({
            left: 0,
            top: document.getElementById("comparisionTable").offsetTop + 125,
            behavior: "smooth",
          });
        }
      });
    };

    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.4,
    };

    const observer = new IntersectionObserver(handleIntersection, options);
    const targetElement = document.getElementById("comparision");

    if (targetElement) {
      observer.observe(targetElement);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      class="flex flex-col items-center justify-center w-full px-4 lg:px-12 pt-2 pb-5 mt-16 mb-10 container mx-auto"
      id="comparision"
    >
      <div>
        <h3
          id="comparisionTable"
          class={
            "font-bold text-4xl mb-16 md:mb-10 text-center leading-[42px] md:leading-[50px] text-[#242424] max-w-[800px] " +
            sourceserifprofont
          }
        >
          The Best Features Determined Perfectly for the{" "}
          <span className="text-primaryBlue">Microsoft Office Plan</span> you
          Choose
        </h3>
      </div>

      <div className="max-h-[900px] overflow-y-hidden overflow-x-scroll border border-blue-500 rounded-[24px] grid grid-rows-1 w-full">
        <div className="border border-b-blue-500">
          <table
            class="border-separate border-none comparision-table table-auto w-full px-8 pt-2 pb-2 text-center min-w-max"
            cellpadding="20px"
          >
            <thead>
              <tr>
                <th class="divide-y font-[600] text-[25px]">
                  Plans & Features
                </th>
                <th>
                  <p class="mb-2">Microsoft 365 Business Basic</p>
                  <p class="text-4xl font-bold gap-3">
                    <span class="text-lg">रू.</span>
                    {updatedPrices["business-basic"].annually / 12}
                    <span class="text-xl font-[Poppins] font-normal">
                      /user/mo
                    </span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    Receive Quotation in Your Mail
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                    Renews at same price
                  </p>
                </th>
                <th>
                  <p class="mb-2">Microsoft 365 Business Standard</p>
                  <p class="text-4xl font-bold gap-3">
                    <span class="text-lg">रू.</span>
                    {updatedPrices["business-standard"].annually / 12}
                    <span class="text-xl font-[Poppins] font-normal">
                      /user/mo
                    </span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    Receive Quotation in Your Mail
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                    Renews at same price
                  </p>
                </th>
                <th>
                  <p class="mb-2">Microsoft 365 Business Premium</p>
                  <p class="text-4xl font-bold gap-3">
                    <span class="text-lg">रू.</span>
                    {updatedPrices["business-premium"].annually / 12}
                    <span class="text-xl font-[Poppins] font-normal">
                      /user/mo
                    </span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    Receive Quotation in Your Mail
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                    Renews at same price
                  </p>
                </th>
                <th>
                  <p class="mb-2">Microsoft 365 Apps for business</p>
                  <p class="text-4xl font-bold gap-3">
                    <span class="text-lg">रू.</span>
                    {updatedPrices["apps-for-business"].annually / 12}
                    <span class="text-xl font-[Poppins] font-normal">
                      /user/mo
                    </span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    Receive Quotation in Your Mail
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                    Renews at same price
                  </p>
                </th>
              </tr>
            </thead>
          </table>
        </div>
        <div className="max-h-[600px] overflow-scroll">
          <table
            class="border-separate border-none comparision-table table-auto w-full px-8 text-center min-w-max"
            cellpadding="20px"
          >
            <tbody className="w-full">
              <tr id="faq-question">
                <td class="text-right text-sm font-bold">
                  PRICING <br /> (PLUS TAX, AS APPLICABLE)
                </td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Host online meetings <br /> and video calls for
                  <br /> up to 300 people with
                  <br /> Microsoft Teams
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Chat with your team <br />
                  from your desktop or
                  <br /> on the go with
                  <br />
                  Microsoft Teams
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Bring together all your <br />
                  team’s chats, meetings, files, <br />
                  and apps so you can easily
                  <br /> connect and collaborate from
                  <br /> one place with <br />
                  Microsoft Teams
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Host webinars that include
                  <br /> attendee registration pages,
                  <br /> email confirmations, <br />
                  and reporting
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Microsoft Teams: meet, <br />
                  chat and collaborate with <br />
                  your team, customers or <br />
                  suppliers
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Web versions of Word, <br />
                  Excel, PowerPoint, and OneNote
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Always up-to-date versions
                  <br /> of Word, Excel, PowerPoint,
                  <br /> and OneNote for iOS
                  <br /> and Android on up
                  <br /> to five mobile devices
                  <br /> and five tablets
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Real-time coauthoring so <br />
                  multiple users can work
                  <br /> in the same document,
                  <br /> simultaneously
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              {/* <!--Emails and Calendering--> */}
              <tr>
                <td class="text-right text-sm font-medium">
                  Email hosting with <br />
                  <b>50 GB</b>mailbox
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  EUse your own custom <br />
                  domain name (for example, <br />
                  yourname@yourcompany.com)
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Business-class email on <br />
                  mobile devices, tablets, <br />
                  desktops, and the web <br />
                  with Exchange
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Manage your calendar,
                  <br /> share available meeting
                  <br /> times, schedule meetings,
                  <br /> and get reminders
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Schedule meetings and <br />
                  respond to invitations with
                  <br /> ease using shared <br />
                  calendars
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Set up new user emails, <br />
                  restore deleted accounts, <br />
                  create custom scripts, <br />
                  and more from anywhere
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Enable large cloud archive
                  <br /> and long-term preservation <br />
                  policies with Exchange <br />
                  Online Archiving
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              {/* <!--File Storage --> */}

              <tr>
                <td class="text-right text-sm font-medium">
                  Store and share files <br />
                  with <b>1 TB</b> of OneDrive <br />
                  cloud storage per user
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Work on a file and save <br />
                  it directly to OneDrive <br />
                  or SharePoint; your changes
                  <br /> are updated across <br />
                  your synced devices
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Share files with external
                  <br /> contacts by providing <br />
                  access or guest links
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Securely share documents <br />
                  and send emails so only
                  <br /> those with the right
                  <br /> permissions can access <br />
                  the information
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Access and sync files on <br />
                  PC or Mac and mobile <br />
                  devices
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              {/* <!--Security and Compliance --> */}

              <tr>
                <td class="text-right text-sm font-medium">
                  Access and sync files on <br />
                  PC or Mac and mobile <br />
                  devices
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Protect your email against <br />
                  spam, malware, and known
                  <br /> threats with Exchange <br />
                  Online Protection
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Meets key international,
                  <br /> regional, and industry-specific
                  <br /> standards and terms,
                  <br /> with more than 1,000
                  <br /> security and privacy <br />
                  controls
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Control who and when
                  <br /> someone has access to
                  <br /> your business information
                  <br /> with security groups and custom
                  <br />
                  permissions
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Create password policies that <br />
                  require users to reset their
                  <br /> passwords after a specified
                  <br /> number of days
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Defender for Business
                </td>
                <td class="text-sm">Addon Only</td>
                <td class="text-sm">Addon Only</td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              {/* <!-- Support and Deployment --> */}

              <tr>
                <td class="text-right text-sm font-medium">
                  Around-the-clock phone
                  <br /> and online support
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Have peace of mind with <br />a financially backed <br />
                  99.9% uptime guarantee
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Maximum number of users
                </td>
                <td class="text-sm">300</td>
                <td class="text-sm">300</td>
                <td class="text-sm">300</td>
                <td class="text-sm">300</td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Licensed for commercial use
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              {/* <!--Tools to build --> */}

              <tr>
                <td class="text-right text-sm font-medium">
                  Gather feedback from your
                  <br /> customers and employees <br />
                  with Microsoft Forms
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Gather feedback from your <br />
                  customers and employees
                  <br /> with Microsoft Forms
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Plan schedules and daily <br />
                  tasks with Microsoft
                  <br /> Teams
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Track information and work
                  <br /> that matters most to
                  <br /> your team with Microsoft
                  <br /> Lists
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Make it easier for your customers <br />
                  to schedule and manage <br />
                  appointments with <br />
                  Microsoft Bookings
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              {/* <!-- Desktop --> */}

              <tr>
                <td class="text-right text-sm font-medium">
                  Fully installed and <br />
                  always-up-to-date versions
                  <br /> of Outlook, Word, Excel,
                  <br /> PowerPoint, OneNote for
                  <br /> Windows or Mac (plus
                  <br />
                  Access and Publisher for
                  <br /> PC only)
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Each user can install the <br />
                  Microsoft 365 apps on
                  <br /> up to five PCs or Macs4
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              {/* <!-- Advanced Threat --> */}

              <tr>
                <td class="text-right text-sm font-medium">
                  Get enterprise-grade endpoint <br />
                  security across your <br />
                  devices to protect <br />
                  against ransomware and
                  <br /> other cyberthreats
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Help protect against <br />
                  sophisticated threats hidden
                  <br /> in email attachments <br />
                  and links, and protect
                  <br /> against phishing attacks
                  <br /> with Defender <br />
                  for Office 365
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Restrict the copying or <br />
                  saving of company
                  <br /> information to unauthorized
                  <br /> apps and locations
                  <br /> with app protection
                  <br /> for Microsoft 365
                  <br /> mobile apps
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Control who has access <br />
                  to company information
                  <br /> by applying restrictions
                  <br /> like do not copy
                  <br /> and do not forward
                  <br /> with Information Rights
                  <br /> Management
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Apply policies that provide <br />
                  pre-breach threat
                  <br /> resistance in Windows
                  <br /> 11 and Windows 10
                  <br /> with attack surface <br />
                  reduction and exploit
                  <br /> protection capabilities
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Help employees securely <br />
                  access business apps
                  <br /> wherever they work
                  <br />
                  with conditional access
                  <br />, while helping prevent
                  <br /> unauthorized access
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              {/* <!-- PC and Mobile Device Management --> */}

              <tr>
                <td class="text-right text-sm font-medium">
                  Configure security features
                  <br /> and settings on Windows
                  <br /> 11 and Windows <br />
                  10 PCs and mobile
                  <br /> devices running iOS
                  <br /> or Android® with an
                  <br />
                  easy-to-use setup wizard
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Use simplified controls to
                  <br /> manage policies applied
                  <br /> to Windows 11 and
                  <br /> Windows 10 PCs
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Automatically deploy the Microsoft
                  <br /> 365 apps to Windows 11
                  <br /> and Windows 10 PCs
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Configure your PCs to <br />
                  automatically install Microsoft
                  <br /> 365, Windows 11
                  <br />, and Windows 10
                  <br /> updates
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Apply security policies <br />
                  to protect business data
                  <br /> on all your devices,
                  <br /> including iOS, Android®
                  <br />, and Windows PCs with
                  <br /> mobile device management <br />
                  from Intune
                </td>

                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>

              <tr>
                <td class="text-right text-sm font-medium">
                  Remotely wipe company
                  <br /> data from lost or
                  <br /> stolen devices with
                  <br />
                  selective wipe from
                  <br /> Intune
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-check-lg"></i>
                </td>
                <td class="text-sm">
                  <i className="bi bi-x-lg"></i>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="border border-t-blue-500">
          <table
            class="border-separate border-none comparision-table table-auto w-full px-8 pb-2 pt-2 text-center min-w-max"
            cellpadding="20px"
          >
            <tfoot>
              <tr>
                <th></th>
                <th>
                  <Link href="https://myaccount.nestwebhost.com/store/microsoft-office-365/office365-business-basic">
                    <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                      Select Plan
                    </button>
                  </Link>
                </th>
                <th>
                  <Link href="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-standard-1">
                    <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                      Get A Quotation
                    </button>
                  </Link>
                </th>
                <th>
                  <Link href="https://myaccount.nestwebhost.com/store/microsoft-office-365/business-premium">
                    <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                      Get A Quotation
                    </button>
                  </Link>
                </th>
                <th>
                  <Link href="https://myaccount.nestwebhost.com/store/microsoft-office-365/apps-for-business">
                    <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                      Get A Quotation
                    </button>
                  </Link>
                </th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Comparision;
