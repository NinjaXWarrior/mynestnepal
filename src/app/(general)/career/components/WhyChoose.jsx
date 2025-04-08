"use client";

import { Phone } from "lucide-react";
import Image from "next/image";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
// import "./WhyChoose.css";

const WhyChoose = () => {
  return (
    <div className="container py-12 ">
      <div className="grid grid-cols-1 lg:grid-cols-2 ">
        <div className="hidden lg:flex justify-center items-center">
          <Image src="/images/career/careerleft.png" height={600} width={600} alt="" />
        </div>
        <div>
          <div className=" flex flex-col justify-center h-full gap-4 w-full mx-auto max-w-[630px]">
            <div className="flex flex-row gap-2">
              <p className={"font-[600] text-sm leading-4 tracking-wider text-[#1818B3] " + poppinsfont}>
                Why Choose Us
              </p>
              <Image src="/images/career/arrow.svg" height={7.89} width={42} alt="arrow" />
            </div>
            <p className={"font-[700] text-[50px] leading-[60px] text-[#242424] pb-4 " + montserratfont}>
              Who Are We and What Drives Us?
            </p>
            <p className={"font-[400] text-base leading-6 text-[#393939] py-2 max-w-[550px] " + dmsansfont}>
            Nest Nepal started in 2020 with a simple goal: to offer the best web hosting in Nepal. Our focus is on delivering top-notch security, and 24/7 support. We're Nepal's #1 Cloud Service Provider.
            </p>
            <div className="flex flex-col lg:flex-row gap-8 text-base leading-5 text-center">
              <Link
                href="#learn-more"
                className={"font-[500] text-base  text-white bg-gradient-to-l from-[#4868FF] to-[#2044ED] px-14 py-4 rounded-md leading-6 hover:scale-[1.03] transition-all ease-in-out duration-300 " + poppinsfont}
              >
                Learn more about us
              </Link>
              <div className="flex flex-row gap-3 justify-center items-center lg:justify-start lg:items-start">
                <div className="h-14 w-14 rounded-full bg-[#2246EE] flex justify-center items-center">
                  <Phone fill="#FFFFFF" stroke="#FFFFFF" strokeWidth={0.5} size={20} />
                </div>
                <div className={"flex justify-center flex-col " + poppinsfont}>
                  <p className="flex justify-start font-[400] text-base leading-6 text-[#727272]">
                    Need Help?
                  </p>
                  <p className="flex justify-start font-[600] text-lg leading-7 text-[#242424]">
                    9815111199
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
