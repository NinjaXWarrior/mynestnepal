"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Link from "next/link";
import Button from "@/components/reusables/Button";

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("g-suite");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div>
        <div className="grid xl:grid-cols-11 grid-cols-1 gap-6 container my-3 w-full">
          <div className="bg-gradient-to-b from-[#2626C0] to-[#6060E1] text-white p-6 flex flex-col justify-center w-full xl:col-span-4 rounded-lg">
            <p className={"pb-4 text-xs leading-4 font-medium " + poppinsfont}>
              <span className="bg-[#FFFFFF1A] px-3 py-2 rounded-md">
                Business Hosting
              </span>
            </p>
            <h1
              className={
                "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] " +
                montserratfont
              }
            >
              Grow your Business with Nest Nepal.
            </h1>
            <p
              className={
                "text-white leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-2xl " +
                dmsansfont
              }
            >
              Enhance Workflow Efficiency: Google Workspace Hosting Solutions
              for Seamless Collaboration and Productivity Boost in Every
              Business.
            </p>
            <ul
              className={
                "flex flex-col md:flex-row gap-x-8 gap-y-4 sm:gap-y-6 text-[15px] leading-5 tracking-wider text-white pt-6 pb-5 lg:max-w-2xl " +
                dmsansfont
              }
            >
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/business/bhic1.svg"
                    alt="White Labeled Solutions"
                  />
                  White Labeled Solutions
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/business/bhic2.svg"
                    alt="100%Support Guarantee"
                  />
                  100%Support Guarantee
                </li>
              </div>
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/business/bhic3.svg"
                    alt="Scalable Hosting Plans"
                  />
                  Scalable Hosting Plans
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/business/bhic4.svg"
                    alt="Advanced Security"
                  />
                  Advanced Security
                </li>
              </div>
            </ul>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              {/* <Link
                href="#plans"
                aria-label="Jump to plans section"
                className={
                  "bg-white text-[#1F43ED] lg:text-nowrap font-medium text-center text-[14.5px] py-3 px-6 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </Link> */}
              <Button
                href="#plans"
                aria-label="Jump to plans section"
                className="text-[#1F43ED] bg-white"
              >
                Check Plans
              </Button>
              {/* <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                aria-label="Request a quotation"
                aria-haspopup="dialog"
                className={
                  "text-white tracking-wider text-[14.5px] md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-white " +
                  dmsansfont
                }
              >
                Get a quotation
                <span aria-hidden="true" className="">
                  <MoveUpRight size={14} />
                </span>
              </button> */}
              <Button
                className="text-white"
                variant="whiteoutline"
                onClick={() => setIsModalOpen(true)}
                aria-label="Request a quotation"
              >
                Get a quotation
              </Button>
            </div>
          </div>
          <div className="xl:bg-[url('/images/optimized/business/bground.png')] bg-cover bg-center h-full py-4 xl:col-span-7 overflow-hidden rounded-lg">
            <div className=" xl:flex hidden justify-center items-center h-full ">
              <Image
                width={670}
                height={443}
                src={"/images/optimized/business/groupgirl.png"}
                alt="hero girl"
                className=""
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
