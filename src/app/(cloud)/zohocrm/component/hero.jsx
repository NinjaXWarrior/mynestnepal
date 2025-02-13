"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function NewHero() {
  return (
    <div className="container">
      <div className="grid lg:grid-cols-2 relative py-12">
        <div className=" flex flex-col justify-center ">
          <div className="">
            <p className={"pb-4 font-semibold text-sm  " + poppinsfont}>
              <span className=" text-[#0067FF] bg-[#C1DAFE] px-5 py-2 rounded-sm  ">
                Zoho CRM
              </span>
            </p>

            <h1
              className={
                "font-bold text-3xl md:text-4xl md:leading-[50px] lg:max-w-[480px] " +
                montserratfont
              }
            >
              Transform Your Business With{" "}
              <span className="text-[#0067FF]"> Zoho CRM </span>
              Solutions
            </h1>

            <p
              className={
                "leading-7 text-[#242424] text-base pt-[18px] lg:max-w-[590px] " +
                dmsansfont
              }
            >
              Take control with Zoho CRM and Nest Nepal: track performance,
              automate tasks, engage customers, and make data-driven decisions
              effortlessly.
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
                  "bg-[#0067FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
          <div className="xl:flex hidden items-end h-full w-full">
            <Image
              width={700}
              height={506}
              src="/images/zohocrm/hero.png"
              alt="hero girl"
              className="object-contain"
            />
          </div>
          <div className="absolute -left-4 top-[330px] bg-white/70 backdrop-blur-lg rounded-lg p-6 hidden xl:flex items-center space-x-4 max-w-96  shadow-lg z-[1]">
            <div className="flex-shrink-0">
              <Image
                width={80}
                height={50}
                src="/images/zohocrm/phone.svg"
                alt="phone"
              />
            </div>

            <div className={" max-w-[180px] " + dmsansfont}>
              <h2 className="text-lg font-bold text-[#393939]">
                Book appointment
              </h2>
              <p className="text-sm font-medium my-2 text-[#5a5a5a]">
                Speak with our experts about your goals
              </p>
              <button className="bg-[#0067FF] text-[#FBFCFD] font-semibold px-4 py-2 rounded-md text-sm hover:scale-[1.03] transition-all ease-in-out duration-300">
                Schedule Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewHero;
