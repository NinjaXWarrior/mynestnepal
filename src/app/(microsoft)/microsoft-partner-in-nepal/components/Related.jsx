import Button from "@/components/reusables/Button";
import HoverButton from "@/components/ui/HoverButton";
import Image from "next/image";
import React from "react";

const Related = () => {
  return (
    <div className="container flex flex-col-reverse md:flex-col my-8 md:my-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <h2
          className={
            "font-bold text-[#12141D] max-w-[850px] pt-3 sm:pt-0 " +
            /* Responsive Font Sizes */
            "text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] " +
            /* Responsive Line Heights (Tighter as text grows) */
            "!leading-[135%] sm:!leading-[130%] md:!leading-[125%] lg:!leading-[120%]"
          }
        >
          Buy Microsoft 365 in Nepal Plans for Business & Enterprise{" "}
        </h2>

        {/* Button wrapper */}
        <div className="my-2 flex shrink-0">
          <HoverButton
            href="/microsoft-office-365"
            aria-label="Navigate to Microsoft 365"
            className="whitespace-nowrap bg-linear-to-r from-[#7171F8] to-[#233EDD] text-white 
                       text-xs sm:text-sm md:text-base 
                       px-4 py-2.5 sm:px-5 sm:py-3 md:px-6 md:py-3.5 
                       rounded-lg font-medium transition-all"
          >
            Go to Microsoft Office 365{" "}
          </HoverButton>
        </div>
      </div>
      <div className="flex justify-center items-center">
        <Image
          src={"/revamp/microsoft/related.svg"}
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
