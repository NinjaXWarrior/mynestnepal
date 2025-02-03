import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";
import React from "react";

function guarantee() {
  return (
    <div className="bg-[#2447E7] my-16">
      <div className="grid grid-cols-1 md:grid-cols-[70%_30%] py-8 container">
        <div
          className={
            "flex flex-col justify-center container gap-6 text-white " +
            dmsansfont
          }
        >
          <h1 className="text-4xl font-bold">14-day money back guarantee</h1>
          <p className="leading-6 md:max-w-3xl">
            Fully explore the features, performance, and assess our customer
            support. If we do not meet your expectations, ask for a refund & we
            will process it promptly with no questions asked.
          </p>
        </div>
        <div className="h-[230px] w-[275px] hidden lg:flex">
          <Image
            width={275}
            height={229}
            src="/images/cloud-hosting/azure/gurarantee.png"
            alt="guarantee"
          />
        </div>
      </div>
    </div>
  );
}

export default guarantee;
