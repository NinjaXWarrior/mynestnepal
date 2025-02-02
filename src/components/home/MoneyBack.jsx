import Image from "next/image";
import React from "react";
import { dmsansfont } from "../font/dmsans";

const MoneyBack = () => {
  return (
    <div className="bg-[#1818B3]">
      <div className="container grid grid-cols-6 py-8 gap-6">
        <div className="col-span-4 flex flex-col items-start justify-center ps-10">
          <div className={`${dmsansfont} font-[700] text-[32px] text-white`}>
            14-day money back guarantee
          </div>
          <div
            className={`${dmsansfont} font-[400] text-[16px] text-white mt-2 max-w-[800px] leading-7`}
          >
            Fully explore the features, performance, and assess our customer
            support. If we do not meet your expectations, ask for a refund & we
            will process it promptly with no questions asked.
          </div>
        </div>
        <div className="col-span-2 flex items-center justify-center">
          <Image
            src="/images/home/mb1.png"
            alt="moneyback"
            width={300}
            height={300}
          />
        </div>
      </div>
    </div>
  );
};

export default MoneyBack;
