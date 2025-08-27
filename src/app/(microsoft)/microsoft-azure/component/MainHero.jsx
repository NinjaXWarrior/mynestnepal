"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import React from "react";
import { Check } from "lucide-react";
function MainHero() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("azure");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container">
        <div className="grid xl:grid-cols-10 relative mt-3">
          <div className="grid w-full xl:col-span-4">
            <div className="flex flex-col justify-center">
              <div className="py-4">
                <span
                  className={
                    "bg-[#E5F2FF] text-[#1489DC] px-2 py-2 text-xs font-semibold rounded-md  " +
                    poppinsfont
                  }
                >
                  Microsoft Azure
                </span>
              </div>
              <h1
                className={
                  "font-bold text-3xl md:text-4xl lg:text-[50px] md:leading-[54px] lg:max-w-[560px] " +
                  montserratfont
                }
              >
                Microsoft Azure in Nepal – Scalable Cloud Solutions for Every
                Business
              </h1>

              <p
                className={
                  "leading-7 text-[#242424] text-base py-[18px] lg:max-w-[590px] " +
                  dmsansfont
                }
              >
                Unlock the full potential of your business with Azure's
                cutting-edge cloud solutions. Scale effortlessly, integrate
                seamlessly, and deliver globally—all while staying ahead in a
                rapidly evolving digital world.
              </p>
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                <Button
                  href="#benefits"
                  className="bg-[linear-gradient(90deg,_#0883D9_0%,_#2994E0_100%)] text-white"
                  aria-label="View available pricing plans"
                >
                  Check Benefits
                </Button>
                <Button
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                  variant="outline"
                  className=""
                  aria-label="Open quotation request form"
                >
                  Get a quotation
                </Button>
              </div>
              <div
                className={
                  "flex mt-6 md:mt-12 gap-6 flex-wrap text-base font-[700] " + dmsansfont
                }
              >
                <p className="flex gap-2 items-center text-[#0B5BA5] ">
                  <Check strokeWidth="2.5px" color="#0B5BA5" />
                  Data Protection
                </p>
                <p className="flex gap-2 items-center text-[#0B5BA5]">
                  <Check strokeWidth="2.5px" color="#0B5BA5" />
                  Fast Performance
                </p>
                <p className="flex gap-2 items-center text-[#0B5BA5]  ">
                  <Check strokeWidth="2.5px" color="#0B5BA5" />
                  Reliable Support
                </p>
              </div>
            </div>
          </div>
          <div className="xl:col-span-6 pt-5">
            <div className="xl:flex hidden items-center justify-center h-full w-full">
              <Image
                width={700}
                height={800}
                src="/images/optimized/microsoft-azure/hero.png"
                alt="hero girl"
                className="object-contain z-[3]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MainHero;
