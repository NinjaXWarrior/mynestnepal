import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import React from "react";

const OtherSimilar = () => {
  return (
    <div className="my-12">
      <div className="container">
        <div className="bg-[#F5F5F5] rounded-[24px] p-10 md:mx-8 flex flex-row flex-wrap md:flex-nowrap gap-8">
          <div className="basis-full md:basis-3/12">
            <div
              className={
                "text-[#1D2A3B] font-[600] text-[24px] " + sourceserifprofont
              }
            >
              Who needs Best VPS Hosting in Nepal ?
            </div>
            <div
              className={
                "text-[16px] leading-7 font-[400] mt-4 " + montserratfont
              }
            >
              Businesses and individuals seeking optimal performance,
              reliability, and security for their online ventures can benefit
              from the best VPS in Nepal offered by our hosting services.
            </div>
            <div
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Learn More
              <MoveUpRight />
            </div>
          </div>
          <div className="basis-full md:basis-3/12">
            <div>
              <Image
                src="/images/nepal-vps/ot1.png"
                width={500}
                height={500}
                alt="microsoft-365"
              />
            </div>
            <div
              className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}
            >
              Big or Small, We understand it's your Passion.
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              For ecommerce stores, this flexibility & Speed is a must, as it
              allows you to cope with traffic spikes and increased pressure.
            </div>
            <div
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </div>
          </div>
          <div className="basis-full md:basis-3/12">
            <div>
              <Image
                src="/images/nepal-vps/ot2.png"
                width={500}
                height={500}
                alt="zoho"
              />
            </div>
            <div
              className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}
            >
              It's Made perfectly for System admins like you.
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              If you're a System administrator who is Managing your Business's
              Online Presence, Nepal Based VPS Hosting
            </div>
            <div
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </div>
          </div>
          <div className="basis-full md:basis-3/12">
            <div>
              <Image
                src="/images/nepal-vps/ot3.png"
                width={500}
                height={500}
                alt="zoho"
              />
            </div>
            <div
              className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}
            >
              Experience Ultra-Low Latency with Our Game Servers.
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              If you're a Gamer Planning to Game in your Own Server then Nepal
              Based Server would be the Perfect Choice.
            </div>
            <div
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherSimilar;
