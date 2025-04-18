"use client";

import Image from "next/image";
import React from "react";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";

const Work = () => {
  const stats = [
    { icon: "/images/career/five.png", value: "5+", label: "Years Experience" },
    {
      icon: "/images/career/thousand.png",
      value: "20+",
      label: "Skilled Employees",
    },
    {
      icon: "/images/career/fifty.png",
      value: "10000+",
      label: "Customers Pleased",
    },
    {
      icon: "/images/career/seventeen.png",
      value: "25+",
      label: "Services Provided",
    },
  ];

  return (
    <div className="container  py-16 ">
      <div className="relative">
        <div className="hidden lg:flex ">
          <Image
            src="/images/career/laptopgirl.png"
            height={503}
            width={755}
            alt="Laptop Girl"
          />
        </div>
        <div className="lg:absolute -top-12 right-80 z-[1] shadow-2xl p-8 bg-white rounded-lg py-12 ">
          <div>
            <span
              className={
                "bg-[#EDEDFF] font-[600] rounded-2xl text-sm text-[#2548EF] px-3 py-2 " +
                poppinsfont
              }
            >
              COME JOIN US
            </span>
          </div>
          <p
            className={
              "font-[600] text-4xl leading-[48px] text-[#242424] py-3 " +
              poppinsfont
            }
          >
            Why Work Here?
          </p>
          <p
            className={
              "text-lg text-[#393939] font-[400] leading-8 " + dmsansfont
            }
          >
            From year to year, we strive to invent the most innovative
            technology.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-20 gap-y-8 py-4">
            {stats.map((stat, index) => (
              <div key={index} className="flex gap-6 items-center">
                <div className="rounded-full bg-[#bcb6ec33] h-14 w-14 flex items-center justify-center">
                  <Image
                    src={stat.icon}
                    height={30}
                    width={30}
                    alt={stat.label}
                  />
                </div>
                <div>
                  <p
                    className={
                      "font-[700] text-4xl text-black mt-2 " + poppinsfont
                    }
                  >
                    {stat.value}
                  </p>
                  <p className={"text-xl text-[#393939] " + dmsansfont}>
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
