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
  const [activeTab, setActiveTab] = useState("vps");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container ">
        <div className=" bg-[url('/images/windows/backgroundss.png')] bg-cover h-[550px]  grid lg:grid-cols-2 relative mt-8  ">
          <div className="grid w-full pl-6 ">
            <div className="flex flex-col justify-center ">
              <div className="py-6">
                <p className={" font-[500] text-xs  " + poppinsfont}>
                  <span className=" text-white bg-[#FFFFFF1A] px-3 py-2 rounded-md  ">
                    Windows VPS
                  </span>
                </p>
              </div>
              <h1
                className={
                  "text-3xl md:text-[38.4px] tracking-wider font-bold  leading-[48px] text-white  xl:max-w-md " +
                  montserratfont
                }
              >
                Command your Digital Realm with Windows VPS
              </h1>

              <p
                className={
                  " leading-7 text-white tracking-wider  pt-[18px] text-sm  pb-2 xl:max-w-lg " +
                  dmsansfont
                }
              >
                Secure Nepal data centers, SSD storage, DDoS protection, 99.99%
                uptime, and 24/7 support.
              </p>
              <ul
                className={
                  "flex gap-x-8 text-[15px] leading-5 tracking-wider text-white pt-6 pb-5 md:max-w-2xl " +
                  dmsansfont
                }
              >
                <div className="flex flex-col gap-6">
                  <li className="flex  gap-x-1">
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
                    "bg-[#FFFFFF] text-[#1818B3] text-[14.5px]  lg:text-nowrap font-[500]  leading-5 py-3 px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link>
                <div className="flex">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "text-[#FFFFFF] tracking-wider text-[14.5px] md:text-nowrap  flex items-center  gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
          <div className="mt-3">
            <div className="xl:flex hidden items-center h-full w-full">
              <Image
                width={700}
                height={650}
                src="/images/windows/hero.png"
                alt="hero girl"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
