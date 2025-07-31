import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Image from "next/image";
import React from "react";

const Related = () => {
  return (
    <div className="container flex flex-col-reverse md:flex-col my-12">
      <div className="flex flex-col md:flex-row justify-between md:items-center">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:!leading-[130%] text-[#12141D] max-w-[850px] pt-3 sm:pt-0 " +
            montserratfont
          }
        >
          Buy Microsoft 365 in Nepal—Plans for Business & Enterprise{" "}
        </h2>
        <div className="my-5 flex">
          <Button
            href="/microsoft-office-365"
            aria-label="Navigate to Microsoft 365"
            className="bg-gradient-to-r from-[#7171F8] to-[#233EDD] text-white"
          >
            Go to Microsoft Office 365{" "}
          </Button>
        </div>
      </div>
      <div className="flex justify-center items-center">
        <Image
          src={"/images/optimized/microsoft-partner/related.svg"}
          alt="Microsoft"
          width={390}
          height={455}
          className="h-full w-full"
        />
      </div>
    </div>
  );
};

export default Related;
