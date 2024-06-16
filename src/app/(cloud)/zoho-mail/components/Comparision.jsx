"use client";

import Link from "next/link";
import React, { useMemo, useEffect, useState } from "react";

import whmcsData from "../../../../../data/whmcs.json";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

function Comparision() {
  const [updatedPrices, setUpdatedPrices] = useState({
    "mail-lite-5": 0,
    "mail-lite-10": 0,
    "mail-premium": 0,
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "zoho-mail-lite") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-lite-5": item.pricing.NPR.annually,
          }));
        } else if (item.slug === "mail-lite-10-gb") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-lite-10": item.pricing.NPR.annually,
          }));
        } else if (item.slug === "zoho-mail-premium") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "mail-premium": item.pricing.NPR.annually,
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
    <>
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
            <span className="text-primaryBlue">Zoho Plan</span> you Choose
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
                    <p class="mb-2">Mail Lite</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["mail-lite-5"] / 12}
                      <span class="text-xl font-[Poppins] font-normal">
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25 % savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                      Renews at same price
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Mail Premium</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["mail-lite-10"] / 12}
                      <span class="text-xl font-[Poppins] font-normal">
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25 % savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                      Renews at same price
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Workplace Standard</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["mail-premium"] / 12}
                      <span class="text-xl font-[Poppins] font-normal">
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25 % savings)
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
                <tr>
                  <td className="text-right text-sm font-medium">
                    Email Hosting
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Domain aliases
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Email routing
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Email and <br />
                    Folder sharing
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Streams - Collaboration
                    <br /> tool
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Offline access
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    SecurePass Email
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Email Recall
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    eWidget and <br /> Developer Space
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Tasks, Notes <br /> and Bookmarks
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    IMAP/ POP access in
                    <br /> email clients
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Attachment Limit
                  </td>
                  <td>250MB</td>
                  <td>250MB</td>
                  <td>1GB</td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Exchange Activesync
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Mobile apps for
                    <br /> iOS and Android
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Shared calendars
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Group Calendars
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Appointment Scheduling
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Calendar Sync
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Calendar on mobile
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Resource booking
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Archival and eDiscovery
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    Email backup <br /> and restoration
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">
                    White labeling
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td className="text-right text-sm font-medium">S-MIME</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                {/* <tr>
                  <td class="text-right text-xl font-bold">Storage</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Mail Storage Per User
                  </td>

                  <td class="text-sm">5GB 10GB</td>
                  <td class="text-sm">50 GB</td>
                  <td class="text-sm">30 GB</td>
                  <td class="text-sm">100 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    WorkDrive Team <br /> storage per user
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">10 GB</td>
                  <td class="text-sm">100 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-bold">
                    Support & <br /> Migration
                  </td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    24x7 Support <br /> (email, chat, and call)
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
                    99.9% Uptime <br /> guarantee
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
                  <td class="text-right text-sm font-medium">Migration tool</td>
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
                  <td class="text-right text-xl font-bold">Zoho Mail</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Web Mail</td>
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
                    Attachment limit
                    <br /> (Mail)
                  </td>
                  <td class="text-sm">30 MB</td>
                  <td class="text-sm">40 MB</td>
                  <td class="text-sm">30 MB</td>
                  <td class="text-sm">40 MB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Huge Attachment <br /> Limit (Mail)
                  </td>
                  <td class="text-sm">up to 250 MB</td>
                  <td class="text-sm">up to 1 GB</td>
                  <td class="text-sm">up to 500 MB</td>
                  <td class="text-sm">up to 1 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Email Groups</td>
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
                  <td class="text-right text-sm font-medium">Email Sharing</td>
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
                    Folder Sharing
                    <br /> with Delegation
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
                  <td class="text-right text-sm font-medium">Email Recall</td>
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
                    Email Forwarding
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
                  <td class="text-right text-sm font-medium">Active Sync</td>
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
                  <td class="text-right text-sm font-medium">Email Aliases</td>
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
                  <td class="text-right text-sm font-medium">Domain Aliases</td>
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
                  <td class="text-right text-sm font-medium">Custom Login</td>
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
                  <td class="text-right text-sm font-medium">White Labeling</td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    SAML based <br /> SSO integration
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
                    S/MIME Encryption
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">TLS Encryption</td>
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
                    Email Retention
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    eDiscovery (Mail)
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Mail app
                    <br /> for iOS and Android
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
                    Zoho Mail Admin
                    <br /> Mobile App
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
                    Streams Mobile app
                    <br /> for Team collaboration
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
                  <td class="text-right text-xl font-medium">Zoho WorkDrive</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Online File Storage <br />
                    (Team Storage)
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    File Upload Limit
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>1 GB</td>
                  <td>1 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Files & Folder
                    <br /> Sharing
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Universal Content
                    <br /> Search
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    External File Sharing
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    Multiple external
                    <br /> links per file
                  </td>
                  <td>
                    Multiple external <br />
                    links per file
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Encryption at rest
                    <br /> (256-bit AES) <br />
                    and SSL/TLS <br />
                    encryption
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Preview of 160+ <br /> file formats
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Team Folders</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Granular access
                    <br /> controls
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Roles and
                    <br /> permissions
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Sub-folder
                    <br /> Level Sharing
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Unread
                    <br /> Notifications
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Admin
                    <br /> Dashboard
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    User
                    <br />
                    Management
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Password Protected
                    <br /> Links
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">Desktop Sync</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-xl font-medium">
                    Zoho Writer,
                    <br /> Sheet, & Show
                  </td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Online Document
                    <br /> Editor
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Online Spreadsheet <br />
                    Software
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Online Presentation
                    <br /> Tool
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Writer App for <br /> IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Sheet App for <br /> IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Show App for <br /> IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-xl font-medium">Calendar</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Integrated Calendar
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Resource Booking
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Calendar Sync</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Group Calendars
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Appointment Scheduling
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Calendar on Mobile
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Tasks</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">Tasks</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Sub-tasks</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Group Tasks</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Share Tasks</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Recurring Tasks
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Attachment Support
                    <br /> in Tasks
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Add Mail as Tasks
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Link Task to Mail
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Mobile access to <br />
                    Tasks via Streams app
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Notes</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Notes</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Group Notes</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Sticky Notes</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Share Notes</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Attachment Support in Notes
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Add Mail as Notes
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Link Note to Mail
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Mobile Access to Notes <br />
                    via Stream Apps
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Zoho Cliq</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Real Time Messaging
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Group Chat/Channels
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Voice & Video Calls
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Cliq App for
                    <br /> IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Searchable Messages
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Searchable Messages
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">File Storage</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>100 GB for org</td>
                  <td>100 GB per user</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Max. participants
                    <br /> per channel
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>100</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    User provisioning
                    <br /> and deprovisioning
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Google/Google
                    <br /> Apps sign-on
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Screen Sharing</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Remote Work</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Read Receipts</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Rebranding</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Custom Domain</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Custom Email</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Custom User Roles <br /> & Permission
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    User groups (Teams)
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    {" "}
                    External channels
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    {" "}
                    Multi-team channels
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Announcement channels
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Exclusive security <br /> policy for teams
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Reports</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Guest Chat</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Zoho Meeting</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Video Conferencing
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>Upto 10 Participants</td>
                  <td>Upto 100 Participants</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Screen Sharing</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Cloud Storage for <br /> Upto 10 Recordings
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Meeting app <br /> for iOS and Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Zoho Connect</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Social Media style <br /> Intranet with
                    <br />
                    unlimited groups
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Task & Knowledge
                    <br /> Management
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    External User Access
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>5 external users per member</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Forums</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Connect App
                    <br /> for IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr> */}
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
                    <Link href="https://myaccount.nestwebhost.com/store/zoho-mail/zoho-mail-lite?billingcycle=annually">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/store/zoho-mail/mail-lite-10-gb?billingcycle=annually">
                      <button
                        class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300"
                        id="addToCart"
                      >
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/store/zoho-mail/zoho-mail-premium?billingcycle=annually">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>
                    </Link>
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default Comparision;
