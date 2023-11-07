"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import { useState, useEffect } from "react";

function Comparision() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      {isClient && (
        <section class="px-4 lg:px-16 pt-20 pb-5">
          <div class="container mx-auto md:4/4"></div>
          <p
            class={
              "font-bold text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            The Features Determined Perfectly for the <br /> G-Suite Plan you
            Choose
          </p>

          <div class="overflow-auto" id="comparison">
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
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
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
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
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
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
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
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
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
          </div>

          {/* <!-- External domains modal --> */}
          <div
            id="externalDomainsModal"
            data-modal-backdrop="static"
            tabindex="-1"
            aria-hidden="true"
            class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
          >
            <div class="relative w-full max-w-2xl max-h-full">
              {/* <!-- Modal content --> */}
              <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
                {/* <!-- Modal header --> */}
                <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                    External Domains Explained
                  </h3>
                  <button
                    type="button"
                    class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-hide="externalDomainsModal"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </div>
                {/* <!-- Modal body --> */}
                <div class="p-6 space-y-6">
                  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    Domains registered elsewhere may be pointed/used with our
                    hosting plans.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- weekly backup modal ends --> */}

          {/* <!-- sub domains modal --> */}
          <div
            id="subdomainsModal"
            data-modal-backdrop="static"
            tabindex="-1"
            aria-hidden="true"
            class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
          >
            <div class="relative w-full max-w-2xl max-h-full">
              {/* <!-- Modal content --> */}
              <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
                {/* <!-- Modal header --> */}
                <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                    Sub Domains Explained
                  </h3>
                  <button
                    type="button"
                    class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-hide="subdomainsModal"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </div>
                {/* <!-- Modal body --> */}
                <div class="p-6 space-y-6">
                  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    Subdomain may be setup from aliases as well as the primary
                    domain. Additionally, subdomains may be 'pointed' to any
                    subdirectory in the hosting account.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- sub domains modal ends --> */}

          {/* <!--alias modal starts--> */}
          <div
            id="aliasModal"
            data-modal-backdrop="static"
            tabindex="-1"
            aria-hidden="true"
            class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
          >
            <div class="relative w-full max-w-2xl max-h-full">
              {/* <!-- Modal content --> */}
              <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
                {/* <!-- Modal header --> */}
                <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                    Alias Explained
                  </h3>
                  <button
                    type="button"
                    class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                    data-modal-hide="aliasModal"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </div>
                {/* <!-- Modal body --> */}
                <div class="p-6 space-y-6">
                  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    Aliases allow you to point more than one domain name to an
                    existing hosting account.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* <!-- alias modal ends --> */}
        </section>
      )}
    </>
  );
}

export default Comparision;
