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
          <div className="flex flex-col justify-center gap-5 w-full mx-auto">
            <p className={"font-medium leading-4 text-xs " + poppinsfont}>
              <span className="bg-gradient-to-r from-[#2145ED1A] to-[#4767FE1A] px-3 py-2 leading-4 rounded-md  ">
                <span className="text-gradient">About Us</span>
              </span>
            </p>
            <p
              className={
                "font-bold text-3xl md:text-4xl leading-[44px] md:leading-[50px] max-w-xl text-gradient " +
                montserratfont
              }
            >
              Redefining Digital Standards, One Click at a Time
            </p>
            <p className={"leading-7 text-base max-w-[800px] " + dmsansfont}>
              At Nest Nepal, we're redefining what it means to be a digital
              business solutions company in Nepal. Founded with a passion for
              innovation and customer-first thinking, we strive to build
              solutions that empower businesses of all sizes to thrive in the
              digital world. Whether you're a startup seeking your first online
              presence or an enterprise looking for reliable infrastructure,
              Nest Nepal is here to support your growth journey. We're your
              partner in digital success. So, join us and be a part of something
              extraordinary.
            </p>
            <div className="flex mt-3 gap-6">
              <Link
                href="#mission"
                className={
                  "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Learn More
              </Link>
              {/* <div className="flex">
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
              </div> */}
            </div>
          </div>
        </div>
        <div className="hidden lg:flex justify-center items-center mb-4">
          <Image
            src="/images/about/aboutushero.png"
            height={600}
            width={600}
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
                  "font-[400] text-base leading-7 lg:leading-8 tracking-wide text-[#424B57] " +
                  dmsansfont
                }
              >
                At Nest Nepal, we believe in authenticity, transparency, and
                building real connections. Since our launch in 2020, our mission
                has been to revolutionize web hosting in Nepal by delivering
                unmatched performance, reliability, and round-the-clock support.
                With a talented team behind the scenes and a customer-first
                mindset, we don’t just host websites, we help power digital
                dreams.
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
