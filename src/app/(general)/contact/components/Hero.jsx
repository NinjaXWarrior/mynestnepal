import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <div
      class={
        "text-3xl md:text-5xl font-[600] text-[#E3E3E3] bg-[#1818B3] flex items-center justify-center flex-col text-center py-10 md:py-[84px] bg-[url(/images/other/journeybg.png)] bg-bottom bg-no-repeat bg-contain " +
        poppinsfont
      }
    >
      <div className="container">
        We’d love to hear from you
        <div
          className={
            "font-[400] text-[16px] mt-6 pb-4 leading-6 text-[#E3E3E3] " +
            poppinsfont
          }
        >
          Looking for support? We’re here to help?
          <br /> Get in touch if you have technical, account, or billing
          questions.
        </div>
      </div>
    </div>
  );
}

export default Hero;
