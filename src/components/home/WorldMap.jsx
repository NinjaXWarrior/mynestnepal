import Image from "next/image";
import React from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";

const WorldMap = () => {
  return (
    <div className="w-full">
      <div className="container py-12 flex items-center justify-center w-full flex-col">
        <div>
          <div className="flex w-full items-center justify-center">
            <div
              className={
                "text-[#1818B3] px-2 py-1 mt-5 rounded-lg border border-[#1818b3] w-fit " +
                poppinsfont
              }
            >
              Global Reach, Nest Reliability
            </div>
          </div>
          <h2
            className={
              "font-[700] text-[#393939] text-4xl md:text-5xl text-center mt-3 " +
              sourceserifprofont
            }
          >
            Explore Our Global Network of{" "}
            <span className="text-primaryBlue">Data</span> Centers.
          </h2>
          {/* <div
            className={
              "font-[500] text-[#424B57] text-center mt-4 max-w-[1000px] " +
              poppinsfont
            }
          >
            Experience superior performance and reliability worldwide with our
            strategically located data centers in key global hubs, ensuring
            optimal service delivery and resilience for your hosting needs.
          </div> */}
        </div>
        <div className="mt-14">
          <Image
            src="/images/home/world.svg"
            width={1000}
            height={518}
            alt="World Map"
            className="h-full w-full max-h-[518px] max-w-[1000px] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default WorldMap;
