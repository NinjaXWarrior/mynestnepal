"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { cn } from "@/lib/utils";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("zoho-crm");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-3">
        <div className="grid xl:grid-cols-2 relative">
          <div className="flex flex-col justify-center">
            <div>
              <p
                className={"pb-5 font-medium leading-4 text-xs " + poppinsfont}
              >
                <span className="bg-[#C1DAFE] px-3 py-2 rounded-md">
                  <span className="zoho-crm-text-gradient">
                    Zoho CRM in Nepal
                  </span>
                </span>
              </p>
              <h1
                className={
                  "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] lg:max-w-xl " +
                  montserratfont
                }
              >
                Transform Your Business With{" "}
                <span className="zoho-crm-text-gradient"> Zoho CRM </span>
                Solutions
              </h1>

              <p
                className={
                  "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Take control with Zoho CRM and Nest Nepal: track performance,
                automate tasks, engage customers, and make data-driven decisions
                effortlessly.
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
                      src="/images/optimized/zohocrm/zcrmic1.svg"
                      alt="Easy Setup & Customization"
                    />
                    Easy Setup & Customization
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zohocrm/zcrmic2.svg"
                      alt="Multi Channel Communication"
                    />
                    Multi Channel Communication
                  </li>
                </div>
                <div className="flex flex-col gap-4 sm:gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zohocrm/zcrmic3.svg"
                      alt="Seamless Integration"
                    />
                    Seamless Integration
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zohocrm/zcrmic4.svg"
                      alt="Private and Secured"
                    />
                    Private and Secured
                  </li>
                </div>
              </ul>

              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  className={
                    "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap text-center font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                  aria-label="Navigate to plans section"
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
                  aria-label="Navigate to plans section"
                >
                  Check Plans
                </Button>
                {/* <button
                  onClick={() => setIsModalOpen(true)}
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                  aria-label="Open quotation modal"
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
                  className=""
                  aria-label="Open quotation modal"
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="xl:flex hidden items-end h-full w-full">
              <Image
                width={2000}
                height={2000}
                src="/images/optimized/zohocrm/hero.png"
                alt="hero girl"
                className="object-contain"
              />
            </div>
            <div className="absolute -left-8 bottom-10 bg-white/70 backdrop-blur-lg rounded-lg p-5 hidden xl:flex items-center gap-8 min-w-[340px] shadow-lg z-[1]">
              <div className="flex-shrink-0">
                <Image
                  width={60}
                  height={60}
                  src="/images/optimized/zohocrm/phone.svg"
                  alt="phone"
                />
              </div>
              <div className="flex flex-col">
                <h2 className="font-dmsans font-[700] text-sm leading-4 text-[#393939]">
                  Book appointment
                </h2>
                <p className="font-dmsans font-[500] text-xs leading-5 text-[#6D6969] py-1 mt-1 max-w-[200px]">
                  Speak with our experts about your goals
                </p>
                <div className="mt-1.5">
                  {/* <button
                    onClick={() => setIsModalOpen(true)}
                    className={cn(
                      "bg-[#0067FF] font-[500] text-[13px] leading-3 text-[#FBFCFD] px-4 py-2.5 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300",
                      dmsansfont
                    )}
                    aria-label="Schedule a call"
                    aria-haspopup="dialog"
                    aria-expanded={isModalOpen ? "true" : "false"}
                  >
                    Schedule Now
                  </button> */}
                  <Button
                    onClick={() => setIsModalOpen(true)}
                    aria-label="Schedule a call"
                    className="bg-[#0067FF] text-[#FBFCFD] "
                    size="md"
                  >
                    {" "}
                    Schedule Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
