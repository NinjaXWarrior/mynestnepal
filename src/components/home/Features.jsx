import React from "react";
import { dmsansfont } from "../font/dmsans";
import { poppinsfont } from "../font/poppins";
import Image from "next/image";

const Features = () => {
  return (
    <div className="bg-[#F5F8FF] w-full mt-20">
      <div className="container grid grid-cols-3 divide-x-2 py-6">
        <div className="flex flex-col items-center justify-center px-4">
          <div>
            <Image
              src="/images/optimized/home/f1.png"
              alt="feature1"
              width={45}
              height={45}
            />
          </div>
          <div
            className={`${dmsansfont} text-[#1818B3] font-[700] text-[18px] mt-3`}
          >
            Sales Chat
          </div>
          <div
            className={`${dmsansfont} text-[14px] font-[500] text-[#393939] mt-1`}
          >
            Instant response
          </div>
        </div>
        <div className="flex flex-col items-center justify-center px-4">
          <div>
            <Image
              src="/images/optimized/home/f2.png"
              alt="feature1"
              width={45}
              height={45}
            />
          </div>
          <div
            className={`${dmsansfont} text-[#1818B3] font-[700] text-[18px] mt-3`}
          >
            Email
          </div>
          <div
            className={`${dmsansfont} text-[14px] font-[500] text-[#393939] mt-1`}
          >
            sales@nestnepal.com
          </div>
        </div>
        <div className="flex flex-col items-center justify-center px-4">
          <div>
            <Image
              src="/images/optimized/home/f3.png"
              alt="feature1"
              width={45}
              height={45}
            />
          </div>
          <div
            className={`${dmsansfont} text-[#1818B3] font-[700] text-[18px] mt-3 max-w-[200px] text-center`}
          >
            Click here for a custom solution
          </div>
          {/* <div
            className={`${dmsansfont} text-[14px] font-[500] text-[#393939] mt-1`}
          >
            Instant response
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Features;
