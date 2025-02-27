import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";
import React from "react";

const Address = () => {
  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
        <div className="hidden lg:flex justify-center items-center">
          <Image src="/images/contact/kathmandu.png" height={310} width={680} alt="kathmandu temple" />
        </div>
        <div className={"flex flex-col justify-center gap-3 py-5 "+ dmsansfont}>
          <p className="font-[700] text-4xl leading-[50.4px] text-[#242424] ">
            Address for correspondence
          </p>
          <p className=" font-[700] text-xl leading-7 text-[#1818B3] ">
            Nest Nepal Business Solution Pvt. Ltd.
          </p>
          <p className=" font-[400] text-base leading-5 text-[#394E63]">
            Dhobighat, Lalitpur, Nepal
          </p>
        </div>
      </div>
    </div>
  );
};

export default Address;
