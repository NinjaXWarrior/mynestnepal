"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
// import "./NewHero.css";

const NewHero = () => {
  return (
    <div className="container py-12">
      {/* <div className="absolute -z-[1] -top-12 -rotate-3 hidden lg:flex">
        <Image
          src="/careerline.svg"
          height={907}
          width={1550}
          alt=""
          className="object-cover"
        />
      </div> */}
      <div className="grid grid-cols-1 lg:grid-cols-2  bg-cover  ">
        <div className="flex flex-col justify-center ">
          <div className="flex flex-col justify-center gap-5 w-full mx-auto max-w-[543px]">
            <div className="flex flex-row gap-2">
              <p
                className={
                  "font-[600] text-xs leading-3 tracking-wider text-[#1818B3] " +
                  poppinsfont
                }
              >
                CAREER
              </p>
              <Image
                src="/images/career/arrow.svg"
                height={8}
                width={42}
                alt=""
              />
            </div>
            <p
              className={
                "font-[700] text-[50px]  leading-[59px] text-[#242424] " +
                montserratfont
              }
            >
              Shaping the Future of <br /> 
              Web Hosting Solutions.
            </p>
            <div className="flex flex-col lg:flex-row gap-8  text-base leading-5 text-center py-3">
              <Link
                href="#join"
                className={
                  "font-[500] text-base leading-6 text-white bg-gradient-to-r from-[#4868FF] to-[#2044ED] px-16 py-4 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                  poppinsfont
                }
              >
                Join Us
              </Link>
              <button
                className={
                  "font-[400] text-[#393939] text-base leading-6 flex items-center gap-2 hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                  poppinsfont
                }
              >
                View Open Positions
                <MoveUpRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex justify-center items-center">
          <Image
            src="/images/career/careerhero.png"
            height={512}
            width={504}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default NewHero;
