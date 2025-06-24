import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Link from "next/link";
import React from "react";

const Collaborate = () => {
  return (
    <div className="container py-12">
      <div className="lg:bg-[url('/images/optimized/power-bi/Collaborate.png')] bg-cover bg-bottom lg:h-[70vh] rounded-2xl shadow-[0px_4px_21px_0px_#00000014]">
        <div className="flex justify-center items-center h-full">
          <div className="flex flex-col justify-center items-center bg-gradient-to-r from-[#FFFFFF99] to-[#EDECEC99] border-[0.5px] border-[#FFFFFF] shadow-[0px_4px_21px_0px_#00000014;] backdrop-blur-[40px] p-8 rounded-2xl">
            <p
              className={
                "font-[600] text-base leading-7 text-[#1F8FFF] " + poppinsfont
              }
            >
              Microsoft Office 365
            </p>
            <p
              className={
                "font-[700] text-[22px] md:text-[30px] leading-[130%] text-[#2B2B2B] max-w-[430px] text-center py-4 " +
                poppinsfont
              }
            >
              Collaborate, Create & Connect With Microsoft 365
            </p>
            <div className="flex">
              {/* <Link
                href="#plans"
                className={
                  "bg-[#101010] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check plans
              </Link> */}
              <Button href="#plans" className="" variant="blackbg">Check plans</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collaborate;
