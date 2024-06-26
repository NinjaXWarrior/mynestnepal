"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import { useMemo } from "react";
import { useEffect } from "react";
import { useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";

function Comparison() {
  const [updatedPrices, setUpdatedPrices] = useState({
    basic: 0,
    starter: 0,
    extreme: 0,
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "basic") {
          setUpdatedPrices((prev) => ({
            ...prev,
            basic: item.pricing.NPR.triennially,
          }));
          console.log(item.pricing.NPR.triennially);
        } else if (item.slug === "starter") {
          setUpdatedPrices((prev) => ({
            ...prev,
            starter: item.pricing.NPR.triennially,
          }));
          console.log(item.pricing.NPR.triennially);
        } else if (item.slug === "extreme") {
          setUpdatedPrices((prev) => ({
            ...prev,
            extreme: item.pricing.NPR.triennially,
          }));
          console.log(item.pricing.NPR.triennially);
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
      <section
        class="flex flex-col items-center justify-center w-full px-4 lg:px-12 pt-2 pb-5 mt-16 mb-10 container mx-auto"
        id="comparision"
      >
        <div>
          <h3
            id="comparisionTable"
            class={
              "font-bold text-4xl mb-16 md:mb-10 md:text-center leading-[42px] md:leading-[50px] text-[#242424] max-w-[800px] " +
              sourceserifprofont
            }
          >
            The Resources Determined Perfectly for the{" "}
            <span className="text-primaryBlue">Hosting Plans</span> you Choose
          </h3>
        </div>

        <div className="max-h-[900px] w-full overflow-y-hidden overflow-x-scroll xl:overflow-x-scroll border border-blue-500 rounded-[24px] grid grid-rows-1">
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
                    <p class="mb-2">Basic</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices.basic}
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 3-yr term (70% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Starter</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices.starter / 36}
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 3-yr term (70% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Extreme</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices.extreme / 36}
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 3-yr term (70% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                  </th>
                  {/* <th>
                    <p class="mb-2">Powerful</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices.powerful / 36}
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 3-yr term (70% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                  </th> */}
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
                  <td class="text-right text-sm font-medium">Free Domain</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  {/* <td>
                    <i className="bi bi-check-lg"></i>
                  </td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Dedicated LVE RAM
                  </td>
                  <td class="text-sm">2GB</td>
                  <td class="text-sm">2GB</td>
                  <td class="text-sm">4GB</td>
                  {/* <td class="text-sm">8GB</td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    NVMe SSD Storage
                  </td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  {/* <td class="text-sm">Unlimited</td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Bandwidth</td>
                  <td class="text-sm">Unmetered</td>
                  <td class="text-sm">Unmetered</td>
                  <td class="text-sm">Unmetered</td>
                  {/* <td class="text-sm">Unmetered</td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Monthly bandwidth
                  </td>
                  <td class="text-sm">Unmetered</td>
                  <td class="text-sm">Unmetered</td>
                  <td class="text-sm">Unmetered</td>
                  {/* <td class="text-sm">Unmetered</td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Databases</td>
                  <td class="text-sm">Unmetered</td>
                  <td class="text-sm">Unmetered</td>
                  <td class="text-sm">Unmetered</td>
                  {/* <td class="text-sm">Unmetered</td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Websites</td>
                  <td class="text-sm">1</td>
                  <td class="text-sm">1</td>
                  <td class="text-sm">5</td>
                  {/* <td class="text-sm">Unlimited</td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">SSL</td>
                  <td class="text-sm">Free/Paid</td>
                  <td class="text-sm">Free/Paid</td>
                  <td class="text-sm">Free/Paid</td>
                  {/* <td class="text-sm">Free/Paid</td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Cloud Backups <br /> Per Day
                  </td>
                  <td class="text-sm">2</td>
                  <td class="text-sm">2</td>
                  <td class="text-sm">4</td>
                  {/* <td class="text-sm">8</td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Softaculous Installer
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
                  {/* <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Free Website Migration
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
                  {/* <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    WordPress Cache Optimization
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
                  {/* <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td> */}
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Dedicated vCPU</td>
                  <td class="text-sm">2 Cores </td>
                  <td class="text-sm">2 Cores </td>
                  <td class="text-sm">2 Cores </td>
                  {/* <td class="text-sm">4 Cores </td> */}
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
                    <Link href="https://myaccount.nestwebhost.com/store/dedicated-hosting/basic">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>{" "}
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/store/dedicated-hosting/starter">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>{" "}
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/store/dedicated-hosting/extreme">
                      <button
                        class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300"
                        id="addToCart"
                      >
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  {/* <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/dedicated-hosting/powerful&billingcycle=annually">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>
                    </Link>
                  </th> */}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* <div class="overflow-auto" id="comparison">
          <table
            class="comparision-table table-auto w-4/4 mx-auto p-10 border border-collapse text-center min-w-max"
            cellpadding="20px"
          >
            <thead>
              <tr>
                <th class="divide-y"></th>
                <th>
                  <p class="mb-5">Starter</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    1,099
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 1-yr term (X% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/dedicated-hosting/starter">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>{" "}
                  </Link>
                </th>
                <th>
                  <p class="mb-5">Extreme</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    2,099
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 1-yr term (X% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/dedicated-hosting/extreme">
                    <button
                      class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                      id="addToCart"
                    >
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">Powerful</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    X,XXX
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 3-yr term (70% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Get A Quotation
                    </button>
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="text-right text-sm font-medium">Free Domain</td>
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
                  Dedicated LVE RAM
                </td>
                <td class="text-sm">2GB</td>
                <td class="text-sm">4GB</td>
                <td class="text-sm">8GB</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">NVMe SSD Storage</td>
                <td class="text-sm">Unlimited</td>
                <td class="text-sm">Unlimited</td>
                <td class="text-sm">Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Bandwidth</td>
                <td class="text-sm">Unmetered</td>
                <td class="text-sm">Unmetered</td>
                <td class="text-sm">Unmetered</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Monthly bandwidth
                </td>
                <td class="text-sm">Unmetered</td>
                <td class="text-sm">Unmetered</td>
                <td class="text-sm">Unmetered</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Databases</td>
                <td class="text-sm">Unmetered</td>
                <td class="text-sm">Unmetered</td>
                <td class="text-sm">Unmetered</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Websites</td>
                <td class="text-sm">1</td>
                <td class="text-sm">5</td>
                <td class="text-sm">Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">SSL</td>
                <td class="text-sm">Free/Paid</td>
                <td class="text-sm">Free/Paid</td>
                <td class="text-sm">Free/Paid</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Cloud Backups <br /> Per Day
                </td>
                <td class="text-sm">2</td>
                <td class="text-sm">4</td>
                <td class="text-sm">8</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Softaculous Installer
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
                  Free Website Migration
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
                  WordPress Cache Optimization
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
                <td class="text-right text-sm font-medium">Dedicated vCPU</td>
                <td class="text-sm">2 Cores </td>
                <td class="text-sm">2 Cores </td>
                <td class="text-sm">4 Cores </td>
              </tr>
            </tbody>
          </table>
        </div> */}
      </section>
    </>
  );
}

export default Comparison;
