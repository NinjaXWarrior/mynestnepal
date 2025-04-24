"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import './NextHero.css'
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
      <div className=" my-3 bg-[linear-gradient(110.14deg,_rgba(226,233,255,0.7)_-7.35%,_rgba(255,245,255,0.7)_29.11%,_rgba(226,233,255,0.7)_94.09%)] z-[1]">
        <div className="grid xl:grid-cols-2 relative ">
          <div className="container flex flex-col justify-center ">
            <div className="">
              <p className={"pb-5 font-[600] leading-4 text-xs " + poppinsfont}>
                <span className="bg-[linear-gradient(90deg,_rgba(39,74,240,0.2)_0%,_rgba(161,128,243,0.2)_100%)] px-3 py-2 rounded-sm">
                  <span className="te-gradient ">Windows VPS in Nepal</span>
                </span>
              </p>

              <h1
                className={
                  "font-[700] text-3xl md:text-4xl leading-[44px] md:leading-[50px] lg:max-w-[500px] " +
                  montserratfont
                }
              >
                Windows VPS Hosting in Nepal - Power. Control. Performance.
              </h1>

              <p
                className={
                  "text-[#393939] leading-7 text-base pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Whether you're running enterprise apps, remote desktops, or
                custom Windows environments, Nest Nepal gives you the control
                you need and the performance you deserve with our Windows VPS
                Hosting.
              </p>

              <div className="flex mt-6 gap-6">
                <Link
                  href="#plans"
                  className={
                    "bg-gradient-to-r from-[#3F2FF0] via-[#5244F1] to-[#584AF1] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link>
                <div className="flex">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center gap-2 sm:gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Get a quotation
                    <span className="">
                      <MoveUpRight size={14} />
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className={" mt-10 " + dmsansfont}>
              <div className=" flex-wrap md:flex gap-16 text-[#444444]">
                <div className=" flex gap-2">
                  <p className="text-[35px] font-[600] tracking-wide">10k+</p>
                  <p className="text-sm font-[500] flex items-center  justify-center max-w-32 ">
                    Websites Hosted Lorem Ipsum
                    <br />
                  </p>
                </div>
                <div className=" flex gap-2">
                  <p className="text-[35px] font-[600] tracking-wide">15k+</p>
                  <p className="text-sm font-[500] flex items-center justify-center  max-w-32">
                    Customer satisfied Lorem Ipsum
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative  bg-[rgb(109,139,255,0.4)] ">
            <div className="xl:flex hidden absolute top-4 -left-12 ">
              <Image
                width={99}
                height={97}
                src="/images/windows/window.png"
                className="object-contain"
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
                <p
                  className={" font-[700] text-lg text-[#3D4979] " + dmsansfont}
                >
                  Book a call
                </p>
                <p
                  className={
                    " font-[400] text-sm text-[#000000] py-1 mt-1 max-w-[230px] " +
                    dmsansfont
                  }
                >
                  Talk to our experts and find the perfect solution you need
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className={
                    "bg-gradient-to-r from-[#4435F0] to-[#4850F1] font-[600] text-[13.5px] text-[#FBFCFD] px-4 py-2 mt-2 rounded-lg flex items-center gap-2 hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                    dmsansfont
                  }
                >
                  <span className="h-7 w-7 bg-white rounded-full flex items-center justify-center">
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
