"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import "./NewHero.css";
function NewHero() {
  return (
    <div className="container">
      <div className="grid xl:grid-cols-10 relative">
        <div className="grid w-full xl:col-span-4  justify-center">
          <div className="flex flex-col justify-center ">
            <div className="py-4">
              <span
                className={
                  "text-sm  font-[500] bg-[#FFF3C7] text-[#E9BC34] px-2 py-1 rounded-md " +
                  poppinsfont
                }
              >
                Tomcat Hosting in Nepal
              </span>
            </div>
            <h1
              className={
                "font-bold text-4xl md:text-5xl lg:text-nowrap  py-2 md:leading-[52px] " +
                montserratfont
              }
            >
              Enhance your <span className="text-[#E9BC34]"> Tomcat</span>{" "}
              <br />
              Hosting Experience
            </h1>
            <p
              className={
                "text-[#242424] leading-7 text-base pt-[12px] lg:max-w-2xl " +
                dmsansfont
              }
            >
              Optimized Java hosting, effortless scaling, robust security, and
              easy management.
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
              <button
                className={
                  "bg-black text-white text-nowrap font-medium text-[14.5] py-3 rounded-lg px-6  hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </button>
              <div className="flex">
                <button
                  className={
                    "text-[14.5] text-[#242424] tracking-wider text-nowrap ml-2  flex items-center md:mr-2 gap-4  hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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

            <div
              className={
                "md:flex items-center gap-2 py-5 rounded-lg " + dmsansfont
              }
            >
              <div className="text-left md:text-center">
                <p className="text-4xl font-bold py-2 ext-center flex-col flex gap-3 pr-8 md:border-r-2 t border-black">
                  10k+
                </p>
                <span className="text-sm  pr-8 text-[#242424]">
                  Clients Served
                </span>
              </div>
              <div className="text-left sm:text-center">
                <p className="text-4xl font-bold py-2 sm:px-8 md:border-r-2 border-black">
                  30k+
                </p>
                <span className="text-sm text-[#242424]">Websites Hosted</span>
              </div>
              <div className="text-left sm:text-center">
                <p className="text-4xl font-bold py-2 sm:px-8">390</p>
                <span className="text-sm text-[#242424]">Resources</span>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 relative">
          <div className="xl:flex hidden justify-end h-full w-full">
            <Image
              width={900}
              height={800}
              src={"/images/hosting/tomcat.png"}
              alt="hero girl"
              className=""
            />
          </div>
          <div className="absolute left-[48%] top-[450px] bg-[#FBFBEA] rounded-lg p-6 hidden xl:flex items-center space-x-3 max-w-96 gradient-border">
            <div className="">
              <div className="object-contain px-1">
                <Image
                  width={73}
                  height={73}
                  src="/images/hosting/phonecall.svg"
                  alt="phone"
                />
              </div>
            </div>

            <div className={"flex-1 " + dmsansfont}>
              <h2 className="text-sm font-bold">Book appointment</h2>
              <p className="text-[10.7px] font-medium my-2 text-[#393939]">
                Speak with our experts about your goals
              </p>
              <button className="bg-[#E9BC34] text-white font-semibold px-4 py-2 rounded-sm text-xs hover:bg-yellow-600 transition duration-300">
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
