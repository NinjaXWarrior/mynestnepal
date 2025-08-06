"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
function NextHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("nepal-vps");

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
              <div
                className={
                  "mb-5 font-[600] leading-4 text-xs bg-[#BED5FF] text-[#345EF0] px-3 py-2 rounded-md w-fit " +
                  poppinsfont
                }
              >
                Nepal Based VPS
              </div>

              <h1
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] lg:max-w-xl " +
                  montserratfont
                }
              >
                Reliable VPS Solutions - Optimized for Nepal’s Digital Ecosystem
              </h1>

              <p
                className={
                  "text-[#393939] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Elevate your website’s performance with Nest Nepal’s fast,
                secure, and scalable local VPS hosting solutions. Engineered to
                elevate businesses and websites of Nepal.
              </p>

              <div className="flex flex-col sm:flex-row mt-6 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  aria-label="View available service plans"
                  className={
                    "bg-gradient-to-r from-[#325BF0] to-[#4C87F1] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  aria-label="View available service plans"
                  className="bg-gradient-to-r from-[#325BF0] to-[#4C87F1] text-white"
                >
                  Check Plans
                </Button>
                {/* <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open modal to request a service quotation"
                  aria-haspopup="dialog"
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                >
                  Get a quotation
                  <span aria-hidden="true" className="">
                    <MoveUpRight size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className=""
                  aria-label="Open modal to request a service quotation"
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
            <div className={"mt-6 sm:mt-10 " + dmsansfont}>
              <div className="flex-wrap md:flex gap-16 text-[#444444]">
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
            <div className="xl:flex hidden items-center h-full w-full">
              <Image
                width={2000}
                height={2000}
                src="/images/optimized/nepal-vps/nexthero.png"
                alt="hero girl"
                className="object-contain"
              />
            </div>
            <div
              className="absolute right-6 top-[310px] shadow-[0px_15px_21px_0px_rgba(255,255,255,0.25)] 
  hidden xl:flex items-center gap-8  z-[1] "
            >
              <div className="bg-[#FFFFFF]/60 shadow-md rounded-2xl p-4 flex flex-col items-center text-center max-w-xs border-[1px] border-white backdrop-blur-[16px]">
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
                  aria-label="Open modal to schedule an appointment"
                  aria-haspopup="dialog"
                  className={
                    "bg-gradient-to-r from-[#3161F0] to-[#4883F1] font-[600] text-[13.5px] text-[#FBFCFD] px-4 py-2 mt-2 rounded-md flex items-center gap-2 hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                    dmsansfont
                  }
                >
                  <span
                    className="h-7 w-7 bg-white rounded-full flex items-center justify-center"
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

export default NextHero;
