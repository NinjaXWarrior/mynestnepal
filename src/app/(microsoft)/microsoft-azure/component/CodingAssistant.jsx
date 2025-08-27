"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const CodingAssistant = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("copilot");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="bg-green-900 lg:bg-[url('/images/optimized/microsoft-azure/greenbg.png')] bg-cover bg-center w-full object-cover flex justify-center items-center relative z-[1]">
        <div className="container flex flex-col justify-center items-center py-12 lg:py-28 px-4">
          <div className="flex flex-col justify-center items-center z-[3]">
            {/* <div>
              <Image
                src="/images/optimized/copilot/copilotplan.png"
                alt="Copilot"
                width={92}
                height={92}
                className="max-w-[75px] md:max-w-[92px]"
              />
            </div> */}
            <div className="text-center mb-2">
              <h2
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] md:leading-[120%] text-white max-w-[985px] mx-auto md:pt-10 " +
                  montserratfont
                }
              >
                Simplify Your Microsoft Azure Cloud Journey With Nest Nepal
              </h2>
              <p
                className={
                  "font-[400] text-base lg:text-xl lg:!leading-[130%] text-white max-w-[925px] mx-auto py-6 " +
                  dmsansfont
                }
              >
                Leverage enterprise-grade Azure cloud solutions in Nepal. Enjoy
                local billing, expert support, AI/ML tools, and hybrid-ready
                infrastructure tailored for Nepali businesses.
              </p>
            </div>
            <div className="flex mt-3 gap-6">
              {/* <Link
                href="#plans"
                className={
                  "bg-[#464FEB] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
                aria-label="Start now — navigate to plans section"
              >
                Start now
              </Link> */}
              <Button
                href="#benefits"
                aria-label="Start now — navigate to plans section"
                className="!text-[#034C4C]"
                variant="whitebg"
              >
                View Benefits
              </Button>
              <div className="flex">
                {/* <button
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                  className={
                    "text-[14.5px] text-white tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md border border-white px-6 py-3 " +
                    dmsansfont
                  }
                  aria-label="Open quotation request form"
                  aria-haspopup="dialog"
                  aria-expanded={isModalOpen ? "true" : "false"}
                >
                  Get a quotation
                  <span aria-hidden="true">
                    <MoveUpRight color="#FFFFFF" size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                  aria-label="Open quotation request form"
                  variant="whiteoutline"
                  className="text-white"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CodingAssistant;
