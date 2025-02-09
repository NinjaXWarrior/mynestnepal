"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
import { useState } from "react";
import { poppinsfont } from "@/components/font/poppins";
import whmcsData from "../../../../../data/whmcs.json";
import { useMemo } from "react";
import { Minus } from "lucide-react";
import { Plus } from "lucide-react";
import { montserratfont } from "@/components/font/montserrat";
import Link from "next/link";

function HostingPlans() {
  const [billingCycle, setBillingCycle] = useState("annually");

  const [selectedPlan, setSelectedPlan] = useState("vps-essential");

  const [updatedPrices, setUpdatedPrices] = useState({
    "vps-essential": {
      monthly: 0,
      annually: 0,
      semiannually: 0,
    },
    "vps-plus": {
      monthly: 0,
      annually: 0,
      semiannually: 0,
    },
    "vps-pro": {
      monthly: 0,
      annually: 0,
      semiannually: 0,
    },
    "vps-ultimate": {
      monthly: 0,
      annually: 0,
      semiannually: 0,
    },
  });

  const [vpsData, setVpsData] = useState({
    "vps-essential": {
      cpu: 1,
      ram: 2,
      storage: 20,
      ipv4: 1,
      bandwidth: "Unmetered",
      rootAccess: true,
      buyLink:
        "https://myaccount.nestwebhost.com/store/vps-servers/vps-essential",
    },
    "vps-plus": {
      cpu: 2,
      ram: 4,
      storage: 40,
      ipv4: 1,
      bandwidth: "Unmetered",
      rootAccess: true,
      buyLink: "https://myaccount.nestwebhost.com/store/vps-servers/vps-plus",
    },
    "vps-pro": {
      cpu: 4,
      ram: 8,
      storage: 160,
      ipv4: 1,
      bandwidth: "Unmetered",
      rootAccess: true,
      buyLink: "https://myaccount.nestwebhost.com/store/vps-servers/vps-pro",
    },
    "vps-ultimate": {
      cpu: 8,
      ram: 16,
      storage: 240,
      ipv4: 1,
      bandwidth: "Unmetered",
      rootAccess: true,
      buyLink:
        "https://myaccount.nestwebhost.com/store/vps-servers/vps-ultimate",
    },
    custom: {
      cpu: 2,
      ram: 2,
      storage: 25,
      ipv4: 1,
      bandwidth: "Unmetered",
      rootAccess: true,
      buyLink:
        "https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-6",
    },
  });

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "vps-essential") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-essential": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              semiannually: item.pricing.NPR.semiannually,
            },
          }));
        } else if (item.slug === "vps-plus") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-plus": {
              monthly: parseInt(item.pricing.NPR.monthly),
              annually: parseInt(item.pricing.NPR.annually),
              semiannually: parseInt(item.pricing.NPR.semiannually),
            },
          }));
        } else if (item.slug === "vps-pro") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-pro": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              semiannually: item.pricing.NPR.semiannually,
            },
          }));
        } else if (item.slug === "vps-ultimate") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "vps-ultimate": {
              monthly: parseInt(item.pricing.NPR.monthly),
              annually: parseInt(item.pricing.NPR.annually),
              semiannually: parseInt(item.pricing.NPR.semiannually),
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  const handleCalculateCustomPrice = () => {
    let price = 0;

    price += vpsData["custom"].cpu * 600;
    price += vpsData["custom"].ram * 250;
    price += vpsData["custom"].storage * 15;

    price += (vpsData["custom"].cpu / 2) * 1400;

    return price;
  };

  return (
    <>
      <section class="mt-16 px-4 lg:px-16 max-w-[100vw] overflow-hidden">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
          <h2
              class={
                "text-center font-bold text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose your{" "}
              <span className="text-[#E9BC34]">Tomcat Hosting</span> plan !
            </h2>
            <div
              class={
                "text-center text-[#424B57] font-normal text-lg max-w-[700px] mt-2 " +
                poppinsfont
              }
            >
              Tailored Plans to Elevate and Empower Every Aspect of Your Online
              Presence.
            </div>
          </div>

          <div className="flex items-center justify-center gap-8 w-full mt-12 pb-10 md:pb-0 relative flex-wrap">
            {/* <div className="flex flex-col items-center justify-center">
              <div className={`mb-2 text-[#393939] font-[500] ${poppinsfont}`}>
                Base-Level VPS
              </div>
              <div
                className={
                  "flex bg-[#F4F4F4] rounded-[4px] px-1 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                  poppinsfont
                }
              >
                <div
                  className={
                    selectedPlan === "np-1"
                      ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                      : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                  }
                  onClick={() => setSelectedPlan("np-1")}
                >
                  VPS-1
                </div>
                <div
                  className={
                    selectedPlan === "np-2"
                      ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                      : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                  }
                  onClick={() => setSelectedPlan("np-2")}
                >
                  VPS-2
                </div>
              </div>
            </div> */}
            <div className="flex flex-col items-center justify-center">
              <div className={`mb-2 text-[#393939] font-[500] ${poppinsfont}`}>
                VPS Elite
              </div>
              <div
                className={
                  "flex bg-[#F4F4F4] rounded-[4px] px-1 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                  poppinsfont
                }
              >
                <div
                  className={
                    selectedPlan === "vps-essential"
                      ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                      : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                  }
                  onClick={() => setSelectedPlan("vps-essential")}
                >
                  VPS Essential
                </div>
                <div
                  className={
                    selectedPlan === "vps-plus"
                      ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                      : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                  }
                  onClick={() => setSelectedPlan("vps-plus")}
                >
                  VPS Plus
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className={`mb-2 text-[#393939] font-[500] ${poppinsfont}`}>
                Extreme-Level VPS
              </div>
              <div
                className={
                  "flex bg-[#F4F4F4] rounded-[4px] px-1 py-2 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                  poppinsfont
                }
              >
                <div
                  className={
                    selectedPlan === "vps-pro"
                      ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                      : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                  }
                  onClick={() => setSelectedPlan("vps-pro")}
                >
                  VPS Pro
                </div>
                <div
                  className={
                    selectedPlan === "vps-ultimate"
                      ? "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                      : "py-2 md:py-3 px-2 md:px-4 mx-[8px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                  }
                  onClick={() => setSelectedPlan("vps-ultimate")}
                >
                  VPS Ultimate
                </div>
              </div>
            </div>
            {/* <div className="flex flex-col items-center justify-center">
              <div className={`mb-2 text-[#393939] font-[500] ${poppinsfont}`}>
                Supreme VPS
              </div>
              <div
                className={
                  "border border-black rounded-[8px] font-[400] text-[13px] md:text-[14px] " +
                  poppinsfont
                }
              >
                <div
                  className={
                    selectedPlan === "custom"
                      ? "px-4 py-[14px] rounded-[6px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer"
                      : "px-4 py-[14px] rounded-[6px] hover:bg-[#1D2A3B] hover:text-white transition-all duration-300 ease-in-out cursor-pointer"
                  }
                  onClick={() => setSelectedPlan("custom")}
                >
                  Custom Configurations
                </div>
              </div>
            </div> */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 mt-12 gap-10">
            <div className="col-span-1 md:col-span-4 border border-[#E3E3E3] rounded-lg p-5 flex flex-col items-center justify-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 w-full md:divide-x-[1px] pb-8">
                <div className="flex flex-col items-center justify-center">
                  <div
                    className={`text-[#393939] font-[500] text-[24px] ${poppinsfont}`}
                  >
                    CPU
                  </div>
                  <div
                    className={`text-[#393939] font-[600] text-[40px] flex items-center justify-center w-full gap-8 ${poppinsfont}`}
                  >
                    {/* <button
                      onClick={(e) => {
                        setSelectedPlan("custom");
                        if (vpsData["custom"].cpu > 2) {
                          setVpsData((prev) => ({
                            ...prev,
                            custom: {
                              ...prev.custom,
                              cpu: prev.custom.cpu - 2,
                            },
                          }));
                        }
                      }}
                      className="bg-[#F5F5F5] h-[40px] w-[40px] rounded-[4px] flex items-center justify-center"
                    >
                      <Minus size={20} />
                    </button> */}
                    {vpsData[selectedPlan].cpu}
                    {/* <button
                      onClick={(e) => {
                        setSelectedPlan("custom");
                        setVpsData((prev) => {
                          return {
                            ...prev,
                            custom: {
                              ...prev.custom,
                              cpu: prev.custom.cpu + 2,
                              ram: (prev.custom.cpu + 2) * 2,
                            },
                          };
                          // if (
                          //   vpsData["custom"].cpu + 2 >
                          //   vpsData["custom"].ram
                          // ) {
                          //   return {
                          //     ...prev,
                          //     custom: {
                          //       ...prev.custom,
                          //       cpu: prev.custom.cpu + 2,
                          //       ram: (prev.custom.cpu + 2) * 2,
                          //     },
                          //   };
                          // }

                          // return {
                          //   ...prev,
                          //   custom: {
                          //     ...prev.custom,
                          //     cpu: prev.custom.cpu + 2,
                          //   },
                          // };
                        });
                      }}
                      className="bg-[#F5F5F5] h-[40px] w-[40px] rounded-[4px] flex items-center justify-center"
                    >
                      <Plus size={20} />
                    </button> */}
                  </div>
                  <div
                    className={`text-[#393939] font-[400] text-[14px] ${poppinsfont}`}
                  >
                    Core
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <div
                    className={`text-[#393939] font-[500] text-[24px] ${poppinsfont}`}
                  >
                    RAM
                  </div>
                  <div
                    className={`text-[#393939] font-[600] text-[40px] flex items-center justify-center w-full gap-8 ${poppinsfont}`}
                  >
                    {/* <button
                      onClick={(e) => {
                        setSelectedPlan("custom");
                        if (vpsData["custom"].ram > 2) {
                          if (vpsData["custom"].cpu < vpsData["custom"].ram) {
                            setVpsData((prev) => ({
                              ...prev,
                              custom: {
                                ...prev.custom,
                                ram: prev.custom.ram - 1,
                              },
                            }));
                          }
                        }
                      }}
                      className="bg-[#F5F5F5] h-[40px] w-[40px] rounded-[4px] flex items-center justify-center"
                    >
                      <Minus size={20} />
                    </button> */}
                    {vpsData[selectedPlan].ram}
                    {/* <button
                      onClick={(e) => {
                        setSelectedPlan("custom");
                        setVpsData((prev) => ({
                          ...prev,
                          custom: {
                            ...prev.custom,
                            ram: prev.custom.ram + 1,
                          },
                        }));
                      }}
                      className="bg-[#F5F5F5] h-[40px] w-[40px] rounded-[4px] flex items-center justify-center"
                    >
                      <Plus size={20} />
                    </button> */}
                  </div>
                  <div
                    className={`text-[#393939] font-[400] text-[14px] ${poppinsfont}`}
                  >
                    GB
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <div
                    className={`text-[#393939] font-[500] text-[24px] ${poppinsfont}`}
                  >
                    Storage
                  </div>
                  <div
                    className={`text-[#393939] font-[600] text-[40px] flex items-center justify-center w-full gap-8 ${poppinsfont}`}
                  >
                    {/* <button
                      onClick={(e) => {
                        setSelectedPlan("custom");
                        if (vpsData["custom"].storage > 25) {
                          setVpsData((prev) => ({
                            ...prev,
                            custom: {
                              ...prev.custom,
                              storage: prev.custom.storage - 5,
                            },
                          }));
                        }
                      }}
                      className="bg-[#F5F5F5] h-[40px] w-[40px] rounded-[4px] flex items-center justify-center"
                    >
                      <Minus size={20} />
                    </button> */}
                    {vpsData[selectedPlan].storage}
                    {/* <button
                      onClick={(e) => {
                        setSelectedPlan("custom");
                        setVpsData((prev) => ({
                          ...prev,
                          custom: {
                            ...prev.custom,
                            storage: prev.custom.storage + 5,
                          },
                        }));
                      }}
                      className="bg-[#F5F5F5] h-[40px] w-[40px] rounded-[4px] flex items-center justify-center"
                    >
                      <Plus size={20} />
                    </button> */}
                  </div>
                  <div
                    className={`text-[#393939] font-[400] text-[14px] ${poppinsfont}`}
                  >
                    GB
                  </div>
                </div>
              </div>
              <div className="w-full border-t border-t-[#E3E3E3] pt-8 flex flex-col items-start justify-start">
                <div
                  className={`text-[#393939] font-[600] text-[20px] ${montserratfont}`}
                >
                  All International VPS Plan Includes:
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0 w-full mt-4">
                  <div className="flex flex-col items-start justify-start gap-2">
                    <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>Global</b> Data Centers
                    </div>
                    <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>SSD</b> Storage
                    </div>
                    <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>Full Root</b> Access
                    </div>
                    <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>DDoS</b> Protection
                    </div>
                    <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>24/7</b> Customer Support
                    </div>
                  </div>
                  <div className="flex flex-col items-start justify-start gap-2">
                    {/* <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>Daily</b> Backups
                    </div> */}
                    {/* <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      Free Website Migration
                    </div> */}
                    {/* <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>Direct</b> Admin Panel
                    </div> */}
                    <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>IPv4 & IPv6</b> Support
                    </div>
                    <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>99.99%</b> Uptime Guarantee
                    </div>
                    <div
                      className={`text-[#393939] flex items-center justify-center gap-2 ${poppinsfont}`}
                    >
                      <i class="bi bi-check2 text-green-600 text-xl"></i>
                      <b>High</b> Speed Connectivity
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-1 md:col-span-2 bg-[#F8F8F8] p-5 rounded-lg flex flex-col items-start justify-start">
              <div
                className={`text-[#393939] font-[600] text-[20px] ${montserratfont}`}
              >
                Your Customized VPS
              </div>
              <div
                className={`text-[#707070] font-[400] text-[16px] mt-2 ${montserratfont}`}
              >
                Your VPS (Virtual Private Server) will be set up with these
                settings.
              </div>
              <div className="mt-4 flex items-center justify-between w-full">
                <div
                  className={`text-[#393939] font-[400] ${poppinsfont} flex justify-center items-center gap-2`}
                >
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  vCore
                </div>
                <div className={`text-[#393939] font-[600] ${poppinsfont}`}>
                  {vpsData[selectedPlan].cpu}
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between w-full">
                <div
                  className={`text-[#393939] font-[400] ${poppinsfont} flex justify-center items-center gap-2`}
                >
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  RAM
                </div>
                <div className={`text-[#393939] font-[600] ${poppinsfont}`}>
                  {vpsData[selectedPlan].ram}
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between w-full">
                <div
                  className={`text-[#393939] font-[400] ${poppinsfont} flex justify-center items-center gap-2`}
                >
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  SSD
                </div>
                <div className={`text-[#393939] font-[600] ${poppinsfont}`}>
                  {vpsData[selectedPlan].storage}
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between w-full">
                <div
                  className={`text-[#393939] font-[400] ${poppinsfont} flex justify-center items-center gap-2`}
                >
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  IPV4 Address
                </div>
                <div className={`text-[#393939] font-[600] ${poppinsfont}`}>
                  {vpsData[selectedPlan].ipv4}
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between w-full">
                <div
                  className={`text-[#393939] font-[400] ${poppinsfont} flex justify-center items-center gap-2`}
                >
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  Unmetered  Bandwidth
                </div>
                <div className={`text-[#393939] font-[600] ${poppinsfont}`}>
                  {vpsData[selectedPlan].bandwidth === "Unmetered"
                    ? "Yes"
                    : "No"}
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between w-full">
                <div
                  className={`text-[#393939] font-[400] ${poppinsfont} flex justify-center items-center gap-2`}
                >
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  Root Access
                </div>
                <div className={`text-[#393939] font-[600] ${poppinsfont}`}>
                  {vpsData[selectedPlan].rootAccess ? "Yes" : "No"}
                </div>
              </div>
              {/* <div className="mt-2 flex items-center justify-between w-full">
                <div className={`text-[#393939] font-[400] ${poppinsfont}`}>
                  Windows Licence
                </div>
                <div className={`text-[#393939] font-[600] ${poppinsfont}`}>
                  {selectedPlan === "np-2"
                    ? "+ NPR. 1400"
                    : selectedPlan === "np-4"
                    ? "+ NPR. 2800"
                    : selectedPlan === "np-5"
                    ? "+ NPR. 4200"
                    : selectedPlan === "np-6"
                    ? "+ NPR. 5600"
                    : `+ NPR. ${(vpsData["custom"].cpu / 2) * 1400}`}
                </div>
              </div> */}
              <div className="mt-2 flex items-center justify-between w-full">
                <div
                  className={`text-[#393939] font-[400] ${poppinsfont} flex justify-center items-center gap-2 `}
                >
                  <i class="bi bi-check2 text-green-600 text-xl"></i>
                  Payment
                </div>
                <div className={`text-[#393939] font-[600] ${poppinsfont}`}>
                  <select
                    value={billingCycle}
                    onChange={(e) => setBillingCycle(e.target.value)}
                    className="bg-white text-[14px] border-[1px] border-[#1818B3] outline-none rounded-[6px] py-[8px] px-[6px]"
                  >
                    {/* <option value="monthly">Monthly</option> */}
                    <option value="semiannually">Semi-Annually</option>
                    <option value="annually">Annually</option>
                  </select>
                </div>
              </div>
              <div className="mt-4 w-full flex items-center justify-center">
                {selectedPlan !== "custom" ? (
                  <div className="flex items-center gap-2 justify-center">
                    <span className="text-2xl text-[#242424] font-[600]">
                      रू.
                    </span>
                    <div
                      className={`text-[#242424] font-[700] text-[48px] ${montserratfont}`}
                    >
                      {billingCycle === "triennially"
                        ? updatedPrices[selectedPlan][billingCycle] / 36
                        : billingCycle === "semiannually"
                        ? updatedPrices[selectedPlan][billingCycle] / 6
                        : billingCycle === "annually"
                        ? updatedPrices[selectedPlan][billingCycle] / 12
                        : updatedPrices[selectedPlan][billingCycle]}
                    </div>
                    <div
                      className={`text-[#242424] font-[400] text-[16px] pt-2 ${montserratfont}`}
                    >
                      /mo
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 justify-center">
                    <span className="text-2xl text-[#242424] font-[600]">
                      रू.
                    </span>
                    <div
                      className={`text-[#242424] font-[700] text-[48px] ${montserratfont}`}
                    >
                      {handleCalculateCustomPrice()}
                    </div>
                    <div
                      className={`text-[#242424] font-[400] text-[16px] pt-2 ${montserratfont}`}
                    >
                      /mo
                    </div>
                  </div>
                )}
              </div>
              <div className="w-full mt-2 flex items-center justify-center">
                <Link
                  href={vpsData[selectedPlan].buyLink}
                  className="w-full bg-[#242424] text-white rounded-3xl py-[12px] text-[15px] font-[500] text-center"
                >
                  Add to cart
                </Link>
              </div>
            </div>
          </div>
          <div class="grid md:grid-cols-3 mt-16"></div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;
