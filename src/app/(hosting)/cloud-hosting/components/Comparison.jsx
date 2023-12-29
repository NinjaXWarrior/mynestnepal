"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import { useRef } from "react";

function Comparison() {
  const divRef = useRef(null);

  const scrollToElement = () => {
    if (divRef.current !== null) {
      divRef.current.scrollIntoView({ behavior: "smooth" });
      console.log("scrolling");
    }
  };

  return (
    <>
      <section
        class="flex flex-col items-center justify-center w-full px-4 lg:px-12 pt-2 pb-5 mt-16 mb-10 container mx-auto"
        id="comparision"
      >
        <div onMouseEnter={() => scrollToElement()}>
          <p
            class={
              "font-bold text-4xl mb-16 md:mb-10 md:text-center leading-[42px] md:leading-[50px] text-[#242424] max-w-[800px] " +
              sourceserifprofont
            }
          >
            The Resources Determined Perfectly for the{" "}
            <span className="text-[#1818B3]">Hosting Plans</span> you Choose
          </p>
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
                  <p class="mb-5">Cloud Thikka</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    150
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 3-yr term (70% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka&billingcycle=triennially">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>{" "}
                  </Link>
                </th>
                <th>
                  <p class="mb-5">Cloud Ramro</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    210
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 3-yr term (30% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=triennially">
                    <button
                      class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                      id="addToCart"
                    >
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">Cloud Babaal</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                    <span class="text-lg">रू.</span>
                    390
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>
                  <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                    With a 3-yr term (70% savings)
                  </p>
                  <p class="text-xs mb-2 font-normal text-gray-500">
                    Renews at same price
                  </p>
                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal&billingcycle=triennially">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="text-right text-sm font-medium">Host Website</td>
                <td>1</td>
                <td>5</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Free Domain</td>
                <td>
                  <i className="bi bi-dash"></i>
                </td>
                <td>
                  <i className="bi bi-dash"></i>
                </td>
                <td>
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  nvme-SSD Disk Space
                </td>
                <td>5 GB </td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Bandwidth</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">cPanel</td>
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
                <td class="text-right text-sm font-medium">Addon Domain </td>
                <td>
                  <i className="bi bi-dash"></i>
                </td>
                <td>5</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Subdomains</td>
                <td>7</td>
                <td>15</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">SSL Certificate</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">FTP Users</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Free Website Backup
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
                  Quota Per Email Account{" "}
                </td>
                <td>1 GB</td>
                <td>5 GB</td>
                <td>10 GB</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Email Accounts </td>
                <td>10</td>
                <td>50</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Litespeed Webserver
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
                  Immunify360 Protection{" "}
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
                  WP Bruteforce Protection{" "}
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
                <td class="text-right text-sm font-medium">Softaculous</td>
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
                <td class="text-right text-sm font-medium">AccelerateWP</td>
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
                  Web Cache Manager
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
                <td class="text-right text-sm font-medium">PostGreSQL</td>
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
                  WP Deluxe Toolkit
                </td>
                <td>
                  <i className="bi bi-dash"></i>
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
                  Git Version Control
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
                  Automated Off-Site Backups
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
                <td class="text-right text-sm font-medium">Terminal Access </td>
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
                  Python Compatibility{" "}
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
                  NodeJs Compatibility{" "}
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
                  Ruby Compatibility{" "}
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

        <div
          ref={divRef}
          className="max-h-[900px] overflow-y-hidden overflow-x-scroll xl:overflow-x-hidden border border-blue-500 rounded-[24px] grid grid-rows-1 w-full"
        >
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
                    <p class="mb-2">Cloud Thikka</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      150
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
                    <p class="mb-2">Cloud Ramro</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      210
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
                    <p class="mb-2">Cloud Babaal</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      390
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
                  <td class="text-right text-sm font-medium">Host Website</td>
                  <td>1</td>
                  <td>5</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Free Domain</td>
                  <td>
                    <i className="bi bi-dash"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    nvme-SSD Disk Space
                  </td>
                  <td>5 GB </td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Bandwidth</td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">cPanel</td>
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
                  <td class="text-right text-sm font-medium">Addon Domain </td>
                  <td>
                    <i className="bi bi-dash"></i>
                  </td>
                  <td>5</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Subdomains</td>
                  <td>7</td>
                  <td>15</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    SSL Certificate
                  </td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">FTP Users</td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Free Website Backup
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
                    Quota Per Email Account{" "}
                  </td>
                  <td>1 GB</td>
                  <td>5 GB</td>
                  <td>10 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Email Accounts{" "}
                  </td>
                  <td>10</td>
                  <td>50</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Litespeed Webserver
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
                    Immunify360 Protection{" "}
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
                    WP Bruteforce Protection{" "}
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
                  <td class="text-right text-sm font-medium">Softaculous</td>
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
                  <td class="text-right text-sm font-medium">AccelerateWP</td>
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
                    Web Cache Manager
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
                  <td class="text-right text-sm font-medium">PostGreSQL</td>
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
                    WP Deluxe Toolkit
                  </td>
                  <td>
                    <i className="bi bi-dash"></i>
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
                    Git Version Control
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
                    Automated Off-Site Backups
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
                    Terminal Access{" "}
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
                    Python Compatibility{" "}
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
                    NodeJs Compatibility{" "}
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
                    Ruby Compatibility{" "}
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
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka&billingcycle=triennially">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>{" "}
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=triennially">
                      <button
                        class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300"
                        id="addToCart"
                      >
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=triennially">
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
      </section>
    </>
  );
}

export default Comparison;
