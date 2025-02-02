import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const why = () => {
  return (
    <div className="bg-gradient-to-r from-[#C9D5EB] from-60% to-[#FFFFFF] ">
      <div className="grid grid-cols-1 mx-4 pb-6 sm:pb-6 sm:grid-cols-2">
        <div className="lg:flex justify-end hidden">
          <img className="object-contain h-[400px]" src="/images/cloud-hosting/azure/asia.svg" alt="" />
        </div>
        <div className="pt-16 max-w-[540px]">
          
          <Image
            className=" object-contain "
            src="/images/cloud-hosting/azure/nest.png"
            alt=""
            height={25.02}
            width={191}
          />
          <p className={"font-montserrat font-bold text-[52px] leading-[64.95px] pt-6 pb-3 text-black "+ poppinsfont}>
            Why go with 
            <br />
            <span className="text-[#1818B3]">Nest Nepal</span>?
          </p>
          <p className={"font-dmsans text-sm leading-7 pb-6 "+ poppinsfont}>
            We believe the best technology is only as effective as the team
            behind it. That's why we provide expert support and so much more.
          </p>
          <button className={"bg-[#111111] px-12 py-2 text-white hover:scale-105 duration-300 transition-all ease-in-out hover:shadow-lg "+ dmsansfont}>
            Get Help
          </button>
        </div>
      </div>
    </div>
  );
};

export default why;