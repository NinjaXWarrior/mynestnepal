import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Started = () => {
  return (
    <div className="container my-12">
      <div className="bg-[#162B58] rounded-2xl grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col justify-center p-6">
          <h2
            className={
              "font-[800] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] sm:!leading-[120%] text-white max-w-lg " +
              montserratfont
            }
          >
            Get started with Nord VPN today
          </h2>
          <p
            className={
              "py-4 font-[400] text-sm sm:text-xl sm:leading-[130%] text-[#FFFFFF] max-w-xl " +
              dmsansfont
            }
          >
            Set up auto-connect, customize your settings, and stay encrypted
            across devices, all with one account.
          </p>
          <div className="flex">
            {/* <Link
              href="#plans"
              className={
                "bg-[#FFFFFF] font-[600] text-[#162B58] lg:text-nowrap text-[14.5px] text-center py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                dmsansfont
              }
              role="link"
              aria-label="Start now by viewing available plans"
            >
              Start Now
            </Link> */}
            <Button
              href="#plans"
              role="link"
              aria-label="Start now by viewing available plans"
              className="text-[#162B58] mt-2"
              variant="whitebg"
            >
              Start Now
            </Button>
          </div>
        </div>
        <div className="pt-12">
          <Image
            src="/images/optimized/nord-vpn/started.png"
            width={612}
            height={612}
            alt="nordvpn image"
            className="w-full h-full rounded-t-2xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Started;
