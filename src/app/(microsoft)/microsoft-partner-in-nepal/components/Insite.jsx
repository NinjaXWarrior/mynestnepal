"use client";
import Image from "next/image";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Button from "@/components/reusables/Button";

export default function Insite() {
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
      <div className="container py-8 md:py-12">
        <div
          className={
            "font-[600] text-base leading-7 text-center " + poppinsfont
          }
        >
          <span className="bg-gradient-to-r from-[#1395D2] via-[#156CDC] to-[#BB4FC8] text-transparent bg-clip-text">
            Microsoft Office 365
          </span>
        </div>

        <h2
          className={
            "font-[700] text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] max-w-4xl mx-auto text-center pb-4 pt-2 " +
            montserratfont
          }
        >
          Ultimate Data Insight With Microsoft 365
        </h2>
        <p
          className={
            "font-[500] text-[14px] md:text-lg leading-6 sm:leading-[140%] text-[#202020] max-w-[837px] mx-auto text-center " +
            dmsansfont
          }
        >
          Whether your business is new or expanding, Nest Nepal provides
          Microsoft 365 plans that are customized to meet your requirements.
        </p>

        <div className="flex flex-col sm:flex-row sm:justify-center sm:items-center my-6 gap-3 sm:gap-6">
          <Button
            href="/microsoft-office-365/#plans"
            className="bg-[#0976C8] text-white"
          >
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
