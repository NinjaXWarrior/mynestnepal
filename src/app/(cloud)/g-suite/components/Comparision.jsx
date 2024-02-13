"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import { useMemo } from "react";
import { useState, useEffect } from "react";
import whmcsData from "@/data/whmcs.json";

function Comparision() {
  const [updatedPrices, setUpdatedPrices] = useState({
    "business-starter": 0,
    "business-standard": 0,
    "business-plus": 0,
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "gsuite-business-starter") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-starter": item.pricing.NPR.annually,
          }));
        } else if (item.slug === "gsuite-business-standard") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-standard": item.pricing.NPR.annually,
          }));
        } else if (item.slug === "gsuite-business-plus") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "business-plus": item.pricing.NPR.annually,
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
            <span className="text-primaryBlue">G-Suite Plan</span> you Choose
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
                    <p class="mb-2">Business Starter</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["business-starter"] / 12}
                      <span class="text-xl font-[Poppins] font-normal">
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25 % savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                      Renews or Migrate at Rs.549/user/mo (billed annually) or
                      Rs.666/user/mo (billed monthly)
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Business Standard</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["business-standard"] / 12}
                      <span class="text-xl font-[Poppins] font-normal">
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25 % savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                      Renews or Migrate at Rs.1,799/user/mo (billed annually) or
                      Rs.2,399/user/mo (billed monthly)
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Business Plus</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["business-plus"] / 12}
                      <span class="text-xl font-[Poppins] font-normal">
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25 % savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                      Renews or Migrate at Rs.2,999/user/mo (billed annually) or
                      Rs.3,999/user/mo (billed monthly)
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Enterprise</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      X,XXX
                      <span class="text-xl font-[Poppins] font-normal">
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25 % savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500 max-w-[250px]">
                      Renews or Migrate at Rs.X,XXX /user/mo (billed annually)
                      or Rs.X,XXX /user/mo (billed)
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
                  <td class="text-right text-sm font-medium">Cloud Storage</td>
                  <td>30 GB</td>
                  <td>2 TB</td>
                  <td>5 TB</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Google Mail</td>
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
                    Google Calendar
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
                  <td class="text-right text-sm font-medium">Google Meet</td>
                  <td class="text-sm">100 Users</td>
                  <td class="text-sm">150 Users</td>
                  <td class="text-sm">250 Users</td>
                  <td class="text-sm">250 Users</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Google Chat</td>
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
                  <td class="text-right text-sm font-medium">Google Docs</td>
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
                  <td class="text-right text-sm font-medium">Google Sheets</td>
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
                  <td class="text-right text-sm font-medium">Google Slides</td>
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
                  <td class="text-right text-sm font-medium">Google TV</td>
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
                    Security & Admin Control
                  </td>
                  <td class="text-sm">Basic</td>
                  <td class="text-sm">Standard</td>
                  <td class="text-sm">Enhanced</td>
                  <td class="text-sm">Enhanced</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Endpoint Management
                  </td>
                  <td>Standard</td>
                  <td>Standard</td>
                  <td>Advanced</td>
                  <td>Advanced</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Smart Search</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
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
                    Vault for eDiscovery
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
                    Backup options for <br /> Drive and Gmail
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
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-starter&billingcycle=annually">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>{" "}
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-standard&billingcycle=annually">
                      <button
                        class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300"
                        id="addToCart"
                      >
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/gsuite-business-plus&billingcycle=annually">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2">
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

        {/* <div class="overflow-auto" id="comparison">
          <table
            class="table-auto w-4/4 mx-auto p-10 border border-collapse text-center min-w-max"
            cellpadding="20px"
          >
            <thead>
              <tr>
                <th class="divide-y"></th>
                <th>
                  <p class="mb-5">Business Starter</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    499
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 1-yr term (25% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at different rate*
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/business-starter&billingcycle=annually">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">Business Standard</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    1,799
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 1-yr term (25% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/business-standard&billingcycle=annually">
                    <button
                      class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                      id="addToCart"
                    >
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">Business Plus</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    2,999
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 1-yr term (25% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/business-plus&billingcycle=annually">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">Enterprise</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    XXX
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 1-yr term (25% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Get a Quotation
                    </button>
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="text-right text-sm font-medium">Cloud Storage</td>
                <td>30 GB</td>
                <td>2 TB</td>
                <td>5 TB</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Google Mail</td>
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
                <td class="text-right text-sm font-medium">Google Calendar</td>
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
                <td class="text-right text-sm font-medium">Google Meet</td>
                <td class="text-sm">100 Users</td>
                <td class="text-sm">150 Users</td>
                <td class="text-sm">250 Users</td>
                <td class="text-sm">250 Users</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Google Chat</td>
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
                <td class="text-right text-sm font-medium">Google Docs</td>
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
                <td class="text-right text-sm font-medium">Google Sheets</td>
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
                <td class="text-right text-sm font-medium">Google Slides</td>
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
                <td class="text-right text-sm font-medium">Google TV</td>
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
                  Security & Admin Control
                </td>
                <td class="text-sm">Basic</td>
                <td class="text-sm">Standard</td>
                <td class="text-sm">Enhanced</td>
                <td class="text-sm">Enhanced</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Endpoint Management
                </td>
                <td>Standard</td>
                <td>Standard</td>
                <td>Advanced</td>
                <td>Advanced</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Smart Search</td>
                <td>
                  <i className="bi bi-dash-lg"></i>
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
                  Vault for eDiscovery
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
                  Backup options for <br /> Drive and Gmail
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
                </td>
              </tr>
            </tbody>
          </table>
        </div> */}
      </div>
    </>
  );
}

export default Comparision;
