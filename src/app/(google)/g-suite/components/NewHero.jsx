"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./NewHero.css";
import { useEffect } from "react";
import { useState } from "react";
import Modal from "@/components/reusables/Modal";
import Button from "@/components/reusables/Button";

function NewHero() {
  const [isPhone, setIsPhone] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("gsuite");

  useEffect(() => {
    if (window?.innerWidth <= 768) {
      setIsPhone(true);
    }
  }, []);

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="grid grid-cols-1 xl:grid-cols-10 gap-6 container my-12">
        <div className="xl:col-span-4">
          <div className="flex flex-col justify-center w-full">
            <p className={"pb-5 font-[600] leading-4 text-xs " + poppinsfont}>
              <span className="gsuite-text-container px-3 py-2 rounded-md">
                <span className=" text-[#393939]">
                  GOOGLE WORKSPACE IN NEPAL
                </span>
              </span>
            </p>
            <h1
              className={
                "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-lg " +
                montserratfont
              }
            >
              Boost your Productivity And Efficiency With{" "}
              {!isPhone ? (
                <Image
                  src="/images/optimized/g-suite/gwss.png"
                  width={300}
                  height={300}
                  alt="logo"
                  className="py-2 inline-block"
                />
              ) : (
                <span className="gsuite-text-gradient">Google Workspace</span>
              )}
            </h1>
            <p
              className={
                "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-lg " +
                dmsansfont
              }
            >
              Enhance Workflow Efficiency: Google Workspace for Seamless
              Collaboration and Productivity Boost in Every Business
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
                    src="/images/optimized/g-suite/gwic1.svg"
                    alt="Seamless Collaboration"
                  />
                  Seamless Collaboration
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/g-suite/gwic2.svg"
                    alt="Enhanced Data Protection"
                  />
                  Enhanced Data Protection
                </li>
              </div>
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/g-suite/gwic3.svg"
                    alt="User-Friendly Management"
                  />
                  User-Friendly Management
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/g-suite/gwic4.svg"
                    alt="24/7 Expert Support"
                  />
                  24/7 Expert Support
                </li>
              </div>
            </ul>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              {/* <Link
                role="link"
                aria-label="Check available plans"
                href="#plans"
                className={
                  "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </Link> */}
              <Button
                className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
                aria-label="Check available plans"
                variant="default"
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
                <span className="">
                  <MoveUpRight aria-hidden="true" size={14} />
                </span>
                
              </button> */}
              <Button
                aria-label="Get a quotation"
                className=""
                variant="outline"
                onClick={() => setIsModalOpen(true)}
              >
                Get a quotation
              </Button>
            </div>
          </div>
        </div>
        <div className="hidden xl:flex items-center col-span-6 relative">
          <div className="grid grid-cols-10 gap-4 z-[2]">
            <div className="col-span-3 bg-white rounded-xl">
              <div className="shadow-lg hidden xl:flex flex-col justify-between items-center h-full overflow-hidden rounded-lg">
                <Image
                  width={200}
                  height={200}
                  alt="google title"
                  src="/images/optimized/g-suite/googletitle.png"
                  className="bg-cover pt-4"
                />
                <Image
                  width={420}
                  height={480}
                  alt="google hero girl"
                  src="/images/optimized/g-suite/googlegirl.png"
                  className="bg-cover"
                />
              </div>
            </div>
            <div className="col-span-7 grid grid-rows-2 gap-4">
              <div className="bg-white grid grid-cols-2 shadow-lg items-center rounded-lg">
                <div className="flex flex-col items-start justify-center p-4">
                  <h2
                    className={
                      "text-[#0B0B0B] font-[600] text-xl pb-1 " + poppinsfont
                    }
                  >
                    Google Mail
                  </h2>
                  <p
                    className={
                      "font-[500] text-sm text-[#595858] mt-1 leading-5 " +
                      dmsansfont
                    }
                  >
                    Fast, secure, and intelligent email for seamless
                    communication.
                  </p>
                </div>
                <div className="flex items-center justify-evenly">
                  <Image
                    src="/images/optimized/g-suite/googlemail.svg"
                    width={250}
                    height={250}
                    alt="google email"
                  />
                </div>
              </div>
              <div className="grid grid-cols-10 gap-4">
                <div className="col-span-7 grid grid-cols-2 bg-white shadow-lg rounded-lg items-center justify-center">
                  <div className="flex flex-col items-start justify-center px-6 py-4">
                    <h2
                      className={
                        "text-[#0B0B0B] font-[500] text-xl pb-1 " + poppinsfont
                      }
                    >
                      Book an{" "}
                      <span className="font-[700] text-xl">Appointment</span>
                    </h2>
                    <p
                      className={
                        "font-[500] text-sm text-[#595858] mt-1 leading-5 " +
                        dmsansfont
                      }
                    >
                      Speak with our experts about your goals.
                    </p>
                    <div className="mt-3">
                      {/* <button
                        aria-label="Schedule a session now"
                        aria-haspopup="dialog"
                        aria-expanded={isModalOpen ? "true" : "false"}
                        onClick={() => setIsModalOpen(true)}
                        className={
                          "font-[600] text-xs leading-4 text-white bg-[#2C77F4] px-3 py-2 rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out " +
                          dmsansfont
                        }
                      >
                        Schedule Now
                      </button> */}
                      <Button
                        aria-label="Schedule a session now"
                        onClick={() => setIsModalOpen(true)}
                        className="text-white bg-[#2C77F4]"
                        variant=""
                        size="md"
                      >
                        Schedule Now
                      </Button>
                    </div>
                  </div>
                  <div className="hidden xl:flex items-center justify-center">
                    <Image
                      src="/images/optimized/g-suite/logo.png"
                      height={100}
                      width={100}
                      alt="logo"
                    />
                  </div>
                </div>
                <div className="bg-white items-center justify-end h-full rounded-lg shadow-xl col-span-3 flex w-full">
                  <Image
                    src="/images/optimized/g-suite/gemini.png"
                    height={138}
                    width={156}
                    alt="gemini"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute z-[1] left-[50%] -translate-x-[50%] top-[50%] -translate-y-[50%]">
            <Image
              src="/images/optimized/g-suite/rainbowbg.svg"
              alt="ellipse"
              width={700}
              height={700}
              className="min-h-[700px] min-w-[700px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
