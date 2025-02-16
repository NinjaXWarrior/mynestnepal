"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Link from "next/link";

function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("g-suite");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div>
        <div className="grid xl:grid-cols-10 grid-cols-1 gap-6 container my-3 w-full">
          <div className="bg-gradient-to-b from-[#2626C0] to-[#6060E1] text-white p-6 flex flex-col justify-center w-full xl:col-span-3 rounded-lg">
            <p className={"pb-4 text-xs leading-4 font-medium " + poppinsfont}>
              <span className="bg-[#FFFFFF1A] px-3 py-2 rounded-md">
                Business Hosting
              </span>
            </p>
            <h1
              className={
                "font-bold text-3xl md:text-4xl leading-[44px] md:leading-[50px] " +
                montserratfont
              }
            >
              Grow your Business with Nest Nepal.
            </h1>
            <p
              className={
                "text-white leading-7 text-base pt-[18px] lg:max-w-2xl " +
                dmsansfont
              }
            >
              Enhance Workflow Efficiency: Google Workspace Hosting Solutions
              for Seamless Collaboration and Productivity Boost in Every
              Business.
            </p>
            <ul
              className={
                "flex gap-x-8 text-[15px] leading-5 tracking-wider text-white pt-6 pb-5 lg:max-w-2xl " +
                dmsansfont
              }
            >
              <div className="flex flex-col gap-6">
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/business/email.svg"
                    alt="Email Archiving"
                  />
                  Email Archiving
                </li>
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/business/effortless.svg"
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
                    src="/images/business/fort.svg"
                    alt="Fortified"
                  />
                  Fortified
                </li>
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/business/brand.svg"
                    alt="Branded Email"
                  />
                  Branded Email
                </li>
              </div>
            </ul>
            <div className="flex mt-3 gap-6 ">
              <Link
                href="#plans"
                className={
                  "bg-white text-[#1F43ED] lg:text-nowrap font-medium  text-[14.5px] py-3 px-6 rounded-sm hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </Link>
              <div className="flex">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className={
                    "text-white tracking-wider text-[14.5px] md:text-nowrap  flex items-center  gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
          <div className="xl:bg-[url('/images/business/bground.png')] bg-cover bg-center h-full py-4 xl:col-span-7 overflow-hidden rounded-lg">
            <div className=" xl:flex hidden justify-center items-center h-full ">
              <Image
                width={670}
                height={443}
                src={"/images/business/groupgirl.png"}
                alt="hero girl"
                className=""
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Page;
