"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Link from "next/link";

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
      <div className="container my-3">
        <div className="bg-[url('/images/vps/backgroundss.png')] bg-cover bg-left xl:bg-center overflow-hidden grid xl:grid-cols-2 rounded-lg px-10 py-10 xl:py-5">
          <div className="grid w-full">
            <div className="flex flex-col justify-center">
              <p
                className={"pb-5 font-medium leading-4 text-xs  " + poppinsfont}
              >
                <span className="text-white bg-[#FFFFFF1A] px-3 py-2 rounded-md">
                  Best International VPS Hosting
                </span>
              </p>
              <h1
                className={
                  "font-bold text-3xl md:text-4xl leading-[44px] md:leading-[50px] text-white max-w-xl " +
                  montserratfont
                }
              >
                Digital Growth with Superior Hosting Solutions
              </h1>

              <p
                className={
                  "text-white leading-7 text-base pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Experience unmatched performance, scalability, and security on
                your journey to digital excellence with International VPS,
                setting the stage for your online success and growth.
              </p>
              <ul
                className={
                  "flex flex-col md:flex-row gap-x-8 gap-y-6 text-[15px] leading-5 tracking-wider text-white pt-6 pb-5 lg:max-w-2xl " +
                  dmsansfont
                }
              >
                <div className="flex flex-col gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/vps/ivic1.svg"
                      alt="Email Archiving"
                    />
                    Get Blazing Fast Performance
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/vps/ivic2.svg"
                      alt="Effortless Migration"
                    />
                    Witness the power of Hosting
                  </li>
                </div>
                <div className="flex flex-col gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/vps/ivic3.svg"
                      alt="Fortified"
                    />
                    99% Uptime Guarantee
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/vps/ivic4.svg"
                      alt="Branded Email"
                    />
                    24/7 Expert Support
                  </li>
                </div>
              </ul>

              <div className="flex mt-3 gap-6">
                <Link
                  href="#plans"
                  className={
                    "bg-white text-[#1818B3] lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link>
                <div className="flex">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "text-[14.5px] text-white tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
          <div className="xl:flex hidden items-center h-full w-full">
            <Image
              width={750}
              height={750}
              src="/images/vps/herogirl.png"
              alt="hero girl"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
