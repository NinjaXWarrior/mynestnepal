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
      <div className="bg-[#1D1F1E] flex justify-center items-center relative overflow-hidden z-[1]">
        <div className="container flex flex-col justify-center items-center py-14 px-4">
          <div className="flex flex-col justify-center items-center z-[3]">
            <div>
              <Image
                src="/images/optimized/copilot/copilotplan.png"
                alt="Copilot"
                width={92}
                height={92}
                className="max-w-[75px] md:max-w-[92px]"
              />
            </div>
            <div className="text-center mb-2">
              <h2
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] md:leading-[120%] text-white max-w-[735px] mx-auto pt-10 " +
                  montserratfont
                }
              >
                Your Intelligent Coding Assistant is Ready—Are You?
              </h2>
              <p
                className={
                  "font-[400] text-base lg:text-xl lg:!leading-[130%] text-white max-w-[925px] mx-auto py-6 " +
                  dmsansfont
                }
              >
                Boost productivity, write better codes, and accelerate your
                workflow smartly. Let Copilot handle the code, so you can focus
                on innovation. Experience the future of software development.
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
                href="#plans"
                aria-label="Start now — navigate to plans section"
                className="bg-[#464FEB] text-white"
              >
                Start now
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
          <div className="z-[2]">
            <div className="absolute -bottom-96 -left-48 h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(51,_35,_51,_1)_0%,_rgba(0,_0,_0,_0.01)_70%,_rgba(0,_0,_0,_0.01)_100%)] rounded-full"></div>
            <div className="absolute -bottom-96 left-[20%] h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(51,_35,_51,_1)_0%,_rgba(0,_0,_0,_0.01)_70%,_rgba(0,_0,_0,_0.01)_100%)] rounded-full "></div>
            <div className="absolute -bottom-96 left-[45%] h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(51,_35,_51,_1)_0%,_rgba(0,_0,_0,_0.01)_70%,_rgba(0,_0,_0,_0.01)_100%)] rounded-full "></div>
            <div className="absolute -bottom-96 -right-48 h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(51,_35,_51,_1)_0%,_rgba(0,_0,_0,_0.01)_70%,_rgba(0,_0,_0,_0.01)_100%)] rounded-full "></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CodingAssistant;
