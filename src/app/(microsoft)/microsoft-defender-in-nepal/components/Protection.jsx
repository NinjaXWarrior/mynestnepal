"use client"
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import React from "react";
import DefenderIcon from "./DefenderIcon";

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
      <div className="container flex flex-col items-center justify-center rounded-2xl overflow-hidden py-16 bg-radial from-pink-500/20 via-purple-500/20 to-blue-500/20 px-4">
        <div className="p-4 bg-[#CDE1FC]/50 rounded-2xl mb-8">
          <DefenderIcon className="size-25 rotate-20"/>
        </div>

        <h2
          className={
            "font-bold text-[22px] md:text-[40px] leading-[130%] text-[#303030] text-center "
          }
        >
          Smarter Protection Starts with Microsoft Defender{" "}
        </h2>
        <p
          className={
            "font-medium text-[14px] md:text-lg leading-[140%] text-[#202020] max-w-[837px] mx-auto py-4 text-center "
          }
        >
          Contact Nest Nepal For expert setup, license management, and strategic
          security guidance, backed by Microsoft’s global infrastructure.
        </p>
        <div className="flex mt-3 gap-3 sm:gap-6">

          <Button href="#plans" className="bg-[#2A446F] text-white">
            Get Window Defender
          </Button>
       
        </div>
      </div>
    </>
  );
}
