

import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const clients = [
  {
    src: "/images/optimized/clients/gap.png",
    alt: "gap",
  },
  {
    src: "/images/optimized/clients/golyan.png",
    alt: "golyan",
  },
  {
    src: "/images/optimized/clients/nron.png",
    alt: "nron",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/can.png",
    alt: "can",
  },
  {
    src: "/images/optimized/clients/anfa.png",
    alt: "anfa",
  },
  {
    src: "/images/optimized/clients/ing.png",
    alt: "ing",
    class: "max-w-[125px]",
  },
  {
    src: "/images/optimized/clients/imsgroup.png",
    alt: "imsgroup",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/government.png",
    alt: "government",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/nagarik.png",
    alt: "nagarik",
  },
  {
    src: "/images/optimized/clients/dhi.png",
    alt: "dhi",
  },
  {
    src: "/images/optimized/clients/keystone.png",
    alt: "keystone",
  },
  {
    src: "/images/optimized/clients/rajdhani.png",
    alt: "rajdhani",
  },
  {
    src: "/images/optimized/clients/icranepal.png",
    alt: "icranepal",
  },
  {
    src: "/images/optimized/clients/nimbus.png",
    alt: "nimbus",
  },
  {
    src: "/images/optimized/clients/bizbazar.png",
    alt: "bizbazar",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/lumbini.png",
    alt: "lumbini",
    class: "max-w-[125px]",
  },
  {
    src: "/images/optimized/clients/davcollege.png",
    alt: "davcollege",
  },
  {
    src: "/images/optimized/clients/godawari.png",
    alt: "godawari",
    class: "max-w-[100px]",
  },
  {
    src: "/images/optimized/clients/skillsewa.png",
    alt: "skillsewa",
    class: "max-w-[100px]",
  },
  {
    src: "/images/optimized/clients/goreto.png",
    alt: "goreto",
    class: "max-w-[100px]",
  },
  {
    src: "/images/optimized/clients/ictbyte.png",
    alt: "ictbyte",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/tripturbo.png",
    alt: "tripturbo",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/themenepal.png",
    alt: "themenepal",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/aayulogic.png",
    alt: "aayulogic",
  },
  {
    src: "/images/optimized/clients/cg.png",
    alt: "choudhary group",
  },
  {
    src: "/images/optimized/clients/internnepal.png",
    alt: "internnepal",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/raifn.jpg",
    alt: "raifn",
    class: "max-w-[100px]",
  },
  {
    src: "/images/optimized/clients/imepay.png",
    alt: "imepay",
  },
  {
    src: "/images/optimized/clients/techmind.png",
    alt: "techmind",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/bhojmandu.png",
    alt: "bhojmandu",
    class: "max-w-[175px]",
  },
  {
    src: "/images/optimized/clients/codehimalaya.png",
    alt: "codehimalaya",
    class: "max-w-[125px]",
  },
  {
    src: "/images/optimized/clients/triveni.png",
    alt: "triveni",
    class: "max-w-[125px]",
  },
];

const OurClient = () => {
  return (
    <div className="container ">
      <div className="flex flex-col items-center justify-center">
        <h2
          className={
            "font-bold text-[28px] sm:text-4xl  lg:text-[44px] leading-[44px] md:leading-[65px] text-center text-[#393939] "
          }
        >
          Our Client
        </h2>
        <h3
          className={
            "font-normal text-sm sm:text-base lg:text-[18px] leading-6 sm:leading-7 tracking-wide text-center text-[#393939] pb-16 pt-2 sm:pt-4 max-w-[600px] "
          }
        >
          Get to know the remarkable clients who inspire us and discover how
          their collaboration and trust drive our company forward.
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 p-8 justify-center items-center w-full">
          {clients?.map((client, index) => (
            <div
              key={index}
              className="flex justify-center group hover:shadow-lg items-center  sm:shadow h-[150px] w-full rounded-lg overflow-hidden"
            >
              <div
                className={cn(
                  "max-w-[150px] h-[130px] w-full relative",
                  client.class
                )}
              >
                <Image
                  src={client.src}
                  alt={client.alt}
                  fill
                  objectFit="contain"
                  className="group-hover:scale-105 transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurClient;