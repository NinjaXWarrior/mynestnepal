"use client";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("cloud-hosting");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section className="bg-[url('/images/nodejs/main.png')] bg-cover md:bg-contain bg-center bg-no-repeat px-4 lg:px-16 py-8 md:my-8 bg-[4F3F3F3]">
        <div className="flex flex-col items-center justify-start min-h-[50vh] md:min-h-[60vh]">
          <h1
            class={
              "w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[32px] relative leading-[48px] non-italic text-[#363636] text-center max-w-[1000px] " +
              sourceserifprofont
            }
          >
            Dock Your <span className="text-primaryBlue">Node.js </span>
            Apps Safely in Our Secure Hosting Environment
          </h1>
          <div className="flex flex-col items-center justify-center pb-4 md:pb-0">
            <div
              className={
                `text-[#707070] font-[400] text-[16px] text-center max-w-[600px] mt-6 md:mt-10 ` +
                poppinsfont
              }
            >
              Get blazing-fast Node.js hosting for scalable web apps. Expert
              support, optimized environments, and seamless deployment.
            </div>
            <div className="flex gap-5 mt-8 items-center justify-center">
              <div>
                <Link
                  href="#plans"
                  aria-label="Navigate to service plans section to get started"
                  className={
                    "bg-primaryBlue hover:bg-secondaryBlue text-white border border-primaryBlue md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] transition-all ease-in-out duration-300 " +
                    poppinsfont
                  }
                >
                  Get Started
                </Link>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                  aria-label="Open quotation request modal"
                  aria-haspopup="dialog"
                  className={
                    "md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] flex items-center justify-center text-[#3B3B3B] hover:text-black transition-all duration-300 ease-in-out " +
                    poppinsfont
                  }
                >
                  Get a quotation
                  <MoveUpRight aria-hidden="true" className="ms-3" size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
