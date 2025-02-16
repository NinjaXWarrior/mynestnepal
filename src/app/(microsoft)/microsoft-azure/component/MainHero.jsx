"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function MainHero() {
  return (
    <div className="container">
      <div className="grid lg:grid-cols-10 relative mt-8">
        <div className="grid w-full lg:col-span-4">
          <div className="flex flex-col justify-center">
            <div className="py-4">
              <span
                className={
                  " bg-[#cff3ffb3] text-[#393939] px-2 py-2 text-sm font-semibold rounded-md  " +
                  poppinsfont
                }
              >
                Microsoft Azure
              </span>
            </div>
            <h1
              className={
                "font-bold text-3xl md:text-4xl md:leading-[50px] lg:max-w-[480px] " +
                montserratfont
              }
            >
              <span className="text-[#1818B3]">Secure</span> And{" "}
              <span className="text-[#1818B3]">Scalable</span> Cloud Solutions
              with Azure
            </h1>

            <p
              className={
                "leading-7 text-[#242424] text-base pt-[18px] lg:max-w-[590px] " +
                dmsansfont
              }
            >
              Unlock your business potential with Azure: build, deploy, scale,
              and integrate seamlessly for global performance.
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
                  "bg-[#0A5DA9] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
        <div className="lg:col-span-6 pt-5">
          <div className="xl:flex hidden  items-end   h-full w-full">
            <Image
              width={800}
              height={800}
              src="/images/cloud-hosting/azure/azurehero.png"
              alt="hero girl"
              className="object-contain z-[3]"
            />
          </div>
          <div
            className="absolute top-[-20px] left-[73%] h-0 w-0 lg:min-h-[400px] lg:min-w-[400px] z-[1] hidden xl:block   "
            style={{
              background:
                " radial-gradient(circle, rgba(74, 185, 240, 0.5) 0%, rgba(255, 255, 255, 1) 70%,  rgba(255, 255, 255, 1) 100%)",
              borderRadius: "50%",
            }}
          ></div>
          <div
            className="absolute top-[15%] left-[38%] h-0 w-0 lg:min-h-[400px] lg:min-w-[400px] z-[2] hidden xl:block   "
            style={{
              background:
                " radial-gradient(circle, rgba(74, 185, 240, 0.5) 0%, rgba(255, 255, 255, 1) 70%,  rgba(255, 255, 255, 1) 100%)",
              borderRadius: "50%",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default MainHero;
