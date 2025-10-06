"use client"
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import React from "react";

export default function Protection() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("microsoft-defender");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container flex flex-col items-center justify-center py-12 px-4">
        <div className="pb-4">
          <Image
            src={"/images/optimized/defender/shield.png"}
            alt="Shield"
            width={100}
            height={100}
          />
        </div>

        <h2
          className={
            "font-[700] text-[22px] md:text-[40px] leading-[130%] text-[#303030] text-center " +
            montserratfont
          }
        >
          Smarter Protection Starts with Microsoft Defender{" "}
        </h2>
        <p
          className={
            "font-[500] text-[14px] md:text-lg leading-[140%] text-[#202020] max-w-[837px] mx-auto py-4 text-center " +
            dmsansfont
          }
        >
          Contact Nest Nepal For expert setup, license management, and strategic
          security guidance, backed by Microsoft’s global infrastructure.
        </p>
        <div className="flex mt-3 gap-3 sm:gap-6">
       
          <Button href="#plans" className="bg-[#0976C8] text-white">
            Start Now
          </Button>
          <div className="flex">
      
            <Button
              onClick={() => setIsModalOpen(true)}
              className="text-[#0976C8] border border-[#0976C8]"
              variant="empty"
            >
              Request Pricing
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
