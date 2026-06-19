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
        <div className="container flex flex-col items-center justify-center py-8 sm:mt-12">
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

          <div className="flex flex-wrap gap-3 md:gap-4 items-center mb-5 mt-4 md:mb-6 lg:mb-8">
            <HoverButton
              href={ecosystem_section.primary_btn.link}
              className={`inline-flex items-center justify-center font-medium text-xs sm:text-sm md:text-base px-4 py-2 md:px-5 md:py-2.5 rounded-md`}
            >
              {ecosystem_section.primary_btn.text}
            </HoverButton>

            {/* 3. Button triggers the local state directly */}
            <HoverButton
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(true)}
              className={`inline-flex items-center justify-center font-medium text-xs sm:text-sm md:text-base gap-1.5 md:gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-md}`}
            >
              <span className="flex items-center gap-2">
                {ecosystem_section.secondary_btn.text}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-move-up-right w-3.5 h-3.5 md:w-4 md:h-4"
                >
                  <path d="M13 5H19V11" />
                  <path d="M19 5L5 19" />
                </svg>
              </span>
            </HoverButton>
          </div>
        </div>
      </div>
    </>
  );
}