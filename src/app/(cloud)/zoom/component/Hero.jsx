"use client"
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Button from "@/components/reusables/Button";

export default function Hero() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("migration");
  
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="grid xl:grid-cols-10 gap-5 container my-3">
        <div className="xl:col-span-4 flex flex-col justify-center">
          <p className={"pb-5 font-medium text-xs " + poppinsfont}>
            <span className="bg-[#CBE8FF] px-3 py-2 leading-5 rounded-md">
              <span className="text-[#008DFF]">
                Seamless Meetings with Zoom
              </span>
            </span>
          </p>
          <h1
            className={
              "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] " +
              montserratfont
            }
          >
            <span className="text-[#008DFF]">Seamless</span> Online Meetings
            with <span className="text-[#008DFF]">Zoom</span> by Nest Nepal
          </h1>
          <p
            className={
              "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
              dmsansfont
            }
          >
            Elevate virtual communication with Zoom and Nest Nepal: HD video,
            secure meetings, seamless collaboration, and expert support.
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
                  src="/images/optimized/zoom/zoomic1.svg"
                  alt="Easy Setup & Integration"
                />
                Easy Setup & Integration
              </li>
              <li className="flex gap-x-1.5 items-center">
                <Image
                  width={24}
                  height={24}
                  src="/images/optimized/zoom/zoomic2.svg"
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
                  src="/images/optimized/zoom/zoomic3.svg"
                  alt="Seamless Integration"
                />
                Seamless Integration
              </li>
              <li className="flex gap-x-1.5 items-center">
                <Image
                  width={24}
                  height={24}
                  src="/images/optimized/zoom/zoomic4.svg"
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
                "bg-[#008DFF] text-white lg:text-nowrap font-medium text-[14.5px] text-center py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                dmsansfont
              }
              aria-label="View pricing plans"
            >
              Check Plans
            </Link> */}
            <Button
              href="#plans"
              className="bg-[#008DFF] text-white"
              aria-label="View pricing plans"
            >
              Check Plans
            </Button>
            {/* <button
              onClick={() => setIsModalOpen(true)}
              className={
                "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                dmsansfont
              }
              aria-label="Request a quotation"
            >
              Get a quotation
              <span className="">
                <MoveUpRight aria-hidden="true" size={14} />
              </span>
            </button> */}
            <Button
              onClick={() => setIsModalOpen(true)}
              className=""
              variant="outline"
              aria-label="Request a quotation"
            >
              Get a quotation
            </Button>
          </div>
        </div>
        <div className="xl:col-span-6 hidden xl:grid grid-cols-1 md:grid-cols-10 gap-8">
          <div className="col-span-7 relative">
            <div
              className={
                "absolute right-0 top-12 p-6 rounded-2xl bg-gradient-to-tl from-[rgba(118,152,254,0.15)] to-[rgba(147,126,255,0.15)] " +
                dmsansfont
              }
            >
              <div className="bg-white/70 p-4 shadow-lg flex flex-col items-center justify-center rounded-lg backdrop-blur-[57.6px] gap-4">
                <h2 className="text-[#393939] font-[700]  leading-5 text-base">
                  Book appointment
                </h2>
                <p className="text-[#393939] font-[500] text-xs leading-3 text-center ">
                  Speak with our experts about your goals
                </p>
                {/* <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-5 py-3 bg-[#008DFF] text-[#FBFCFD] rounded-md font-semibold tracking-wide text-xs hover:scale-[1.03] duration-300 transition-all ease-in-out"
                  aria-label="Schedule a call"
                >
                  Schedule Now
                </button> */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-[#008DFF] text-[#FBFCFD] "
                  size="md"
                  aria-label="Schedule a call"
                >
                  {" "}
                  Schedule Now
                </Button>
                <div className="absolute -left-20 top-[50%] -translate-y-[50%]">
                  <Image
                    src="/images/optimized/zoom/zoomcall.svg"
                    width={110}
                    height={85}
                    alt="zoomcall"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end items-end h-full">
              <Image
                src="/images/optimized/zoom/laptopguy.png"
                width={500}
                height={500}
                alt="guy with laptop"
              />
            </div>
          </div>
          <div className="col-span-3">
            <div className="flex items-start pb-4">
              <Image
                src="/images/optimized/zoom/laptopright.png"
                width={400}
                height={400}
                alt="laptop all"
              />
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/images/optimized/zoom/mettings.svg"
                width={200}
                height={200}
                alt="mettings"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
