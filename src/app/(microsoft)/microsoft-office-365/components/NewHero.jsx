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
          <div className="flex flex-col justify-center h-full w-full">
            <p className={"pb-5 font-medium leading-4 text-xs " + poppinsfont}>
              <span className="ms-office-365-text-container px-3 py-2 rounded-md">
                <span>Microsoft Office 365</span>
              </span>
            </p>
            <h1
              className={
                "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-xl " +
                montserratfont
              }
            >
              Collaborate, Create & Connect With{" "}
              <span className="ms-office-365-text-gradient">
                {" "}
                Microsoft 365
              </span>
            </h1>
            <p
              className={
                "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                dmsansfont
              }
            >
              Seamless Integration, Robust Security, 24/7 Support: Elevate
              Productivity with Tailored Microsoft 365 Hosting Solutions Today.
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
                    src="/images/optimized/microsoft-office/o365ic1.svg"
                    alt="Cloud-Based Flexibility"
                  />
                  Cloud-Based Flexibility
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/microsoft-office/o365ic2.svg"
                    alt="Cross-Platform Support"
                  />
                  Cross-Platform Support
                </li>
              </div>
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/microsoft-office/o365ic3.svg"
                    alt="Collaboration Features"
                  />
                  Collaboration Features
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/microsoft-office/o365ic4.svg"
                    alt="Enhanced AI-Powered Tools"
                  />
                  Enhanced AI-Powered Tools
                </li>
              </div>
            </ul>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              {/* <Link
                aria-label="Check our available plans"
                href="#plans"
                className={
                  "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap text-center font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </Link> */}
              <Button
                className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
                aria-label="Check our available plans"
                href="#plans"
              >
                Check Plans
              </Button>
              {/* <button
                aria-label="Get a quotation"
                aria-haspopup="dialog"
                aria-expanded={isModalOpen ? "true" : "false"}
                onClick={() => setIsModalOpen(true)}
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
                className=""
                aria-label="Get a quotation"
                onClick={() => setIsModalOpen(true)}
                variant="outline"
              >
                Get a quotation
              </Button>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="hidden xl:flex">
              <Image
                src="/images/optimized/microsoft-office/ms365office.png"
                height={350}
                width={753}
                alt="Microsoft Office 365"
              />
            </div>

            <div className="grid rounded-md md:grid-cols-2 gap-4 h-full">
              <div className="bg-[#F1F5FF] w-full p-6 md:pr-0 rounded-md grid md:grid-cols-2 gap-2 row-span-1 h-full">
                <div className="lg:max-w-45 py-3 flex flex-col items-start justify-center">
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
                      aria-label="Schedule a call"
                      aria-haspopup="dialog"
                      aria-expanded={isModalOpen ? "true" : "false"}
                      onClick={() => setIsModalOpen(true)}
                      className={
                        "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] hover:scale-[1.03] transition-all ease-in-out duration-300 font-[500] tracking-wide text-white py-3 px-6 rounded-md mt-2 text-[13px] " +
                        dmsansfont
                      }
                    >
                      Schedule Call
                    </button>{" "} */}
                    <Button
                      aria-expanded={isModalOpen ? "true" : "false"}
                      onClick={() => setIsModalOpen(true)}
                      aria-label="Schedule a call"
                      className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
                      variant=""
                      size="sm"
                    >
                      Schedule Call
                    </Button>
                  </div>
                </div>
                <div className="justify-end items-center hidden xl:flex">
                  <Image
                    width={130}
                    height={123}
                    src="/images/optimized/microsoft-office/consu.svg"
                    alt="obj"
                    className=""
                  />
                </div>

              </div>
              <div className="bg-[url(/images/optimized/microsoft-office/background.svg)] bg-cover text-center text-white flex flex-col items-center justify-center py-8 gap-2 rounded-md text-[16px] row-span-1 h-full w-full">
                <p
                  className={
                    "font-[500] text-[15px] leading-5 text-[#242424] mb-1 " +
                    dmsansfont
                  }
                >
                  1-year purchase required.
                </p>
                <h2
                  className={
                    "font-[700] text-black max-w-[220px] tracking-wide text-2xl leading-8 mb-2 " +
                    poppinsfont
                  }
                >
                  Starting at only Rs. 420 /mo
                </h2>
                
                {/* <Link
                  href="#plans"
                  className={
                    "text-black bg-white px-6 py-3 text-[13px] leading-4 rounded-md font-semibold hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                    dmsansfont
                  }
                  aria-label="Learn more about website hosting plans"
                >
                  Host Website
                </Link> */}
                <Button
                  href="#plans"
                  aria-label="Learn more about website hosting plans"
                  className=""
                  variant="whitebg"
                  size="md"
                >
                  Host Website
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
