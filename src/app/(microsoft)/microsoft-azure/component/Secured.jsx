"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import { useState } from "react";
// Path to your local or fetched JSON configuration file
import data from "@/data/microsoft-azure.json";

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
            <Button
              href={ecosystem_section.primary_btn.link}
              role="link"
              aria-label={ecosystem_section.primary_btn.aria_label}
              className="bg-[#4580FF] text-white"
            >
              {ecosystem_section.primary_btn.text}
            </Button>
            <div className="flex">
              <Button
                onClick={() => setIsModalOpen(true)}
                aria-label={ecosystem_section.secondary_btn.aria_label}
                variant="outline"
                className="text-[#4580FF] !border-[#4580FF]"
              >
                {ecosystem_section.secondary_btn.text}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}