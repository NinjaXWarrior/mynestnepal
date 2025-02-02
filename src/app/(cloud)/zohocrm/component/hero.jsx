"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";

function NewHero() {
  return (
    <div className="container">
      <div className="grid lg:grid-cols-2 relative mt-8">
        <div className="grid w-full ">
          <div className="flex flex-col justify-end">
            <div className="py-4">
              <p className={"pb-2 font-semibold text-sm  " + poppinsfont}>
                <span className=" text-[#0067FF] bg-[#C1DAFE] px-5 py-2 rounded-sm  ">
                  Zoho CRM
                </span>
              </p>
            </div>
            <h1
              className={
                "font-bold text-4xl  leading-[50px] md:max-w-[500px] " +
                montserratfont
              }
            >
              Transform Your Business with{" "}
              <span className="text-[#0067FF]"> Zoho CRM </span>
              <br></br>Solutions
            </h1>

            <p
              className={
                " leading-6 tracking-wider text-[#242424] text-sm pt-4 pb-2 lg:max-w-xl " +
                dmsansfont
              }
            >
              Take control with Zoho CRM and Nest Nepal: track performance,
              automate tasks, engage customers, and make data-driven decisions
              effortlessly.
            </p>
            <ul
              className={
                "flex gap-x-8 text-sm leading-5 tracking-wider text-[#242424] pb-4 lg:max-w-2xl " +
                dmsansfont
              }
            >
              <div>
                <li className="flex py-5 gap-x-1">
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
              <div>
                <li className="flex py-5 gap-x-1">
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

            <div className="flex mt-2 mb-4 ">
              <button
                className={
                  "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium md:text-sm py-3 rounded-sm px-6 " +
                  dmsansfont
                }
              >
                Check Plans
              </button>
              <div className="flex">
                <button
                  className={
                    "text-sm text-[#242424] tracking-wider md:text-nowrap ml-2 xl:ml-8 flex items-center md:mr-2 gap-4 " +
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
        <div className=" pt-5">
          <div className="xl:flex hidden  items-end   h-full w-full">
            <Image
              width={645}
              height={506}
              src="/images/zohocrm/hero.png"
              alt="hero girl"
              className="object-contain"
            />
          </div>
        </div>
      </div>
      <div className="absolute left-[44%] top-[350px] bg-white/30 backdrop-blur-lg rounded-lg p-6 hidden xl:flex items-center space-x-4 max-w-96  shadow-lg z-[1]">
        <div className="flex-shrink-0">
          <Image
            width={50}
            height={50}
            src="/images/hosting/phonecall.svg"
            alt="phone"
          />
        </div>

        <div className={" max-w-[200px] " + dmsansfont}>
          <h2 className="text-lg font-bold text-[#222]">Book appointment</h2>
          <p className="text-sm font-medium my-2 text-[#5a5a5a]">
            Speak with our experts about your goals
          </p>
          <button className="bg-[#0067FF] text-white font-semibold px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition duration-300">
            Schedule Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewHero;
