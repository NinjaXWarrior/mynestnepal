"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./Hero.css";
import { useState } from "react";
import Modal from "@/components/reusables/Modal";
import Button from "@/components/reusables/Button";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("zoho-workplace");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-3">
        <div className="grid grid-cols-1 xl:grid-cols-12">
          <div className="xl:col-span-6">
            <div className="flex flex-col justify-center w-full h-full">
              <p
                className={"pb-5 font-medium leading-4 text-xs " + poppinsfont}
              >
                <span className="zohows-background-container px-3 py-2 rounded-md">
                  <span className="text-[#393939]">
                    Zoho Workplace in Nepal
                  </span>
                </span>
              </p>
              <h1
                className={
                  "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-2xl " +
                  montserratfont
                }
              >
                Efficiency & Collaboration With{" "}
                <span className="zohows-text-gradient">Zoho Workplace</span>
              </h1>
              <p
                className={
                  "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Streamline communication, collaborate in real-time, boost
                efficiency with Zoho, and access data securely anywhere.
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
                      src="/images/optimized/zoho/zwpic1.svg"
                      alt="Integrated Email Platform"
                    />
                    Integrated Email Platform
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zoho/zwpic2.svg"
                      alt="Video Conferencing Tool"
                    />
                    Video Conferencing Tool
                  </li>
                </div>
                <div className="flex flex-col gap-4 sm:gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zoho/zwpic3.svg"
                      alt="Collaborative Document Editing"
                    />
                    Collaborative Document Editing
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zoho/zwpic4.svg"
                      alt="Secure File Storage"
                    />
                    Secure File Storage
                  </li>
                </div>
              </ul>
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  aria-label="Scroll to plans section"
                  className={
                    "bg-[#DD3535] text-white lg:text-nowrap font-medium text-[14.5px] text-center py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  aria-label="Scroll to plans section"
                  className="bg-[#DD3535] text-white"
                >
                  Check Plans
                </Button>
                {/* <button
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open quotation request modal"
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight aria-hidden="true" size={14} />
                  </span>
                </button> */}
                <Button
                  variant="outline"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open quotation request modal"
                  className=""
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div className="hidden xl:flex col-span-6 w-full">
            <div className="relative flex items-center justify-end w-full">
              <div className="bg-white shadow-lg p-4 absolute right-6 top-[50%] -translate-y-[60%] flex flex-col items-center justify-center gap-y-2 rounded-xl">
                <div>
                  <Image
                    src="/images/optimized/zoho/consu.png"
                    height={125}
                    width={125}
                    alt="consu"
                  />
                </div>
                <h2
                  className={
                    "font-[700] text-lg leading-5 text-[#000000] text-center max-w-36 mt-1 " +
                    montserratfont
                  }
                >
                  <span className="font-[600] text-[#2B2B2B]">Book an</span>{" "}
                  Appointment
                </h2>
                <div className="flex justify-center items-center pt-1.5">
                  {/* <button
                    onClick={() => setIsModalOpen(true)}
                    aria-label="Open schedule call modal"
                    className="bg-[#DD3535] font-[600] text-xs tracking-wide leading-3 text-[#FFFFFF] px-5 py-3 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300"
                  >
                    Schedule Call
                  </button> */}
                  <Button
                    onClick={() => setIsModalOpen(true)}
                    aria-label="Open schedule call modal"
                    className="bg-[#DD3535] text-white "
                    size="md"
                  >
                    {" "}
                    Schedule Call
                  </Button>
                </div>
              </div>
              <Image
                src="/images/optimized/zoho/mainzoho.png"
                height={900}
                width={900}
                alt="zoho image"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
