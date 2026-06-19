"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import React from "react";
import Image from "next/image"; // Imported Next.js Image component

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
        
        {/* Replaced <DefenderIcon /> with Next.js Image linking your SVG */}
        <div className="p-4 bg-[#CDE1FC]/50 rounded-2xl mb-8 flex items-center justify-center">
          <Image 
            src="/revamp/microsoft-defender/defender-icon.svg" // Replace with your exact public SVG route
            alt="Microsoft Defender Icon"
            width={100}                   // Matches size-25 layout (100px)
            height={100}
            className="object-contain"
          />
        </div>

        <h2
          className={
            "font-bold text-[22px] md:text-[40px] leading-[130%] text-[#303030] text-center "
          }
        >
          Begin Your Cybersecurity Journey With Nest Nepal
        </h2>
        <p
          className={
            "font-medium text-[14px] md:text-lg leading-[140%] text-[#202020] max-w-[837px] mx-auto py-4 text-center "
          }
        >
          Stay protected with next-gen antivirus, real-time threat detection, and automated response.
        </p>
        
        <div className="flex mt-3 gap-3 sm:gap-6">
          <Button href="#plans" className="bg-[#2A446F] text-white">
            Get Microsoft Defender
          </Button>
        </div>
      </div>
    </>
  );
}