"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import "./NextHero.css";
import Button from "@/components/reusables/Button";
function NextHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("vps");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="my-3 container">
        <div className="grid xl:grid-cols-2 relative">
          <div className="flex flex-col justify-center">
            <div className="">
              <div
                className={
                  "mb-5 font-[600] leading-4 text-xs bg-[linear-gradient(90deg,_rgba(39,74,240,0.2)_0%,_rgba(161,128,243,0.2)_100%)] px-3 py-2 rounded-md w-fit " +
                  poppinsfont
                }
              >
                <span className="te-gradient">Windows VPS in Nepal</span>
              </div>
              <h1
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] lg:max-w-[500px] " +
                  montserratfont
                }
              >
                Windows VPS in Nepal - Built for Speed, Control, and Scale
              </h1>

              <p
                className={
                  "text-[#393939] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Whether you're running enterprise apps, remote desktops, or
                custom Windows environments, Nest Nepal gives you the control
                you need and the performance you deserve with our Windows VPS,
                based in Nepal.
              </p>
              <div className="flex flex-col sm:flex-row mt-6 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className={
                    "bg-gradient-to-r from-[#3F2FF0] via-[#5244F1] to-[#584AF1] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className="bg-gradient-to-r from-[#3F2FF0] via-[#5244F1] to-[#584AF1] text-white"
                >
                  Check Plans
                </Button>
                {/* <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open modal to get a quotation"
                  aria-haspopup="dialog"
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-2 sm:gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight aria-hidden="true" size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open modal to get a quotation"
                  className=""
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
          <div className="relative bg-[rgb(109,139,255,0.4)] rounded-2xl">
            <div className="xl:flex hidden absolute top-4 -left-12 ">
              <Image
                width={99}
                height={97}
                src="/images/optimized/windows-vps/window.png"
                className="object-contain"
                alt="window illustration"
              />
            </div>
            <div className="xl:flex hidden items-center justify-center h-full w-full">
              <Image
                width={620}
                height={800}
                src="/images/optimized/window-vps/herogirl.png"
                alt="hero girl"
                className="object-contain"
              />
            </div>
            <div
              className="absolute left-28 bottom-2 shadow-[0px_15px_21px_0px_rgba(255,255,255,0.25)] backdrop-blur-[16px]
  hidden xl:flex items-center gap-8  z-[1]"
            >
              <div className="bg-[#FFFFFF99] shadow-md rounded-2xl p-3 flex flex-col items-center text-center max-w-xs border-[1px] border-white ">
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
                  aria-label="Schedule an appointment by opening a dialog"
                  aria-haspopup="dialog"
                  className={
                    "bg-gradient-to-r from-[#4435F0] to-[#4850F1] font-[600] text-[13.5px] text-[#FBFCFD] px-4 py-2 mt-2 rounded-md flex items-center gap-2 hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                    dmsansfont
                  }
                >
                  <span
                    className="h-7 w-7 bg-white rounded-full flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {" "}
                    <Phone
                      color="#4435F0"
                      fill="#4435F0"
                      size={16}
                      stroke="12"
                    />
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
