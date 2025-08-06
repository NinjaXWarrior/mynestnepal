"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import { useState } from "react";
import "./NewHero.css";

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("cloud-hosting");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container grid xl:grid-cols-2 relative w-full my-3">
        <div className="grid w-full justify-center">
          <div className="flex flex-col justify-center ">
            <div className="pb-5 font-medium leading-4 text-xs">
              <span
                className={
                  "bg-[#ECFFE6CC] text-[#728F68] px-3 py-2 rounded-md " +
                  poppinsfont
                }
              >
                NodeJS Hosting in Nepal
              </span>
            </div>
            <h1
              className={
                "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-5xl sm:leading-[44px] lg:leading-[56px] " +
                montserratfont
              }
            >
              <span className="text-[#9ABD57]">Node.js Hosting </span>
              for Performance & Security
            </h1>
            <p
              className={
                "leading-6 sm:leading-7 text-[#242424] text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                dmsansfont
              }
            >
              Get blazing-fast Node.js hosting for scalable web apps. Expert
              support, optimized environments, and seamless deployment.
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
                    src="/images/optimized/nodejs/nhic1.svg"
                    alt="Ultra-Fast Loading"
                  />
                  Ultra-Fast Loading
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/nodejs/nhic2.svg"
                    alt="Scalable Infrastructure"
                  />
                  Scalable Infrastructure
                </li>
              </div>
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/nodejs/nhic3.svg"
                    alt="Dev-Friendly Tools"
                  />
                  Dev-Friendly Tools
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/nodejs/nhic4.svg"
                    alt="Cross-Platform Compatibility"
                  />
                  Cross-Platform Compatibility
                </li>
              </div>
            </ul>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6 flex-wrap">
              {/* <Link
                href="#plans"
                aria-label="View available pricing and service plans"
                className={
                  "bg-black text-white lg:text-nowrap font-medium text-[14.5px] text-center py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </Link> */}
              <Button
                className=""
                variant="blackbg"
                href="#plans"
                aria-label="View available pricing and service plans"
              >
                Check Plans
              </Button>
              {/* <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                aria-label="Open quotation request modal"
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
                aria-label="Open quotation request modal"
                className=""
                variant="outline"
              >
                Get a quotation
              </Button>
            </div>

            <div
              className={
                "flex items-center divide-x-2 divide-black pt-8 rounded-md" +
                dmsansfont
              }
            >
              <div className="text-center pe-6">
                <p className="text-2xl md:text-4xl font-bold">15k+</p>
                <span className="text-xs md:text-sm text-[#242424]">
                  Clients Served
                </span>
              </div>
              <div className="text-center px-6">
                <p className="text-2xl md:text-4xl font-bold">10k+</p>
                <span className="text-xs md:text-sm text-[#242424]">
                  Websites Hosted
                </span>
              </div>
              <div className="text-center ps-6">
                <p className="text-2xl md:text-4xl font-bold">24/7</p>
                <span className="text-xs md:text-sm text-[#242424]">
                  Expert Support
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="relative xl:flex hidden">
          <div className="xl:flex hidden justify-start h-full w-full">
            <Image
              width={750}
              height={600}
              src={"/images/optimized/nodejs/nodegirl.png"}
              alt="hero girl"
              className=""
            />
          </div>
          <div className="absolute left-[88px] bottom-10 bg-[#F8FFF8B2] rounded-lg p-4 hidden xl:flex items-center space-x-6 max-w-72 gradient-border">
            <div className="object-contain px-1">
              <Image
                width={60}
                height={60}
                src="/images/optimized/nodejs/greencall.svg"
                alt="phone"
              />
            </div>

            <div className={"flex-1 " + dmsansfont}>
              <h2 className="text-sm font-bold">Book Appointment</h2>
              <p className="text-[12px] font-medium mt-2 mb-3 text-[#393939]">
                Speak with our experts about your goals.
              </p>
              {/* <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                aria-label="Open scheduling modal to book a call"
                aria-haspopup="dialog"
                className="bg-[#749D76] text-white font-[500] px-4 py-2 rounded-md text-xs hover:scale-[1.03] transition-all ease-in-out duration-300"
              >
                Schedule Now
              </button> */}
              <Button
                onClick={() => setIsModalOpen(true)}
                aria-label="Open scheduling modal to book a call"
                className="bg-[#749D76] text-white"
                size="md"
              >
                Schedule Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
