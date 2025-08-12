import Image from "next/image";
import React from "react";
import { dmsansfont } from "../font/dmsans";

const Guarantee = () => {
  return (
    <div className="bg-[#2347EF]">
      <div className="container grid md:grid-cols-6 py-8 gap-6">
        <div className="md:col-span-4 flex flex-col items-start justify-center md:ps-10">
          <h2 className={`${dmsansfont} font-[700] text-[22px] sm:text-[32px] sm:leading-[44px] text-white`}>
            14-day money back guarantee
          </h2>
          <div
            className={`${dmsansfont} font-[400] text-sm sm:text-[16px] text-white mt-2 max-w-[800px] leading-7`}
          >
            Fully explore the features, performance, and assess our customer
            support. If we do not meet your expectations, ask for a refund & we
            will process it promptly with no questions asked.
          </div>
        </div>
        <div className="col-span-2 hidden md:flex items-center justify-center">
          <Image
            src="/images/optimized/home/mb1.png"
            alt="moneyback guarantee"
            width={300}
            height={300}
          />
        </div>
      </div>
    </div>
  );
};

export default Guarantee;
