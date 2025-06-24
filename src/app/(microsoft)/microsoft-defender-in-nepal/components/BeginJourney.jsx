"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BeginJourney = () => {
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
        <div className="container flex flex-col justify-center items-center py-16 ">
          <div className="flex flex-col sm:justify-center sm:items-center z-[3]">
            <div className="flex justify-center w-full">
              <Image
                src="/images/optimized/defender/shield.png"
                alt="shield"
                width={92}
                height={92}
                className="max-w-[75px] md:max-w-[92px]"
              />
            </div>
            <div className="text-center mb-2">
              <h2
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] md:leading-[120%] text-white max-w-[960px] mx-auto pt-4 " +
                  montserratfont
                }
              >
                Start Your Cyber Security Journey From Nest Nepal – Globally
                Proven, Locally Delivered.
              </h2>
              <p
                className={
                  "font-[400] leading-6 text-sm sm:text-base lg:text-xl lg:!leading-[130%] text-white max-w-[920px] mx-auto py-4 sm:py-6 " +
                  dmsansfont
                }
              >
                Integrated cloud and endpoint security with Microsoft Defender
                in Nepal. Get advanced threat intelligence, real-time detection,
                and more. Safeguard your business from online threats & malice
                today!
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-6">
              {/* <Link
                href="#plans"
                className={
                  "bg-[#0976C8] text-white lg:text-nowrap font-medium text-[14.5px] text-center py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap w-full sm:w-fit " +
                  dmsansfont
                }
              >
                Start now
              </Link> */}
              <Button
                href="#plans"
                className="bg-[#0976C8] text-white w-full sm:w-fit"
              >
                Start now
              </Button>
              <div className="flex">
                {/* <button
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                  className={
                    "text-[14.5px] text-white tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md border border-white px-6 py-3 w-full sm:w-fit " +
                    dmsansfont
                  }
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight color="#FFFFFF" size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                  variant="whiteoutline"
                  className="text-white w-full sm:w-fit"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div className="z-[2]">
            <div className="absolute -bottom-96 -left-48 h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(15,58,76,1)_0%,_rgba(0,0,0,0.01)_70%,_rgba(0,0,0,0.01)_100%)] rounded-full"></div>
            <div className="absolute -bottom-96 left-[20%] h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(4,51,84,1)_0%,_rgba(0,0,0,0.01)_70%,_rgba(0,0,0,0.01)_100%)] rounded-full "></div>
            <div className="absolute -bottom-96 left-[45%] h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(2,44,78,1)_0%,_rgba(0,0,0,0.01)_70%,_rgba(0,0,0,0.01)_100%)] rounded-full "></div>
            <div className="absolute -bottom-96 -right-48 h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_rgba(9,49,77,1)_0%,_rgba(0,0,0,0.01)_70%,_rgba(0,0,0,0.01)_100%)] rounded-full "></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BeginJourney;
{
  /* <div className="absolute -bottom-96 -left-48 h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_#312B10_0%,_rgba(0,0,0,0.01)_70%,_rgba(0,0,0,0.01)_100%)] rounded-full"></div>
<div className="absolute -bottom-96 -left-48 h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_#382E0C_0%,_rgba(0,0,0,0.01)_70%,_rgba(0,0,0,0.01)_100%)] rounded-full"></div>
<div className="absolute -bottom-96 -left-48 h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_#312502_0%,_rgba(0,0,0,0.01)_70%,_rgba(0,0,0,0.01)_100%)] rounded-full"></div>
<div className="absolute -bottom-96 -left-48 h-[683px] w-[683px] lg:min-h-[500px] lg:min-w-[500px] hidden xl:block bg-[radial-gradient(circle,_#302002_0%,_rgba(0,0,0,0.01)_70%,_rgba(0,0,0,0.01)_100%)] rounded-full"></div> */
}