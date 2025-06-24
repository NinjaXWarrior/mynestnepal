import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Link from "next/link";
import React from "react";

const Collaborate = () => {
  return (
    <div className="container py-12">
      <div className="bg-[url('/images/optimized/power-bi/Collaborate.png')] bg-cover bg-center md:h-[60vh] rounded-2xl">
        <div className="flex flex-col md:flex-row justify-evenly items-center h-full gap-8">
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
                "font-[700] text-[22px] sm:text-[30px] leading-[130%] max-w-[430px] text-center py-6 " +
                poppinsfont
              }
            >
              Create,Collaborate & Connect With Microsoft 365
            </p>
            <div className="flex">
              {/* <Link
                href="/microsoft-office-365"
                className={
                  "bg-[#101010] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Start Now
              </Link> */}
              <Button
                href="/microsoft-office-365"
                className="bg-[#101010] text-white"
              >
                Start Now
              </Button>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center bg-gradient-to-r from-[#FFFFFF99] to-[#EDECEC99] border-[0.5px] border-[#FFFFFF] shadow-[0px_4px_21px_0px_#00000014;] backdrop-blur-[40px] p-8 rounded-2xl">
            <p
              className={
                "font-[600] text-base leading-7 text-[#1F8FFF] " + poppinsfont
              }
            >
              Copilot{" "}
            </p>
            <p
              className={
                "font-[700] text-[22px] sm:text-[30px] leading-[130%] max-w-[430px] text-center py-6 " +
                poppinsfont
              }
            >
              Unlock Your Coding Potential With Copilot{" "}
            </p>
            <div className="flex">
              {/* <Link
                href="/microsoft-copilot-in-nepal"
                className={
                  "border border-[#101010] text-[#000000] lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check plans
              </Link> */}
              <Button
                href="/microsoft-copilot-in-nepal"
                className="border border-[#101010] text-[#000000]"
              >
                Check plans
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collaborate;
