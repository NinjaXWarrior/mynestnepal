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
  const [activeTab, setActiveTab] = useState("gsuite");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="grid grid-cols-1 xl:grid-cols-10 gap-6 container my-3">
        <div className="xl:col-span-5">
          <div className="flex flex-col justify-center w-full h-full">
            <p className={"pb-5 font-[500] leading-4 text-xs " + poppinsfont}>
              <span className="gcc-text-container px-3 py-2 rounded-md">
                <span className="text-[#393939]">
                  Managed GCC Services in Nepal
                </span>
              </span>
            </p>
            <h1
              className={
                "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-xl " +
                montserratfont
              }
            >
              Effortless Cloud Management With{" "}
              <span className="gcc-text-gradient">Google Cloud Console</span>
            </h1>
            <p
              className={
                "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                dmsansfont
              }
            >
              Build with generative AI, deploy apps fast, and analyze data in
              seconds—all with Google-grade security.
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
                    src="/images/optimized/google-cloud-console/gccic1.svg"
                    alt="Easy Website Control"
                  />
                  Easy Website Control
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/google-cloud-console/gccic2.svg"
                    alt="Clear Cost Tracking"
                  />
                  Clear Cost Tracking
                </li>
              </div>
              <div className="flex flex-col gap-4 sm:gap-6">
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/google-cloud-console/gccic3.svg"
                    alt="Secure Access"
                  />
                  Secure Access
                </li>
                <li className="flex gap-x-1.5 items-center">
                  <Image
                    width={24}
                    height={24}
                    src="/images/optimized/google-cloud-console/gccic4.svg"
                    alt="Dynamic Scaling"
                  />
                  Dynamic Scaling
                </li>
              </div>
            </ul>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              {/* <Link
                role="link"
                aria-label="Call now at +977-9815-1111-99"
                href="tel:+977-9815-1111-99"
                className={
                  "bg-[#2C77F4] text-white lg:text-nowrap font-medium text-[14.5px] text-center py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Contact Now
              </Link> */}
              <Button
                aria-label="Call now at +977-9815-1111-99"
                href="tel:+977-9815-1111-99"
                className="bg-[#2C77F4] text-white"
              >
                Contact Now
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
                aria-label="Get a quotation"
                variant="outline"
                className=""
                onClick={() => setIsModalOpen(true)}
              >
                Get a quotation
              </Button>
            </div>
          </div>
        </div>
        <div className="hidden xl:flex items-start col-span-5 relative">
          <div className="grid grid-cols-2 gap-4">
            <div className=" bg-white rounded-xl">
              <div className="grid grid-rows-2 gap-4 h-full ">
                <div className="bg-gradient-to-br  from-[#EC5030] to-[#FF8268] relative rounded-lg">
                  <div className="text-white flex flex-col p-4">
                    <h2
                      className={"font-[600] text-xl leading-6 " + poppinsfont}
                    >
                      Google Mail
                    </h2>
                    <p className={"font-[600] text-xs leading-6 " + dmsansfont}>
                      Secure and Efficient Communication
                    </p>
                  </div>
                  <div className="absolute px-5 py-5 bg-white rounded-full shadow-lg -left-16 -bottom-16">
                    <Image
                      src="/images/optimized/google-cloud-console/google.svg"
                      height={77}
                      width={75}
                      alt="google"
                    />
                  </div>
                  <div className="flex items-end justify-end  w-full">
                    <Image
                      src="/images/optimized/google-cloud-console/mail.svg"
                      width={178}
                      height={115}
                      alt="mail"
                    />
                  </div>
                </div>
                <div className=" grid grid-cols-2 bg-gradient-to-br from-[#34A850] to-[#5DE17D] rounded-lg px-8 ">
                  <div className=" flex items-center font-[600] text-xl leading-6 text-white">
                    <h2>Big Query Analytics</h2>
                  </div>
                  <div className="flex items-center justify-center w-full h-full">
                    <Image
                      src="/images/optimized/google-cloud-console/up.svg"
                      width={68}
                      height={81}
                      alt="up"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="gap-4 rounded-lg bg-gradient-to-br from-[#4285F4] to-[#69B1FF] relative">
              <div className=" ">
                <div className="flex absolute justify-center w-full top-4  ">
                  <Image
                    src="/images/optimized/google-cloud-console/text.svg"
                    width={280}
                    height={102}
                    alt="text"
                  />
                </div>
                <div className="flex absolute justify-center items-end w-full h-full ">
                  <Image
                    src="/images/optimized/google-cloud-console/googlecloud.png"
                    width={300}
                    height={296}
                    alt="googlecloud girl"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-10 bg-gradient-to-tr from-[#FAB109] via-[#FAB109] to-[#FED472] col-span-2 rounded-lg ">
              <div className="col-span-7 w-full h-full">
                <div>
                  <Image
                    src="/images/optimized/google-cloud-console/consultation.svg"
                    width={400}
                    height={266}
                    alt="consultation"
                  />
                </div>
              </div>
              <div className="col-span-3 text-white lg:max-w-40 flex flex-col items-start justify-center">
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
                    "text-[12px] text-white  leading-5 font-medium " +
                    dmsansfont
                  }
                >
                  Speak with our experts about your goals
                </p>
                <div>
                  {" "}
                  {/* <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "bg-[#3779DD] hover:scale-[1.03] transition-all ease-in-out duration-300 font-[500] tracking-wide text-white py-3 px-6 rounded-md mt-2 text-[13px] " +
                      dmsansfont
                    }
                    aria-label="Schedule a call"
                    aria-haspopup="dialog"
                    aria-expanded={isModalOpen ? "true" : "false"}
                  >
                    Schedule Call
                  </button>{" "} */}
                  <Button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-[#3779DD] "
                    size="sm"
                    aria-label="Schedule a call"
                  >
                    Schedule Call
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
