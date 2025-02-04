"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import "./NewHero.css";
function Page() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-10 lg:gap-6 container my-12 ">
      <div className="grid w-full lg:col-span-7 xl:grid-cols-2 bg-gradient-to-br from-[#FFFFFF] via-[#F3F8FC] to-[#F6FBFF] rounded-lg ">
        <div className="pl-6 py-6 flex flex-col justify-center">
          <p className={"pb-5 font-medium leading-4 text-xs  " + poppinsfont}>
            <span className="bg-gradient-to-r from-[#2145ED1A] to-[#4767FE1A] px-3 py-2 rounded-lg  ">
              <span className="text-gradient">Wordpress Hosting in Nepal</span>
            </span>
          </p>
          <h1
            className={"font-bold text-4xl leading-[50px]  " + montserratfont}
          >
            <span className="te-gradient">WordPress hosting</span>
            {" "} for Seamless Performance
          </h1>
          <p
            className={
              " leading-7 text-[#242424] text-base pt-[18px]  lg:max-w-2xl " +
              dmsansfont
            }
          >
            High-performance NVMe-SSD, robust security, scalable solutions, and
            24/7 WordPress support.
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
              <li className="flex  gap-x-1">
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
          <div className="flex mt-3 mb-4 ">
            <button
              className={
                "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium text-[14.5] py-3 rounded-sm px-6  hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                dmsansfont
              }
            >
              Check Plans
            </button>
            <div className="flex">
              <button
                className={
                  "text-[14.5] text-[#242424] tracking-wider md:text-nowrap ml-2 xl:ml-8 flex items-center md:mr-2 gap-4  hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
        <div className="hidden xl:flex items-end justify-end   ">
          <Image
            src="/images/wordpress/wordpresshero.png"
            width={400}
            height={490}
            alt="cloud hero"
            className="object-contain"
          />
        </div>
      </div>

      <div className="grid w-full lg:col-span-3 rounded-md">
        <div className="bg-[url(/images/cloud-hosting/linebg.svg)] bg-cover text-center text-white mb-4 flex flex-col items-center py-8 gap-2  rounded-md  ">
          <p
            className={
              "font-[500] text-sm leading-5 text-[#ECECEC] mb-1 " + dmsansfont
            }
          >
            3-year purchase required.
          </p>
          <h2
            className={
              "font-[600] w-2/3 tracking-wide text-2xl leading-8 mb-2 " +
              poppinsfont
            }
          >
            Available only at Rs. 1,099 /mo
          </h2>
          <button
            className={
              "text-black bg-white px-4 py-3 text-sm  rounded-sm font-semibold " +
              dmsansfont
            }
          >
            Host Website
          </button>
        </div>

        <div className="bg-[#F1F5FF] w-full pl-6  rounded-md grid grid-cols-2  gap-2">
          <div className="lg:max-w-40 py-3 flex flex-col justify-center">
            <h2 className={"font-semibold text-lg leading-7 " + montserratfont}>
              Book an <span className="font-bold text-2xl">Appointment</span>
            </h2>
            <p
              className={
                "text-sm text-[#393939] py-2 leading-4 font-medium " +
                dmsansfont
              }
            >
              Speak with our experts about your goals
            </p>
            <div>
              {" "}
              <button
                className={
                  "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] font-bold tracking-wide text-white py-2 px-4 rounded-sm mt-2 text-xs " +
                  dmsansfont
                }
              >
                Check Plans
              </button>{" "}
            </div>
          </div>
          <div className=" justify-end items-end hidden xl:flex">
            <Image
              width={190}
              height={123}
              src="/images/cloud-hosting/consu.svg"
              alt="obj"
              className=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
