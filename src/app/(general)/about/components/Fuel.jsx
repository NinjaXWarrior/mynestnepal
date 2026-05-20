import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";
import React from "react";

const Fuel = () => {
  return (
    <div className="container mt-12 lg:mt-0 mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 bg-[#ECF3FF] rounded-xl">
        <div className="hidden lg:flex justify-center items-center">
          <Image
            src="/images/optimized/about/fuel.png"
            alt="fuel"
            width={485}
            height={485}
          />
        </div>
        <div className="flex flex-col justify-center p-6 lg:p-0">
          <h2 className={"font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-5xl sm:leading-[44px] lg:leading-[59px] max-w-[611px] text-[#2F2F2F] " + montserratfont}>
            Fueling Your Vision in the Digital Age
          </h2>
          <p className={"font-medium text-sm sm:text-base leading-6 text-[#282828] pt-4 max-w-[580px] " + dmsansfont}>
            Since 2020, Nest Nepal has been revolutionizing the digital sphere
            in Nepal with unmatched performance, reliability, and 24/7 support.{" "}
            <br />
            We believe in authenticity, transparency, and powering digital
            dreams through real connections.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Fuel;
