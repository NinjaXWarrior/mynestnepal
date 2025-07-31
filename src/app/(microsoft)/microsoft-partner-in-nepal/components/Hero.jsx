"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import { useState } from "react";
import Modal from "@/components/reusables/Modal";
import Button from "@/components/reusables/Button";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("microsoft");

  return (
    <div className="relative">
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container mt-3 mb-12">
        <div className="absolute top-0 -left-14 h-[129px] w-[129px] lg:min-h-[129px] lg:min-w-[129px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(199,_228,_251,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
        <div className="grid grid-cols-1 2xl:grid-cols-10 gap-4">
          <div className="flex flex-col sm:h-[600px] justify-between sm:justify-evenly 2xl:col-span-4">
            <div>
              <h1
                className={
                  "font-[800] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] sm:leading-[44px] md:leading-[50px] lg:leading-[130%] max-w-xl text-[#0B0D0F] " +
                  montserratfont
                }
              >
                Microsoft Partner in Nepal – Empowering Nepali Businesses
              </h1>
              <p
                className={
                  "text-[#404040] leading-6 sm:leading-7 text-sm sm:text-base py-[10px] sm:py-[18px] lg:max-w-lg " +
                  dmsansfont
                }
              >
                Nest Nepal is a certified Microsoft Partner based in Kathmandu,
                Nepal. We simplify the entire licensing and onboarding process
                so you can focus on growth along with genuine Microsoft
                products.
              </p>

              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                <Button
                  className="bg-[#0067B8] text-white"
                  aria-label="Check our available plans"
                  href="/microsoft-office-365"
                >
                  View all our products{" "}
                </Button>
                <Button
                  className="border-[#0067B8] border text-[#0067B8]"
                  aria-label="Get a quotation"
                  onClick={() => setIsModalOpen(true)}
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
            <div className="relative mt-4">
              <p
                className={
                  "text-[#0067B8] font-[600] leading-6 sm:leading-7 lg:leading-[100%] text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  poppinsfont
                }
              >
                All of our Microsoft Products
              </p>
              <Image
                src={"/images/optimized/microsoft-partner/teams.png"}
                alt="Hero Partner"
                width={271}
                height={70}
                className="py-4"
              />
              <div className="absolute -bottom-14 -left-8 h-[129px] w-[129px] lg:min-h-[129px] lg:min-w-[129px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(199,_228,_251,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
            </div>
          </div>
          <div className="hidden 2xl:grid 2xl:grid-cols-12 2xl:col-span-6">
            <div className="col-span-9 hidden 2xl:flex">
              <div className="absolute bottom-0 left-[37%]">
                <Image
                  src={"/images/optimized/microsoft-partner/center.png"}
                  alt="Hero Image"
                  width={740}
                  height={1000}
                />
              </div>
            </div>
            <div className="2xl:col-span-3 hidden 2xl:flex flex-col justify-start items-end w-full">
              <div>
                <Image
                  src={"/images/optimized/microsoft-partner/logo.png"}
                  alt="Logo"
                  width={64}
                  height={64}
                />
                <p
                  className={
                    "text-[#0067B8] font-[700] leading-6 sm:leading-7 lg:leading-[50%] text-sm sm:text-base lg:text-2xl pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                    poppinsfont
                  }
                >
                  TRUSTED BY
                </p>
                <div className={"flex flex-col pt-8 rounded-lg" + poppinsfont}>
                  <div className="">
                    <p className="text-2xl md:text-4xl lg:text-[40px] font-extrabold text-[#0067B8]">
                      15k+
                    </p>
                    <span className="text-xs md:text-sm lg:text-base text-[#0067B8]">
                      Customers Satisfied
                    </span>
                  </div>
                  <div className="pt-3">
                    <p className="text-2xl md:text-4xl lg:text-[40px] font-extrabold text-[#0067B8]">
                      10k+
                    </p>
                    <span className="text-xs md:text-sm lg:text-base text-[#0067B8]">
                      Websites Hosted
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={
          "w-full bg-[#0067B8] text-white font-bold text-2xl sm:leading-[100%] flex items-center py-1 md:py-1.5 overflow-hidden whitespace-nowrap absolute left-0 right-0 -bottom-9 z-10 " +
          poppinsfont
        }
      >
        <div className="animate-marquee flex items-center w-full ">
          <span className="mx-6">Certified Microsoft Partner</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Microsoft 365 with Teams & Outlook</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">AI-Powered Copilot for Enterprises</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Microsoft Defender Security</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Office LTSC (Windows & macOS)</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Power BI Data Analytics</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Volume Licensing Solutions</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Local Technical Support</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Secure Deployment Assistance</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Real-Time Collaboration Tools</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Certified Microsoft Partner</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Microsoft 365 with Teams & Outlook</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">AI-Powered Copilot for Enterprises</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Microsoft Defender Security</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Office LTSC (Windows & macOS)</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Power BI Data Analytics</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Volume Licensing Solutions</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Local Technical Support</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Secure Deployment Assistance</span>
          <span className="mx-2 text-base md:text-lg">◆</span>
          <span className="mx-6">Real-Time Collaboration Tools</span>
        </div>
      </div>
    </div>
  );
}

export default Hero;
