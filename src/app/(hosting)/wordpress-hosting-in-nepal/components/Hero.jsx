"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import "./Hero.css";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/reusables/Button";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("wordpress-hosting");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 container my-3 w-full">
        <div className="grid w-full lg:col-span-7 xl:grid-cols-2 bg-gradient-to-tl from-[#FFFFFF] via-[#F3F8FC] to-[#F6FBFF] rounded-lg">
          <div className="pl-6 py-6 pe-6 md:pe-0 flex flex-col justify-center w-full">
            <p className={"pb-5 font-medium leading-4 text-xs " + poppinsfont}>
              <span className="bg-gradient-to-r from-[#2145ED1A] to-[#4767FE1A] px-3 py-2 rounded-md ">
                <span className="wordpress-hosting-text-gradient">
                  Wordpress Hosting in Nepal
                </span>
              </span>
            </p>
            <h1
              className={
                "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] " +
                montserratfont
              }
            >
              <span className="wordpress-hosting-text-gradient">
                WordPress Hosting
              </span>{" "}
              for Seamless Performance
            </h1>
            <p
              className={
                "leading-6 sm:leading-7 text-[#242424] text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-2xl " +
                dmsansfont
              }
            >
              Enhance your WordPress website's performance and reliability
              effortlessly with our speed, secure, and scalable hosting
              solutions, custom-designed to meet your needs for speed and
              dependability.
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
                    src="/images/optimized/webhosting/whic1.svg"
                    alt="High Performance & Speed"
                  />
                  High Performance & Speed
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/wordpress-hosting/whic2.svg"
                    alt="Optimized for WordPress"
                  />
                  Optimized for WordPress
                </li>
              </div>
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/webhosting/whic3.svg"
                    alt="99% Uptime"
                  />
                  99% Uptime
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/webhosting/whic4.svg"
                    alt="24/7 Expert Support"
                  />
                  24/7 Expert Support
                </li>
              </div>
            </ul>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              <Button
                href="#plans"
                aria-label="Check available pricing and hosting plans"
                className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
                variant="default"
              >
                Check Plans
              </Button>
              {/* <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                aria-label="Request a service quotation"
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
                aria-label="Request a service quotation"
                className=""
                variant="outline"
              >
                Get a quotation
              </Button>
            </div>
          </div>
          <div className="hidden xl:flex items-end justify-end">
            <Image
              src="/images/optimized/wordpress-hosting/wordpresshero.png"
              width={400}
              height={490}
              alt="wordpress hero"
              className="object-contain"
            />
          </div>
        </div>
        <div className="w-full lg:col-span-3 h-full">
          <div className="grid rounded-md grid-rows-2 gap-6 h-full">
            <div className="bg-[url(/images/optimized/cloud-hosting/linebg.svg)] bg-cover text-center text-white flex flex-col items-center justify-center py-8 gap-2 rounded-md text-[16px] row-span-1 h-full w-full">
              <p
                className={
                  "font-[500] text-[15px] leading-5 text-[#EEEEEE] mb-1 " +
                  dmsansfont
                }
              >
                3-year purchase required.
              </p>
              <h2
                className={
                  "font-[600] max-w-[200px] tracking-wide text-2xl leading-8 mb-2 " +
                  poppinsfont
                }
              >
                Starting at only Rs. 120 /mo
              </h2>
              {/* <Link
                href="#plans"
                aria-label="View hosting plans for hosting your website"
                className={
                  "text-black bg-white px-6 py-3 text-[13px] leading-4 rounded-md font-semibold hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                  dmsansfont
                }
              >
                Host Website
              </Link> */}
              <Button
                href="#plans"
                aria-label="View hosting plans for hosting your website"
                className=" "
                variant="whitebg"
                size="md"
              >
                Host Website
              </Button>
            </div>
            <div className="bg-[#F1F5FF] w-full pl-6 rounded-md grid md:grid-cols-2 gap-2 row-span-1 h-full">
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
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    aria-label="Schedule a call with our team"
                    aria-haspopup="dialog"
                    className={
                      "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] hover:scale-[1.03] transition-all ease-in-out duration-300 font-[500] tracking-wide text-white py-3 px-6 rounded-md mt-2 text-[13px] " +
                      dmsansfont
                    }
                  >
                    Schedule Call
                  </button>{" "} */}
                  <Button
                    onClick={() => setIsModalOpen(true)}
                    aria-label="Schedule a call with our team"
                    className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white "
                    size="sm"
                  >
                    Schedule Call
                  </Button>
                </div>
              </div>
              <div className="justify-end items-end hidden xl:flex">
                <Image
                  width={190}
                  height={123}
                  src="/images/optimized/cloud-hosting/consu.svg"
                  alt="obj"
                  className=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
