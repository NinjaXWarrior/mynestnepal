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
      <div className="grid w-full lg:col-span-7 xl:grid-cols-2 bg-gradient-to-br from-[#F3F2FF]  to-[#FBFCFF] rounded-lg ">
        <div className="pl-6 flex flex-col justify-center">
          <p className={"pb-4 font-medium text-xs te-gradient " + poppinsfont}>
            <span className=" bg-gradient-to-r from-[#2145ED1A] to-[#4767FE1A] px-3 py-2 rounded-md  ">
              eCommerce Hosting in Nepal
            </span>
          </p>
          <h1
            className={
              "font-bold text-4xl  leading-[47px] md:max-w-lg " + poppinsfont
            }
          >
            Scalable and Secure{" "}
            <span className="text-gradient ">eCommerce Hosting</span>
          </h1>
          <p
            className={
              " leading-6 text-[#242424] text-sm pt-4 pb-2 lg:max-w-2xl " +
              dmsansfont
            }
          >
            Scalable hosting, SSL encryption, easy management, and reliable
            security for growing eCommerce stores.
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
        <div className="hidden xl:flex items-end justify-end ">
          <Image
            src="/images/ecom/bracegirl.png"
            width={500}
            height={549}
            alt="phone girl"
            className="object-contain rounded-md"
          />
        </div>
      </div>

      <div className="grid w-full md:col-span-3 rounded-md">
        <div className="bg-[url(/images/cloud-hosting/linebg.svg)] bg-cover text-center text-white mb-4 flex flex-col items-center py-8 gap-2 pb-10 rounded-md  text-[16px]">
          <p
            className={
              "font-medium text-sm leading-5 text-[#ECECEC] " + dmsansfont
            }
          >
            3-year purchase required.
          </p>
          <h2
            className={
              "font-bold w-2/3 tracking-wide text-2xl leading-7 mb-3 " +
              poppinsfont
            }
          >
            Available only at Rs. 1,099 /mo
          </h2>
          <button
            className={
              "text-black bg-white px-4 py-3 text-sm leading-4 rounded-sm font-semibold " +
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
                  "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] hover:scale-[1.03] transition-all ease-in-out duration-300  font-[500] tracking-wide text-white py-2 px-4 rounded-sm mt-2 text-xs " +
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
