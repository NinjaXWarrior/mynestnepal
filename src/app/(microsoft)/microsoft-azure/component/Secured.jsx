"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import { useState } from "react";
// Path to your local or fetched JSON configuration file
import data from "@/data/microsoft-azure.json";
import HoverButton from "@/components/ui/HoverButton";

export default function Secured() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("nord-vpn");

  // Destructure the newly setup section
  const { ecosystem_section } = data;

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div>
        <div className="container flex flex-col items-center justify-center py-8 sm:my-12">
          <div className="pb-4">
            <Image
              src={ecosystem_section.logo}
              alt={ecosystem_section.logo_alt}
              width={100}
              height={100}
            />
          </div>
          <h2
            className={
              "font-bold text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] text-center max-w-[850px] mx-auto "
            }
          >
            {ecosystem_section.title}
          </h2>
          <p
            className={
              "font-medium text-[14px] md:text-lg sm:leading-[140%] text-[#202020] max-w-4xl mx-auto py-4 text-center "
            }
          >
            {ecosystem_section.description}
          </p>
          <div className="flex mt-3 gap-3 sm:gap-6">
            <HoverButton
              href={ecosystem_section.primary_btn.link}
              role="link"
              aria-label={ecosystem_section.primary_btn.aria_label}
              className="bg-[#4580FF] text-white"
            >
              {ecosystem_section.primary_btn.text}
            </HoverButton>
            <div className="flex">
              <HoverButton
                onClick={() => setIsModalOpen(true)}
                aria-label={ecosystem_section.secondary_btn.aria_label}
                variant="outline"
                className=" text-[#4580FF]! !border-[#4580FF]"
              >
                {ecosystem_section.secondary_btn.text}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M7.58398 2.9165H11.084V6.4165" stroke="#0078D4" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M11.0827 2.9165L2.91602 11.0832" stroke="#0078D4" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
              </HoverButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}