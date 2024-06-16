"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import { useMemo } from "react";
import { useEffect } from "react";
import { useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";

function Comparision() {
  const [updatedPrices, setUpdatedPrices] = useState({
    "np-1": 0,
    "np-2": 0,
    "np-3": 0,
    "np-4": 0,
    "np-5": 0,
    "np-6": 0,
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "np-1") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-1": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "np-2") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-2": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "np-3") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-3": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "np-4") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-4": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "np-5") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-5": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "np-6") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "np-6": item.pricing.NPR.triennially,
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
            Compare All Nepal Based VPS Hosting Packages{" "}
            <span className="text-primaryBlue">Price &</span> Features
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
                    <p class="mb-2">NP-1</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["np-1"] / 36}
                      <span class="text-xl font-[Poppins] font-normal">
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
                    <p class="mb-2">NP-2</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["np-2"] / 36}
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
                    <p class="mb-2">NP-3</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["np-3"] / 36}
                      <span class="text-xl font-[Poppins] font-normal">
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
                    <p class="mb-2">NP-4</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["np-4"] / 36}
                      <span class="text-xl font-[Poppins] font-normal">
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
                    <p class="mb-2">NP-5</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["np-5"] / 36}
                      <span class="text-xl font-[Poppins] font-normal">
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
                    <p class="mb-2">NP-6</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["np-6"] / 36}
                      <span class="text-xl font-[Poppins] font-normal">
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
                  <td class="text-right text-sm font-medium">vCore(s)</td>
                  <td>1</td>
                  <td>2</td>
                  <td>3</td>
                  <td>4</td>
                  <td>6</td>
                  <td>8</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium"> RAM </td>
                  <td>2 GB </td>
                  <td>4 GB </td>
                  <td>6 GB</td>
                  <td>8 GB</td>
                  <td>12 GB</td>
                  <td>16 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    nvme-SSD Disk Space
                  </td>
                  <td>25 GB </td>
                  <td>50 GB </td>
                  <td>80 GB</td>
                  <td>100 GB</td>
                  <td>150 GB</td>
                  <td>300 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">IPv4 Address </td>
                  <td>1</td>
                  <td>1</td>
                  <td>1</td>
                  <td>1</td>
                  <td>1</td>
                  <td>1</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Unmetered Bandwidth{" "}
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
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Root Access</td>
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
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-1&billingcycle=triennially">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>{" "}
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-2&billingcycle=triennially">
                      <button
                        class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300"
                        id="addToCart"
                      >
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-3&billingcycle=triennially">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-4&billingcycle=triennially">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>{" "}
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-5&billingcycle=triennially">
                      <button
                        class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300"
                        id="addToCart"
                      >
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-6&billingcycle=triennially">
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
                  <p class="mb-5">NP-1</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3 mb-3">
                    <span class="text-lg">रू.</span>
                    1,399
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-1">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>{" "}
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-2</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    2,799
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-2">
                    <button
                      class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                      id="addToCart"
                    >
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-3</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    4,199
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-3">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-4</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    5,999
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-4">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-5</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    8,999
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-5">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-6</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    11,999
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-6">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="text-right text-sm font-medium">vCore(s)</td>
                <td>1</td>
                <td>2</td>
                <td>3</td>
                <td>4</td>
                <td>6</td>
                <td>8</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium"> RAM </td>
                <td>2 GB </td>
                <td>4 GB </td>
                <td>6 GB</td>
                <td>8 GB</td>
                <td>12 GB</td>
                <td>16 GB</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  nvme-SSD Disk Space
                </td>
                <td>25 GB </td>
                <td>50 GB </td>
                <td>80 GB</td>
                <td>100 GB</td>
                <td>150 GB</td>
                <td>300 GB</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">IPv4 Address </td>
                <td>1</td>
                <td>1</td>
                <td>1</td>
                <td>1</td>
                <td>1</td>
                <td>1</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Unmetered Bandwidth{" "}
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
                <td>
                  <i className="bi bi-check-lg"></i>
                </td>
                <td>
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Root Access</td>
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
      </section>
    </>
  );
}

export default Comparision;
