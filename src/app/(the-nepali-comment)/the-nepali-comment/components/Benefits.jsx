import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const Benefits = () => {
  return (
    <div className="container py-12">
      <div className={"font-[700] text-[30px] md:text-[40px] leading-[130%] text-[#303030] text-center pb-12 "+ montserratfont}>
        Benefits of Choosing Nest Nepal
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-[#FFF9E0] flex flex-col items-center justify-between p-6 rounded-xl relative">
          <p className={"font-[700] text-xl leading-8 text-[#A57D1F] "+ poppinsfont}>
            24/7 Expert Support
          </p>
          <div className="absolute -left-0 top-14">
            <Image
              src="/images/optimized/nepali-comments/benifit1.png"
              alt="1"
              width={1000}
              height={656}
            />
          </div>
          <p className={"font-[500] text-base leading-[100%] text-[#A57D1F] "+ dmsansfont}>
            Live chat, ticket, and phone support available at any time
          </p>
        </div>
        <div className=" grid grid-rows-2 gap-6">
          <div className="bg-[#F5F4FF] flex flex-col justify-center items-center px-4 py-6 rounded-xl ">
            <p className={"font-[700] text-xl leading-8 text-[#574EAC] "+ poppinsfont}>
              Multiple Data Centers
            </p>
            <div className="py-6">
              <Image
                src="/images/optimized/nepali-comments/benifit2.png"
                alt="1"
                width={369}
                height={225}
              />
            </div>
            <p className={"font-[500] text-base leading-[100%] text-[#574EAC] "+ dmsansfont}>
              Host your website from various locations including Nepal, India,
              Germany, USA, etc.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#FFE4E4] flex flex-col px-4 py-6 rounded-xl relative">
              <div className="absolute right-14 top-14">
                <Image
                  src="/images/optimized/nepali-comments/comma.png"
                  alt="comma"
                  width={13}
                  height={13}
                />
              </div>
              <p className={"font-[700] text-xl leading-8 text-[#A22C1C] "+ poppinsfont}>
                Custom Software Development
              </p>
              <p className={"font-[500] text-base leading-6 text-[#A22C1C] py-4 "+ dmsansfont}>
                Tailored software solutions to ensure efficiency for your
                business.
              </p>
              <div className="">
                <Image
                  src="/images/optimized/nepali-comments/benifit3.png"
                  alt="1"
                  width={288}
                  height={181}
                />
              </div>
            </div>
            <div className="bg-[#E5EDFF] flex flex-col justify-end px-4 py-6 rounded-xl relative">
              <div className="absolute right-9 -top-[50px]">
                <Image
                  src="/images/optimized/nepali-comments/benifit4.png"
                  alt="1"
                  width={252}
                  height={342}
                />
              </div>
              <p className={"font-[700] text-xl leading-8 text-[#1E469A] "+ poppinsfont}>
                Web Hosting Solutions
              </p>
              <p className={"font-[500] text-base leading-6 text-[#1E469A] py-2 "+ dmsansfont}>
                Secure, high-performance cloud hosting with scalability and
                reliability.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
