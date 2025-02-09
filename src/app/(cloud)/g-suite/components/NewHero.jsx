"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./NewHero.css";

function NewHero() {
  return (
    <div className="container">
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="pl-6 py-6 pe-6 md:pe-0 flex flex-col justify-center w-full">
              <p
                className={"pb-5 font-[600] leading-4 text-sm   " + poppinsfont}
              >
                <span className="text-container px-3 py-2 rounded-md  ">
                  <span className=" text-[#393939]">
                    Managed GCC Services in Nepal
                  </span>
                </span>
              </p>
              <h1
                className={
                  "font-bold text-3xl md:text-4xl leading-[44px] md:leading-[50px] lg:max-w-[450px] " +
                  montserratfont
                }
              >
                Boost your Productivity And Efficiency With{" "}
                <span className="text-gradient">Google Workspace</span>
              </h1>
              <p
                className={
                  " leading-7 text-base pt-[18px] lg:max-w-[600px] " +
                  dmsansfont
                }
              >
                Google Cloud Console simplifies cloud management with real-time
                performance tracking, easy resource scaling, built-in security,
                and customizable dashboards.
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
                    "bg-[#2C77F4] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
          <div className="flex items-center xl:bg-[url('/images/gsuite/rainbowbg.png')]  bg-cover h-auto lg:h-[560px]">
            <div className="grid grid-cols-1 md:grid-cols-10 gap-x-3  ">
              <div className="col-span-3 bg-white rounded-xl ">
                <div className=" shadow-lg hidden xl:flex justify-center items-end h-full  ">
                  <Image
                    width={420}
                    height={480}
                    alt="google girl"
                    src="/images/gsuite/googlegirl.png"
                    className="bg-cover"
                  />
                </div>
              </div>
              <div className="col-span-7 grid grid-rows-2 gap-4 ">
                <div className="bg-white hidden xl:grid grid-cols-1 md:grid-cols-2 shadow-lg  items-center   rounded-lg">
                  <div className="flex flex-col items-center ">
                    <div className=" max-w-36   ">
                      <h1 className={"text-[#0B0B0B] font-[600] text-xl pb-1 "+ poppinsfont}>
                        Google Mail
                      </h1>
                      <p className={"font-[500] text-xs leading-4 text-[#595858]  "+ dmsansfont}>
                        Secure and Efficient Communication with Lorem ipsum.{" "}
                      </p>
                    </div>
                  </div>
                  <div className=" ">
                    <Image
                      src="/images/gsuite/googlemail.png"
                      width={262}
                      height={208}
                      alt="google mail"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-10 gap-4">
                  <div className="col-span-7 grid grid-cols-1 xl:grid-cols-2 bg-white shadow-lg rounded-lg items-center justify-center">
                    <div className="flex flex-col items-center gap-y-2 p-4">
                    <div className="max-w-36 flex flex-col gap-y-2  ">
                      <h1 className={"leading-6 text-base font-[600] text-[#2B2B2B] "+ montserratfont}>Book an <span className="font-[700] text-xl">Appointment</span></h1>
                      <p className={"font-[500] text-xs leading-4 text-[#595858] "+ dmsansfont}>Speak with our experts about your goals.</p>
                      <div><button className={"font-[700] text-[10.84px] leading-4 text-white bg-[#2C77F4] px-3 py-2 rounded-sm hover:scale-[1.03] duration-300 transition-all ease-in-out "+ dmsansfont}>Check Plans</button></div>
                    </div>
                    </div>
                    <div className="hidden xl:flex items-center justify-center">
                      <Image
                        src="/images/gsuite/logo.png"
                        height={100}
                        width={100}
                        alt="logo"
                      />
                    </div>
                  </div>
                  <div className="col-span-3 xl:flex hidden ">
                    <div className="bg-white flex items-center h-full rounded-lg shadow-xl">
                      <Image
                        src="/images/gsuite/gemini.png"
                        height={138}
                        width={156}
                        alt="gemini"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewHero;
