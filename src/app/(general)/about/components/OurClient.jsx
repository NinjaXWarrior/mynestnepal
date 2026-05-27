

import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const clients = [
  {
    src: "/revamp/clients/gap.png",
    alt: "gap",
  },
  {
    src: "/revamp/clients/golyan.png",
    alt: "golyan",
  },
  {
    src: "/revamp/clients/nron.png",
    alt: "nron",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/can.png",
    alt: "can",
  },
  {
    src: "/revamp/clients/anfa.png",
    alt: "anfa",
  },
  {
    src: "/revamp/clients/ing.png",
    alt: "ing",
    class: "max-w-[125px]",
  },
  {
    src: "/revamp/clients/imsgroup.png",
    alt: "imsgroup",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/government.png",
    alt: "government",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/nagarik.png",
    alt: "nagarik",
  },
  {
    src: "/revamp/clients/dhi.png",
    alt: "dhi",
  },
  {
    src: "/revamp/clients/keystone.png",
    alt: "keystone",
  },
  {
    src: "/revamp/clients/rajdhani.png",
    alt: "rajdhani",
  },
  {
    src: "/revamp/clients/icranepal.png",
    alt: "icranepal",
  },
  {
    src: "/revamp/clients/nimbus.png",
    alt: "nimbus",
  },
  {
    src: "/revamp/clients/bizbazar.png",
    alt: "bizbazar",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/lumbini.png",
    alt: "lumbini",
    class: "max-w-[125px]",
  },
  {
    src: "/revamp/clients/davcollege.png",
    alt: "davcollege",
  },
  {
    src: "/revamp/clients/godawari.png",
    alt: "godawari",
    class: "max-w-[100px]",
  },
  {
    src: "/revamp/clients/skillsewa.png",
    alt: "skillsewa",
    class: "max-w-[100px]",
  },
  {
    src: "/revamp/clients/goreto.png",
    alt: "goreto",
    class: "max-w-[100px]",
  },
  {
    src: "/revamp/clients/ictbyte.png",
    alt: "ictbyte",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/tripturbo.png",
    alt: "tripturbo",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/themenepal.png",
    alt: "themenepal",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/aayulogic.png",
    alt: "aayulogic",
  },
  {
    src: "/revamp/clients/cg.png",
    alt: "choudhary group",
  },
  {
    src: "/revamp/clients/internnepal.png",
    alt: "internnepal",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/raifn.jpg",
    alt: "raifn",
    class: "max-w-[100px]",
  },
  {
    src: "/revamp/clients/imepay.png",
    alt: "imepay",
  },
  {
    src: "/revamp/clients/techmind.png",
    alt: "techmind",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/bhojmandu.png",
    alt: "bhojmandu",
    class: "max-w-[175px]",
  },
  {
    src: "/revamp/clients/codehimalaya.png",
    alt: "codehimalaya",
    class: "max-w-[125px]",
  },
  {
    src: "/revamp/clients/triveni.png",
    alt: "triveni",
    class: "max-w-[125px]",
  },
];

const OurClient = () => {
  return (
    <div className="container mt-15">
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
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 py-8 justify-center items-center w-full">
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