"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Why = () => {
  return (
    <div className="bg-gradient-to-r from-[#C9D5EB] from-60% to-[#FFFFFF] my-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 container">
        <div className="hidden lg:flex justify-evenly items-end h-full">
          <Image
            width={550}
            height={400}
            src="/images/cloud-hosting/azure/asia.png"
            alt="lt"
          />
        </div>
        <div className="px-10 lg:px-0 py-10 flex flex-col items-start justify-center">
          <Image
            className=" object-contain "
            src="/images/cloud-hosting/azure/nest.png"
            alt="nestlogo"
            height={25.02}
            width={191}
          />
          <p
            className={
              "font-bold text-4xl lg:text-5xl leading-[48px] lg:leading-[60px] pt-6 pb-4 text-black lg:max-w-[600px] " +
              poppinsfont
            }
          >
            Industry Leading
            <span className="text-[#2347EF]"> Support Services !</span>
          </p>
          <p
            className={
              "text-[14.5px] leading-7 pb-5 w-full lg:max-w-xl " + poppinsfont
            }
          >
            Choose Nest Nepal, the best web hosting in Nepal, for lightning-fast
            speed with a global CDN, 99.9% uptime, robust security with daily
            backups and DDoS protection, and 24/7 expert support for a seamless
            experience.
          </p>
          <button
            onClick={() => {
              window?.$chatwoot.toggle();
            }}
            className={
              "bg-[#111111] px-12 py-2.5 text-white hover:scale-[1.03] duration-300 transition-all ease-in-out rounded-md font-medium text-[15px] " +
              dmsansfont
            }
          >
            Get Help
          </button>
        </div>
      </div>
    </div>
  );
};

export default Why;
