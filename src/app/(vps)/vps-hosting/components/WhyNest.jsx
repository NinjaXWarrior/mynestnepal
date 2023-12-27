import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Image from "next/image";
import React from "react";

const WhyNest = () => {
  return (
    <div className="container w-full flex flex-col mb-24 mt-16" id="whynest">
      <div className="flex flex-col items-center justify-center">
        <div
          className={
            "text-4xl text-center lg:text-5xl font-bold " + sourceserifprofont
          }
        >
          What makes <span className="text-[#1D4191]">Nest Nepal ?</span> The #1
          Cloud host ?
        </div>
      </div>
      <div className="w-full flex items-center justify-center">
        <div className="grid auto-rows-fr grid-cols-1 md:grid-cols-3 gap-16 mt-16 w-full">
          <div className="bg-[#F5F5F5] rounded-[30px] p-10">
            <Image width={100} height={100} src="/images/nepal-vps/i1.png" />
            <div
              className={"text-black text-3xl font-[600] mt-5 " + poppinsfont}
            >
              Root Access
            </div>
            <div
              className={
                "text-black text-xl font-[400] mt-4 max-w-[300px] " +
                poppinsfont
              }
            >
              You get full root access with SSH keys for total control as well
              as command line for flexibility and power.
            </div>
          </div>
          <div className="bg-[#F5F5F5] rounded-[30px] p-10">
            <Image width={100} height={100} src="/images/nepal-vps/i2.png" />
            <div
              className={"text-black text-3xl font-[600] mt-5 " + poppinsfont}
            >
              Security
            </div>
            <div
              className={
                "text-black text-xl font-[400] mt-4 max-w-[300px] " +
                poppinsfont
              }
            >
              Enjoy ‘round-the-clock network monitoring with advanced DDoS
              protection along a Free Dedicated IP
            </div>
          </div>
          <div className="bg-[#F5F5F5] rounded-[30px] p-10">
            <Image width={100} height={100} src="/images/nepal-vps/i3.png" />
            <div
              className={"text-black text-3xl font-[600] mt-5 " + poppinsfont}
            >
              Easy Admin
            </div>
            <div
              className={
                "text-black text-xl font-[400] mt-4 max-w-[300px] " +
                poppinsfont
              }
            >
              Create unlimited hosting accounts with optional cPanel/WHM +
              Installation or Plesk Obsidian Web Host Edition
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyNest;
