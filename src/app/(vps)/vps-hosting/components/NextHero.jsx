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
  const [activeTab, setActiveTab] = useState("vps");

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
                  "mb-5 font-medium leading-4 text-xs bg-gradient-to-r from-[#D3E1FF] to-[#EEEFFFE5] text-[#577DC5] px-3 py-2 rounded-md w-fit " +
                  poppinsfont
                }
              >
                International VPS In Nepal
              </div>
              <h1
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] lg:max-w-xl " +
                  montserratfont
                }
              >
                Power Your Digital Growth with International VPS Hosting in
                Nepal
              </h1>

              <p
                className={
                  "text-[#393939] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Set the stage for your digital excellence and growth with
                International VPS. Experience unrivaled performance,
                scalability, and security with Nest Nepal’s scalable and
                affordable VPS hosting solutions.
              </p>

              <div className="flex flex-col sm:flex-row mt-6 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  aria-label="Navigate to service plans section"
                  className={
                    "bg-gradient-to-r from-[#70A0FC] to-[#8EB1F1] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  aria-label="Navigate to service plans section"
                  className="bg-gradient-to-r from-[#70A0FC] to-[#8EB1F1] text-white"
                >
                  Check Plans
                </Button>
                {/* <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open quotation request modal dialog"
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
                  aria-label="Open quotation request modal dialog"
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
          <div className="xl:flex hidden bg-[url('/images/optimized/international-vps/earth.png')] bg-cover h-[500px]  ">
            <div className="grid grid-cols-2  items-center justify-center h-full w-full">
              <div className=" relative  flex flex-col items-center justify-center  ">
                <div className="absolute bottom-0 flex items-end justify-center w-full h-full">
                  <Image
                    src="/images/optimized/international-vps/vpshero.png"
                    alt="hero girl"
                    className=" "
                    width={650}
                    height={450}
                  />
                </div>
                <div className=" bg-gradient-to-b from-[#DDE5FC] to-[#CEDFFF] h-[350px] w-[230px] rounded-3xl   ">
                  <div className="flex justify-start items-start h-full w-full ">
                    <Image
                      src="/images/optimized/international-vps/vpsbg.png"
                      alt="background"
                      className="object-contain "
                      width={230}
                      height={300}
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-rows-2 gap-4 flex-col items-center justify-start">
                <div className="bg-[#E4ECFF] flex flex-col items-center justify-center rounded-3xl my-2 ">
                  <Image
                    src="/images/optimized/international-vps/unleash.png"
                    alt="hero girl"
                    className="object-contain drop-shadow-xl"
                    height={90}
                    width={190}
                  />
                  <div className="text-[#5871A6] px-6">
                    <h2 className={"text-2xl font-bold mt-2 " + poppinsfont}>
                      Scalability
                    </h2>
                    <p
                      className={
                        "text-base my-2 font-[500] max-w-60 " + dmsansfont
                      }
                    >
                      Scalable Plans Fit For Your Business.
                    </p>
                  </div>
                </div>
                <div className=" bg-[#E4ECFF] rounded-3xl">
                  <div className="p-6 text-[#667FB5]">
                    <h2 className={"text-2xl font-bold " + poppinsfont}>
                      Configuration
                    </h2>
                    <p className={"text-base font-[500] mt-1  " + dmsansfont}>
                      Check Plans Based On Your Needs.
                    </p>
                  </div>
                  <div className="flex items-end justify-end h-full w-full">
                    <Image
                      src="/images/optimized/international-vps/reminder.png"
                      alt="hero girl"
                      className="object-cover"
                      height={150}
                      width={240}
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

export default NextHero;
