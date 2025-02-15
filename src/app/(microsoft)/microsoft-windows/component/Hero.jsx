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

function Hero() {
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
      <div className="container my-12 md:my-3">
        <div className="grid grid-cols-1 xl:grid-cols-2">
          <div>
            <div className="flex flex-col justify-center w-full h-full">
              <p
                className={"pb-5 font-medium leading-4 text-xs " + poppinsfont}
              >
                <span className="bg-gradient-to-r from-[#EBC9FF] to-[#B4C3FF] px-3 py-2 rounded-md">
                  <span className="windows-text-gradient">
                    Microsoft Windows
                  </span>
                </span>
              </p>
              <h1
                className={
                  "font-bold text-3xl md:text-4xl leading-[44px] md:leading-[50px] max-w-xl " +
                  montserratfont
                }
              >
                Elevate Your Productivity with Microsoft Windows
              </h1>
              <p
                className={
                  "text-[#242424] leading-7 text-base pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Empower your business with Windows Server solutions: tailored
                servers, robust security, scalable infrastructure, and expert
                support.
              </p>
              <ul
                className={
                  "flex gap-x-8 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
                  dmsansfont
                }
              >
                <div className="flex flex-col gap-6">
                  <li className="flex gap-x-1">
                    <Image
                      width={18}
                      height={18}
                      src="/images/cloud-hosting/azure/email.svg"
                      alt="Email Archiving"
                    />
                    Email Archiving
                  </li>
                  <li className="flex gap-x-1">
                    <Image
                      width={18}
                      height={18}
                      src="/images/cloud-hosting/azure/effortless.svg"
                      alt="Effortless Migration"
                    />
                    Effortless Migration
                  </li>
                </div>
                <div className="flex flex-col gap-6">
                  <li className="flex gap-x-1">
                    <Image
                      width={18}
                      height={18}
                      src="/images/cloud-hosting/azure/fort.svg"
                      alt="Fortified"
                    />
                    Fortified
                  </li>
                  <li className="flex gap-x-1">
                    <Image
                      width={18}
                      height={18}
                      src="/images/cloud-hosting/azure/brand.svg"
                      alt="Branded Email"
                    />
                    Branded Email
                  </li>
                </div>
              </ul>
              <div className="flex mt-3 gap-6">
                <Link
                  href="#plans"
                  className={
                    "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link>
                <div className="flex">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
          </div>
          <div className="hidden xl:grid grid-cols-2 gap-4">
            <div className="bg-[linear-gradient(to_bottom,#BAC9F2_0%,#BAC9F2_13%,#F9E5FF_79%)] rounded-lg flex flex-col relative ">
              <div className="px-3 py-3 rounded-lg bg-white absolute shadow-xl top-40 -left-12">
                {" "}
                <Image
                  src="/images/mswindow/ring.svg"
                  height={65}
                  width={55}
                  alt="ring"
                />
              </div>
              <div className="flex items-start justify-center absolute top-6 w-full h-full ">
                <Image
                  src="/images/mswindow/text.svg"
                  width={290}
                  height={108}
                  alt="text"
                  className="text"
                />
              </div>
              <div className="flex justify-center absolute right-[50%] translate-x-[50%] items-end w-full h-full">
                <Image
                  src="/images/mswindow/laptopgirl.svg"
                  width={330}
                  height={200}
                  alt="girl"
                />
              </div>
            </div>
            <div className="hidden xl:flex flex-col gap-4">
              <div className="bg-[#E3E8FF] rounded-lg pt-6">
                <div className=" h-full w-full rounded-xl">
                  <div className=" flex justify-center">
                    <Image
                      src="/images/mswindow/window.svg"
                      height={130}
                      width={130}
                      alt="hello"
                    />
                  </div>
                  <div className=" flex justify-center items-end">
                    <Image
                      src="/images/mswindow/page.svg"
                      height={130}
                      width={216}
                      alt="hello"
                    />
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-[#E3E8FF] w-full pl-6 rounded-md grid md:grid-cols-2 items-center justify-center gap-2 row-span-1 h-full">
                  <div className="lg:max-w-45 py-4 flex flex-col items-start justify-center">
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
                    <div className="mt-2">
                      <button
                        onClick={() => setIsModalOpen(true)}
                        className={
                          "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                          dmsansfont
                        }
                      >
                        Check Plans
                      </button>{" "}
                    </div>
                  </div>
                  <div className="justify-end items-end hidden xl:flex ">
                    <Image
                      width={290}
                      height={203}
                      src="/images/mswindow/consu.svg"
                      alt="obj"
                      className="bg-blend-normal"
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

export default Hero;
