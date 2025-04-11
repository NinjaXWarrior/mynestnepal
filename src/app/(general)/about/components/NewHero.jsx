"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./NewHero.css";

const NewHero = () => {
  const stats = [
    { icon: "/images/about/five.png", value: "5+", label: "Years Experience" },
    {
      icon: "/images/about/fifty.png",
      value: "50+",
      label: "Skilled Employees",
    },
    {
      icon: "/images/about/fivethousand.png",
      value: "5000+",
      label: "Customers Pleased",
    },
    {
      icon: "/images/about/seventeen.png",
      value: "17+",
      label: "Services Provided",
    },
  ];

  return (
    <div className="container my-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 justify-center items-center ">
        <div className=" ">
          <div className=" flex flex-col justify-center gap-5 w-full mx-auto max-w-[543px]">
            <p
              className={
                " font-[700] text-5xl sm:text-6xl lg:text-8xl leading-[59px] text-gradient " +
                montserratfont
              }
            >
              About Us
            </p>
            <p
              className={
                " font-[400] text-base leading-6  text-[#242424] " + dmsansfont
              }
            >
              Discover exciting career paths with Nest Nepal, where innovation
              meets excellence in the ever-evolving world of web hosting
              solutions.
            </p>
            <div className="flex mt-3 gap-6">
              <Link
                href="#plans"
                className={
                  "bg-gradient-to-r from-[#2145ED] to-[#4868FF] text-white lg:text-nowrap font-medium text-[14.5px] py-4 rounded-lg px-16 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Join Us
              </Link>
              <div className="flex">
                <button
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  View open Positions
                  <span className="">
                    <MoveUpRight size={14} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:flex justify-center items-center mb-4">
          <Image
            src="/images/about/aboutushero.png"
            height={480}
            width={480}
            alt=""
          />
        </div>
      </div>

      <div className="flex justify-center w-full mt-10 lg:mt-0">
        <div className="bg-white rounded-xl shadow-[0px_3.88px_10px_5px_#76696914] p-8 lg:py-16 mx-auto w-full max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center justify-evenly">
            <div className="max-w-[835px] text-start lg:text-left">
              <p
                className={
                  "font-[400] text-lg lg:text-xl leading-7 lg:leading-8 tracking-wide text-[#424B57] " +
                  dmsansfont
                }
              >
                Here at Nest Nepal, we keep it real. We're all about honesty,
                trustworthiness, and personal connections. Nest Nepal started in
                2020 with a simple goal: to offer the best web hosting in Nepal.
                Our focus is on delivering top-notch security, and 24/7 support.
                We're Nepal's #1 Cloud Service Provider.
              </p>
            </div>
            <div className="flex items-center">
              <Image
                src="/images/about/image.png"
                height={74}
                width={236}
                alt="Team Members"
                className="rounded-full"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-end items-end pt-12 lg:w-10/12 mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="flex gap-4 items-center">
                <div className="flex justify-center items-center">
                  <Image
                    src={stat.icon}
                    height={50}
                    width={50}
                    alt={stat.label}
                    className="rounded-lg"
                  />
                </div>
                <div>
                  <div
                    className={
                      "font-[700] text-4xl leading-[51px] text-black mt-2 " +
                      poppinsfont
                    }
                  >
                    {stat.value}
                  </div>
                  <div
                    className={
                      "font-[400] text-xl leading-10 text-[#5A7184] " +
                      dmsansfont
                    }
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewHero;
