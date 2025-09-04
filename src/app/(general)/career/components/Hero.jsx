"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { cn } from "@/lib/utils";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Phone } from "lucide-react";
import Button from "@/components/reusables/Button";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("zoho-crm");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container py-3">
        <div className="grid xl:grid-cols-10 gap-8 relative">
          <div className="flex flex-col justify-center xl:col-span-4 ">
            <div>
              <p
                className={
                  "pb-5 font-[600] leading-9 text-xs lg:text-base " +
                  poppinsfont
                }
              >
                <span className="border-[2px] border-[#1980FE] text-[#1980FE] rounded-full px-4 py-2 ">
                  <span className=" ">Careers</span>
                </span>
              </p>
              <h1
                className={
                  "font-[800] text-[22px] sm:text-3xl md:text-4xl lg:text-[70px] sm:leading-[44px] md:leading-[120%] " +
                  montserratfont
                }
              >
                Kickstart Your Career with Nest Nepal
              </h1>
              <p
                className={
                  "text-[#000] sm:leading-7 text-sm sm:text-base lg:text-[24px] pt-[10px] sm:pt-[18px] lg:leading-[32px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                We provide fast, secure, and reliable telecom services designed
                to keep you connected—whether at home, at work, or on the move.
              </p>
              <div className="flex flex-col sm:flex-row mt-6 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  className={
                    "bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#application"
                  className="bg-gradient-to-r from-[#0073FF] to-[#4396FB] text-white"
                >
                  View Open Positions
                </Button>
                {/* <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                  aria-label="Get a quotation"
                >
                  Get a quotation
                  <span aria-hidden="true" className="">
                    <MoveUpRight size={14} />
                  </span>
                </button> */}
                {/* <Button
                  onClick={() => setIsModalOpen(true)}
                  className=""
                  variant="outline"
                >
                  Get a quotation
                </Button> */}
              </div>
            </div>
          </div>
          <div className="relative xl:col-span-6">
            <div className="xl:flex hidden items-end h-full w-full">
              <Image
                width={900}
                height={2000}
                src="/images/optimized/career/newhero.png"
                alt="hero girl"
                className="object-contain"
              />
            </div>
            <div
              className="absolute -left-0 -bottom-6 shadow-[0px_15px_21px_0px_#BDBDBD40] 
  hidden xl:flex items-center gap-8 z-[1] backdrop-blur-sm"
            ></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero ;
