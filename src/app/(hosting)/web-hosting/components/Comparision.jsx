"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import { useMemo } from "react";
import { useEffect } from "react";
import { useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";

function Comparision() {
  const [updatedPrices, setUpdatedPrices] = useState({
    "web-essential": 0,
    "web-plus": 0,
    "web-pro": 0,
    "web-ultimate": 0,
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "web-essential") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-essential": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "web-plus") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-plus": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "web-pro") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-pro": item.pricing.NPR.triennially,
          }));
        } else if (item.slug === "web-ultimate") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "web-ultimate": item.pricing.NPR.triennially,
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
                    <p class="mb-2">Web Essential</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["web-essential"] / 36}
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
                    <p class="mb-2">Web Plus</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["web-plus"] / 36}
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
                    <p class="mb-2">Web Pro</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["web-pro"] / 36}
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
                    <p class="mb-2">Web Ultimate</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      {updatedPrices["web-ultimate"] / 36}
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
                  <td class="text-right text-sm font-medium">
                    Free domain with <br /> annual plan
                  </td>
                  <td>
                    <i className="bi bi-dash"></i>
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
                  <td class="text-right text-sm font-medium">Websites</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    NVMe SSD Storage
                  </td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Email Accounts</td>
                  <td class="text-sm">10</td>
                  <td class="text-sm">25</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Monthly bandwidth
                  </td>
                  <td class="text-sm">Unmetered</td>
                  <td class="text-sm">Unmetered</td>
                  <td class="text-sm">Unmetered</td>
                  <td class="text-sm">Unmetered</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Shared CPUs</td>
                  <td class="text-sm">1</td>
                  <td class="text-sm">1</td>
                  <td class="text-sm">2</td>
                  <td class="text-sm">2</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Memory</td>
                  <td class="text-sm">2 GB</td>
                  <td class="text-sm">2 GB</td>
                  <td class="text-sm">4 GB</td>
                  <td class="text-sm">4 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Input/output (I/O)
                  </td>
                  <td class="text-sm">5 Mb/s</td>
                  <td class="text-sm">10 Mb/s</td>
                  <td class="text-sm">20 Mb/s</td>
                  <td class="text-sm">30 Mb/s</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Terminal Access
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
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
                    Python Compatibility
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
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
                    Nodejs Compatibility
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">FTP users</td>
                  <td class="text-sm">1</td>
                  <td class="text-sm">5</td>
                  <td class="text-sm">25</td>
                  <td class="text-sm">50</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    MySQL databases
                  </td>
                  <td class="text-sm">5 </td>
                  <td class="text-sm">10 </td>
                  <td class="text-sm">25 </td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">PostgreSQL</td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Backups</td>
                  <td class="text-sm">Weekly</td>
                  <td class="text-sm">Daily</td>
                  <td class="text-sm">Daily</td>
                  <td class="text-sm">Daily</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Direct database access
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
                  <td class="text-right text-sm font-medium">DNS management</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">Premium DNS</td>
                  <td class="text-sm">Premium DNS</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Access with www.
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
                    External domains &nbsp;
                    <button
                      data-modal-target="externalDomainsModal"
                      data-modal-toggle="externalDomainsModal"
                      class="fa-solid fa-circle-question"
                      type="button"
                    ></button>
                  </td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Subdomains &nbsp;
                    <button
                      data-modal-target="subdomainsModal"
                      data-modal-toggle="subdomainsModal"
                      class="fa-solid fa-circle-question"
                      type="button"
                    ></button>
                  </td>
                  <td class="text-sm">25</td>
                  <td class="text-sm">50</td>
                  <td class="text-sm">75</td>
                  <td class="text-sm">100</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Alias domains &nbsp;
                    <button
                      data-modal-target="aliasModal"
                      data-modal-toggle="aliasModal"
                      class="fa-solid fa-circle-question"
                      type="button"
                    ></button>
                  </td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Panel type</td>
                  <td class="text-sm">Direct Admin</td>
                  <td class="text-sm">cPanel</td>
                  <td class="text-sm">cPanel</td>
                  <td class="text-sm">cPanel</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Easy application installer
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
                  <td class="text-right text-sm font-medium">phpMyAdmin</td>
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
                  <td class="text-right text-sm font-medium">CloudLinux</td>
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
                  <td class="text-right text-sm font-medium">CageFS</td>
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
                    Password protected <br />
                    directories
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
                    SSH access <br />
                    (secure shell)
                  </td>
                  <td>
                    <i className="bi bi-dash"></i>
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
                    FTP over SSL (FTPS)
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
                    Raw access logs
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
                    Site statistics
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
                  <td class="text-right text-sm font-medium">Premium DNS</td>
                  <td>
                    <i className="bi bi-dash"></i>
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
                    SSL certificate <br />
                    (restrictions apply)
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
                    24/7 hosting <br />
                    expert support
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
                  <td class="text-right text-sm font-medium">Cron jobs</td>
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
                  <td class="text-right text-sm font-medium">File manager</td>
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
                    Number of files
                  </td>
                  <td class="text-sm">Up to 100,000</td>
                  <td class="text-sm">Up to 250,000</td>
                  <td class="text-sm">Up to 500,000</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    125+ free applications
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
                  <td class="text-right text-sm font-medium">Web mail</td>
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
                  <td class="text-right text-sm font-medium">Python</td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">NodeJs</td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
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
                    99.9% uptime <br />
                    guarantee**
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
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
                    <Link href="https://myaccount.nestwebhost.com/store/web-hosting/web-essential?billingcycle=triennially">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>{" "}
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/store/web-hosting/web-plus?billingcycle=triennially">
                      <button
                        class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300"
                        id="addToCart"
                      >
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/store/web-hosting/web-pro?billingcycle=triennially">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Select Plan
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/store/web-hosting/web-ultimate?billingcycle=triennially">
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
    </>
  );
}

export default Comparision;
