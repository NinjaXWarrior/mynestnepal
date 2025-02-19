"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Why = () => {
  return (
    <div className="bg-gradient-to-r from-[#0B9C51] from-60% to-[#33D277] my-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 text-white">
        <div className="hidden lg:flex justify-end items-end h-full  ">
          <Image
            width={700}
            height={400}
            src="/images/cloud-hosting/azure/asia.svg"
            alt="lt"
          />
        </div>
        <div className="px-10 lg:px-0 py-10 flex flex-col items-start justify-center">
          <Image
            className=" object-contain "
            src="/images/bigin/nest.png"
            alt="nestlogo"
            height={25.02}
            width={191}
          />
          <p
            className={
              "font-bold text-4xl lg:text-5xl leading-[48px] lg:leading-[60px] pt-6 pb-4  lg:max-w-[600px] " +
              poppinsfont
            }
          >
            Industry Leading
            <span className=""> Support Services !</span>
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
              "bg-white px-12 py-2.5 text-[#0A0A0A] hover:scale-[1.03] duration-300 transition-all ease-in-out rounded-md font-medium text-[15px] " +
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
