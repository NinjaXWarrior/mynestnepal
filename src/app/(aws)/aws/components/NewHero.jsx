"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("aws");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container ">
        <div className=" bg-gradient-to-r from-[#FFEADC] via-[#FFFFFF] to-[#FFEADC] bg-cover   grid lg:grid-cols-2 relative mt-8 ">
          <div className="grid w-full pl-6 ">
            <div className="flex flex-col justify-center ">
              <div className="py-4">
                <p
                  className={
                    " font-[500] text-xs text-[#393939]  " + poppinsfont
                  }
                >
                  <span className=" bg-gradient-to-r from-[#FFDADA] to-[#FFE3CF] px-4 py-2 rounded-sm  ">
                    Managed AWS Services in Nepal
                  </span>
                </p>
              </div>
              <h1
                className={
                  "text-3xl md:text-4xl font-[700]  leading-[48px]   xl:max-w-lg " +
                  montserratfont
                }
              >
                Elevate Your Business With Expert{" "}
                <span className="text-[#F18C46]">AWS Solutions</span>
              </h1>

              <p
                className={
                  " leading-6 tracking-wide  pt-[18px] text-sm lg:max-w-lg " +
                  dmsansfont
                }
              >
                Maximize your AWS potential with specialized optimization,
                cost-saving strategies, enhanced performance, and proactive
                support for peak efficiency.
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
                    "bg-[#FA8432] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link>
                <div className="flex">
                  <button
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
          <div className="relative">
            <div className="xl:flex hidden  items-end justify-start h-full w-full">
              <Image
                width={590}
                height={650}
                src="/images/aws/awsgirl.png"
                alt="hero girl"
                className="object-contain"
              />
            </div>
            <div className=" relative flex ">
              <div className="flex px-4 py-5 flex-row justify-start items-center mx-auto rounded-lg space-y-1 absolute z-[1] right-80 -top-[110px] transform -translate-x-1/2 -translate-y-1/2 !bg-white/60 backdrop-blur-sm min-w-[340px]">
                <div className="pr-8">
                  <Image src="/images/aws/phone.svg" height={80} width={80} alt="" />
                </div>
                <div className="flex flex-col">
                  <p className="font-dmsans font-[700] text-xs leading-4 text-[#393939]">
                    Book Appointment
                  </p>
                  <p className="min-w-[160px] font-dmsans font-[500] text-[10px] leading-3 text-[#6D6969] py-1 mt-1">
                    Speak with our experts about your goals
                  </p>
                  <div className="mt-2">
                    <button className="bg-[#FA8432] font-dmsans font-[600] text-[10px] leading-3 text-[#FFFFFF] px-4 py-2 rounded-sm hover:scale-[1.03] transition-all ease-in-out duration-300">
                      Schedule Now
                    </button>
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

export default NewHero;
