"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./NewHero.css";
import { useState } from "react";
import Modal from "@/components/reusables/Modal";
import Button from "@/components/reusables/Button";

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("microsoft");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-3">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="flex flex-col justify-center w-full h-full">
            <p className={"pb-5 font-medium leading-4 text-xs " + poppinsfont}>
              <span className="text-container px-3 py-2 rounded-md">
                <span className="text-gradient">Office LTSC in Nepal</span>
              </span>
            </p>
            <h1
              className={
                "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-lg " +
                montserratfont
              }
            >
              Boost Productivity with Office LTSC 2024: No Subscription with
              Lifetime Access
            </h1>
            <p
              className={
                "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-lg " +
                dmsansfont
              }
            >
              Upgrade to Microsoft Office LTSC. For a one-time purchase, you can
              enjoy stability, security, and lifetime offline access with Nest
              Nepal.
            </p>
            <ul
              className={
                "flex flex-col md:flex-row gap-x-8 gap-y-4 sm:gap-y-6 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
                dmsansfont
              }
            >
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/microsoft-ltsc/ltscic1.svg"
                    alt="Perpetual License"
                  />
                  Perpetual License
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/microsoft-ltsc/ltscic2.svg"
                    alt="Offline Accessibility"
                  />
                  Offline Accessibility
                </li>
              </div>
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/microsoft-ltsc/ltscic3.svg"
                    alt="No Cloud Dependency"
                  />
                  No Cloud Dependency
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/microsoft-ltsc/ltscic4.svg"
                    alt="Long-Term Support"
                  />
                  Long-Term Support
                </li>
              </div>
            </ul>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              {/* <Link
                href="#plans"
                aria-label="View available pricing plans"
                className={
                  "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap text-center font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </Link> */}
              <Button
                href="#plans"
                aria-label="View available pricing plans"
                className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
              >
                Check Plans
              </Button>
              {/* <button
                onClick={() => setIsModalOpen(true)}
                className={
                  "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                  dmsansfont
                }
                aria-label="Open quotation request form"
                aria-haspopup="dialog"
                aria-expanded={isModalOpen ? "true" : "false"}
              >
                Get a quotation
                <span aria-hidden="true" className="">
                  <MoveUpRight size={14} />
                </span>
              </button> */}
              <Button
                onClick={() => setIsModalOpen(true)}
                aria-label="Open quotation request form"
                className=""
                variant="outline"
              >
                Get a quotation
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-[#A0B2E4] to-[#EDF2FF] relative rounded-lg xl:flex hidden  ">
              <div className="flex items-end h-full absolute bottom-0 -left-12">
                <Image
                  src="/images/optimized/microsoft-ltsc/msoffice.svg"
                  width={100}
                  height={400}
                  alt="msoffice"
                />
              </div>
              <div className="flex absolute justify-center w-full top-6">
                <Image
                  src="/images/optimized/microsoft-ltsc/text.svg"
                  width={300}
                  height={108}
                  alt="text"
                />
              </div>
              <div className="flex absolute justify-end items-end w-full h-full right-[50%] translate-x-[50%]">
                <Image
                  src="/images/optimized/microsoft-ltsc/girl.png"
                  width={285}
                  height={308}
                  alt="girl"
                />
              </div>
            </div>
            <div className=" hidden xl:flex  flex-col  gap-4  ">
              <div className="bg-[#EDF2FF] rounded-lg pt-4">
                <div className="bg-[#EDF2FF] h-full w-full grid grid-rows-2 rounded-xl">
                  <div className="pt-6 pl-6">
                    <Image
                      src="/images/optimized/microsoft-ltsc/officertt.svg"
                      height={24}
                      width={130}
                      alt="hello"
                    />
                    <div className={"pt-6 " + montserratfont}>
                      <p className=" font-[700] text-xl leading-6">Office</p>
                      <p className=" font-[600] text-xl leading-6 text-[#1164AA]">
                        Home
                      </p>
                      <p className=" font-[600] text-sm leading-5 ">2024</p>
                    </div>
                  </div>
                  <div className="flex justify-end items-end">
                    <Image
                      src="/images/optimized/microsoft-ltsc/office.png"
                      height={122}
                      width={216}
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-[#F1F5FF] w-full p-6 rounded-md grid md:grid-cols-2 items-center justify-center gap-2 row-span-1 pb-8 h-full">
                  <div className="lg:max-w-45 flex flex-col items-start justify-center">
                    <h2
                      className={
                        "font-semibold text-lg leading-6 " + montserratfont
                      }
                    >
                      Book an{" "}
                      <span className="font-bold text-2xl">Appointment</span>
                    </h2>
                    <p
                      className={
                        "text-[15px] text-[#393939] pt-3 pb-2 leading-5 font-medium " +
                        dmsansfont
                      }
                    >
                      Speak with our experts about your goals
                    </p>
                    <div>
                      {" "}
                      {/* <button
                        onClick={() => setIsModalOpen(true)}
                        className={
                          "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] hover:scale-[1.03] transition-all ease-in-out duration-300 font-[500] tracking-wide text-white py-3 px-6 rounded-md mt-2 text-[13px] " +
                          dmsansfont
                        }
                        aria-label="Schedule a call"
                        aria-haspopup="dialog"
                        aria-expanded={isModalOpen ? "true" : "false"}
                      >
                        Schedule Call
                      </button>{" "} */}
                      <Button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
                        variant=""
                        size="sm"
                        aria-label="Schedule a call"
                      >
                        Schedule Call
                      </Button>
                    </div>
                  </div>
                  <div className="justify-end items-end hidden xl:flex">
                    <Image
                      width={190}
                      height={123}
                      src="/images/optimized/cloud-hosting/consu.svg"
                      alt="obj"
                      className=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
