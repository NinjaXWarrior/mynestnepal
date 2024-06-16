"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import whmcsData from "../../../../../data/whmcs.json";
import { useMemo } from "react";

function Comparison() {
  const [updatedPrices, setUpdatedPrices] = useState({
    "wordpress-basic": 0,
    "wordpress-regular": 0,
    "wordpress-ideal": 0,
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "wordpress-basic") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "wordpress-basic": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "wordpress-regular") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "wordpress-regular": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "wordpress-ideal") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "wordpress-ideal": item.pricing.NPR.triennially,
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
            "font-bold text-4xl mb-16 md:mb-10 md:text-center leading-[42px] md:leading-[50px] text-[#242424] max-w-[800px] " +
            sourceserifprofont
          }
        >
          The Resources Determined Perfectly for the{" "}
          <span className="text-primaryBlue">Hosting Plans</span> you Choose
        </h3>
      </div>

      <div className="max-h-[900px] overflow-y-hidden overflow-x-scroll xl:overflow-x-scroll border border-blue-500 rounded-[24px] grid grid-rows-1 w-full">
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
                  <p class="mb-2">WordPress Basic</p>
                  <p class="text-4xl font-bold gap-3">
                    <span class="text-lg">रू.</span>
                    {updatedPrices["wordpress-basic"] / 36}
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 3-yr term (70% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                </th>
                <th>
                  <p class="mb-2">WordPress Regular</p>
                  <p class="text-4xl font-bold gap-3">
                    <span class="text-lg">रू.</span>
                    {updatedPrices["wordpress-regular"] / 36}
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 3-yr term (70% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                </th>
                <th>
                  <p class="mb-2">WordPress Ideal</p>
                  <p class="text-4xl font-bold gap-3">
                    <span class="text-lg">रू.</span>
                    {updatedPrices["wordpress-ideal"] / 36}
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 3-yr term (70% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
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
                <td class="text-right text-sm font-medium">Data Center</td>
                <td>London</td>
                <td>London</td>
                <td>London</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Physical RAM </td>
                <td>2 GB </td>
                <td>4 GB </td>
                <td>6 GB</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">CPU Cores </td>
                <td>2 vCPU </td>
                <td>3 vCPU </td>
                <td>4 vCPU</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">SSD Storage </td>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Number of Websites{" "}
                </td>
                <td>1</td>
                <td>3</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Bandwidth</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Database</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Email Account</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Quota Per Email Account
                </td>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Free SSL</td>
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
                  Litespeed Webserver{" "}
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
                <td class="text-right text-sm font-medium">Free Migration </td>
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
                  WP Cache Optimization{" "}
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
                  Daily Automated Backups{" "}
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
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-basic&billingcycle=triennially">
                    <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                      Select Plan
                    </button>{" "}
                  </Link>
                </th>
                <th>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-regular&billingcycle=triennially">
                    <button
                      class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300"
                      id="addToCart"
                    >
                      Select Plan
                    </button>
                  </Link>
                </th>
                <th>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-ideal&billingcycle=triennially">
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

      {/* <div class="overflow-auto" id="comparison">
        <table
          class="comparision-table table-auto w-full mx-auto p-10 border border-collapse text-center min-w-max"
          cellpadding="20px"
        >
          <thead>
            <tr>
              <th class="divide-y"></th>
              <th>
                <p class="mb-5">WordPress Basic</p>
                <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                  <span class="text-lg">रू.</span>
                  2,499
                  <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                </p>
                <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                  With a 3-yr term (30% savings)
                </p>
                <p class="text-xs mb-2 font-normal text-gray-500">
                  Renews at same price
                </p>
                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-basic&billingcycle=triennially">
                  <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                    Add to cart
                  </button>{" "}
                </Link>
              </th>
              <th>
                <p class="mb-5">WordPress Regular</p>
                <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                  <span class="text-lg">रू.</span>
                  4,999
                  <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                </p>
                <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                  With a 3-yr term (30% savings)
                </p>
                <p class="text-xs mb-2 font-normal text-gray-500">
                  Renews at same price
                </p>
                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-regular&billingcycle=triennially">
                  <button
                    class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                    id="addToCart"
                  >
                    Add to cart
                  </button>
                </Link>
              </th>
              <th>
                <p class="mb-5">WordPress Ideal</p>
                <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                  <span class="text-lg">रू.</span>
                  9,999
                  <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                </p>
                <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                  With a 3-yr term (30% savings)
                </p>
                <p class="text-xs mb-2 font-normal text-gray-500">
                  Renews at same price
                </p>
                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-ideal&billingcycle=triennially">
                  <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                    Add to cart
                  </button>
                </Link>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="text-right text-sm font-medium">Data Center</td>
              <td>London</td>
              <td>London</td>
              <td>London</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Physical RAM </td>
              <td>2 GB </td>
              <td>4 GB </td>
              <td>6 GB</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">CPU Cores </td>
              <td>2 vCPU </td>
              <td>3 vCPU </td>
              <td>4 vCPU</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">SSD Storage </td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">
                Number of Websites{" "}
              </td>
              <td>1</td>
              <td>3</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Bandwidth</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Database</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Email Account</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">
                Quota Per Email Account
              </td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Free SSL</td>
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
                Litespeed Webserver{" "}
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
              <td class="text-right text-sm font-medium">Free Migration </td>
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
                WP Cache Optimization{" "}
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
                Daily Automated Backups{" "}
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
          </tbody>
        </table>
      </div> */}
    </div>
  );
}

export default Comparison;
