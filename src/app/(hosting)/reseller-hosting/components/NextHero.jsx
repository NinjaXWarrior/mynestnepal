"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { cn } from "@/lib/utils";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Phone } from "lucide-react";
import Button from "@/components/reusables/Button";

function NextHero() {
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
              <p className={"pb-5 font-[600] leading-4 text-xs " + poppinsfont}>
                <span className="bg-gradient-to-r from-[#D3E1FF] to-[#EEEFFFE5] text-[#577DC5] px-3 py-2 rounded-md">
                  <span className=" ">Reseller Hosting in Nepal</span>
                </span>
              </p>
              <h1
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] lg:max-w-[420px] " +
                  montserratfont
                }
              >
                Launch & Grow Your Brand Margin With Nest Nepal
              </h1>
              <p
                className={
                  "text-[#393939] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Perfect reseller solutions for web designers, developers, and
                entrepreneurs who want to expand their services and establish
                their brand, without the need for server maintenance or
                technical expertise.
              </p>
              <div className="flex flex-col sm:flex-row mt-6 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  className={
                    "bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  className="bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-white"
                >
                  Check Plans
                </Button>
                {/* <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                  aria-label="Get a quotation"
                >
                  Get a quotation
                  <span aria-hidden="true" className="">
                    <MoveUpRight size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className=""
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
            {/* <div className={" mt-6 " + dmsansfont}>
              <div className=" flex-wrap md:flex gap-16 text-[#547DE2]">
                <div className=" flex">
                  <p className="text-[35px] font-[600] tracking-wide">10k+</p>
                  <p className="text-sm font-[500] flex items-center  justify-center">
                    Websites Hosted
                    <br />
                  </p>
                </div>
                <div className=" flex">
                  <p className="text-[35px] font-[600] tracking-wide">15k+</p>
                  <p className="text-sm font-[500] flex items-center justify-center">
                    Customer satisfied
                  </p>
                </div>
              </div>
            </div> */}
            <div className={"mt-10 " + dmsansfont}>
              <div className="flex-wrap md:flex gap-16 text-[#547DE2]">
                <div className="flex gap-2">
                  <p className="text-[35px] font-[600] tracking-wide">10k+</p>
                  <p className="text-sm font-[500] flex items-center  justify-center max-w-44">
                    Websites Hosted <br></br>for scalable businesses
                  </p>
                </div>
                <div className=" flex gap-2">
                  <p className="text-[35px] font-[600] tracking-wide">15k+</p>
                  <p className="text-sm font-[500] flex items-center justify-center  max-w-40">
                    Customer Satisfied happy & fulfilled
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="xl:flex hidden items-end h-full w-full">
              <Image
                width={2000}
                height={2000}
                src="/images/optimized/reseller-hosting/nexthero.png"
                alt="hero girl"
                className="object-contain"
              />
            </div>
            <div
              className="absolute -left-0 -bottom-6 shadow-[0px_15px_21px_0px_#BDBDBD40] 
  hidden xl:flex items-center gap-8 z-[1] backdrop-blur-sm"
            >
              <div className="bg-[#FFFFFFE5] shadow-md rounded-2xl p-4 flex flex-col items-center text-center max-w-xs">
                <h2
                  className={" font-[700] text-lg text-[#3D4979] " + dmsansfont}
                >
                  Book a call
                </h2>
                <p
                  className={
                    " font-[400] text-sm text-[#000000] py-1 mt-1 max-w-[230px] " +
                    dmsansfont
                  }
                >
                  Talk to our experts and find the perfect solution you need
                </p>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Schedule an appointment"
                  className={
                    "bg-gradient-to-r from-[#3161F0] to-[#4883F1] font-[600] text-[13.5px] text-[#FBFCFD] px-4 py-2 mt-2 rounded-md flex items-center gap-2 hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                    dmsansfont
                  }
                >
                  <span
                    className="h-8 w-8 bg-white rounded-full flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {" "}
                    <Phone color="#0067FF" fill="#0067FF" size={16} />
                  </span>
                  Schedule an appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NextHero ;
