"use client"
import Image from "next/image";
import "@/components/css/main.css";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Button from "@/components/reusables/Button";

export default function Defender() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("powerbi");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-12">
        <div
          className={
            "font-semibold text-base leading-7 text-center " + poppinsfont
          }
        >
          <span className="text-gradient-defender">Microsoft Office 365</span>
        </div>

        <h2
          className={
            "font-bold text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] max-w-4xl mx-auto text-center pb-4 pt-2 "
          }
        >
          Ultimate Data Insight With Microsoft 365 and Power BI
        </h2>
        <p
          className={
            "font-medium text-[14px] md:text-lg leading-6 sm:leading-[140%] text-[#202020] max-w-[837px] mx-auto text-center "
          }
        >
          Give life to your data-driven insights with the Ultimate tool you need
          to create and connect. Supercharge your Microsoft 365 with Power BI
          today.
        </p>

        <div className="flex flex-col sm:flex-row sm:justify-center sm:items-center my-6 gap-3 sm:gap-6">

          <Button href="#plans" className="bg-[#0976C8] text-white">
            Start Now
          </Button>
          <div className="flex">

            <Button
              onClick={() => setIsModalOpen(true)}
              variant="empty"
              className="text-[#0976C8] border border-[#0976C8] w-full sm:w-fit"
            >
              Request Pricing
            </Button>
          </div>
        </div>

        <div className="flex justify-center">
          <Image
            src="/images/optimized/power-bi/defender.png"
            alt="Defender"
            width={1048}
            height={300}
          />
        </div>
      </div>
    </>
  );
}
