import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";
import React from "react";

const Address = () => {
  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
        <div className="hidden lg:flex justify-center items-center">
          <Image
            src="/images/optimized/contact/kathmandu.png"
            height={310}
            width={680}
            alt="kathmandu temple"
          />
        </div>
        <div
          className={
            "flex flex-col justify-center gap-2 sm:gap-3 py-5 " + dmsansfont
          }
        >
          <h2 className="font-[700] text-3xl sm:text-4xl sm:leading-[44px] md:leading-[50.4px] text-[#242424] ">
            Address for correspondence
          </h2>
          <h3 className="font-[700] text-base sm:text-xl leading-7 text-[#1818B3] ">
            Nest Nepal Business Solution Pvt. Ltd.
          </h3>
          <h4 className="font-[400] text-base leading-5 text-[#394E63]">
            Dhobighat, Lalitpur, Nepal
          </h4>
        </div>
      </div>
    </div>
  );
};

export default Address;
