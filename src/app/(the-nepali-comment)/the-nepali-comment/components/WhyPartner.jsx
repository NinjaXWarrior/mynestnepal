import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const WhyPartner = () => {
  return (
    <div className="container my-12">
      <div className="flex flex-col justify-center items-center pb-12 ">
        <p
          className={
            "font-[700] text-3xl md:text-4xl lg:text-[40px] leading-[130%] text-[#303030] text-center " +
            montserratfont
          }
        >
          Why partner with Nest Nepal?
        </p>
        <p
          className={
            "max-w-[778px] font-[400] text-sm md:text-base text-[#222222] leading-[150%] pt-4 text-center " +
            poppinsfont
          }
        >
          Having an academic background in Information Technology, Mr. Dipesh
          knows that we’re one of the best software and cloud service providers
          in Nepal, being one of 15,000 customers satisfied with our services.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
        <div className="bg-gradient-to-b from-[#ECF1FF] to-white shadow-[0px_14px_21px_0px_#00000014;] rounded-2xl space-y-1 p-6 text-center flex flex-col">
          <div className="flex justify-end pr-8">
            <span>
              <Image
                src="/images/optimized/nepali-comments/why1.png"
                width={36}
                height={36}
                alt=""
              />
            </span>
          </div>
          <h2
            className={
              "font-[800] text-[70px] text-[#303030] leading-[100%] " +
              montserratfont
            }
          >
            15K+
          </h2>
          <p
            className={
              "font-[600] text-3xl leading-[100%] pt-3 pb-4 " + poppinsfont
            }
          >
            Trusted Customers
          </p>
          <p
            className={
              "font-[400] text-base text-[#222222] leading-[150%] " +
              poppinsfont
            }
          >
            Track your leads & automate your workflows.
          </p>
        </div>

        <div className="bg-gradient-to-b from-[#FFFFEC] to-white shadow-[0px_14px_21px_0px_#00000014;] rounded-2xl space-y-1 p-6 text-center flex flex-col">
          <div className="flex justify-end pr-8">
            <span>
              <Image
                src="/images/optimized/nepali-comments/why2.png"
                width={36}
                height={36}
                alt=""
              />
            </span>
          </div>
          <h2
            className={
              "font-[800] text-[70px] text-[#303030] leading-[100%] " +
              montserratfont
            }
          >
            39.9%
          </h2>
          <p
            className={
              "font-[600] text-3xl leading-[100%] pt-3 pb-4 " + poppinsfont
            }
          >
            Cost savings
          </p>
          <p
            className={
              "font-[400] text-base text-[#222222] leading-[150%] " +
              poppinsfont
            }
          >
            Track your leads & automate your workflows.
          </p>
        </div>

        <div className="bg-gradient-to-b from-[#ECFFF2] to-white shadow-[0px_14px_21px_0px_#00000014;] rounded-2xl space-y-1 p-6 text-center flex flex-col">
          <div className="flex justify-end pr-8">
            <span>
              <Image
                src="/images/optimized/nepali-comments/why3.png"
                width={36}
                height={36}
                alt=""
              />
            </span>
          </div>
          <h2
            className={
              "font-[800] text-[70px] text-[#303030] leading-[100%] " +
              montserratfont
            }
          >
            4.5
          </h2>
          <p
            className={
              "font-[600] text-3xl leading-[100%] pt-3 pb-4 flex justify-center items-center gap-2 " +
              poppinsfont
            }
          >
            <Image
              src="/images/optimized/nepali-comments/why31.png"
              width={28}
              height={28}
              alt=""
            />
            Trustpilot
          </p>
          <div className="flex justify-center items-center pb-4 ">
            <Image
              src="/images/optimized/nepali-comments/whyrate.png"
              width={190}
              height={35}
              alt=""
            />
          </div>

          <p
            className={
              "font-[400] text-base text-[#222222] leading-[150%] " +
              poppinsfont
            }
          >
            <span className="font-[700]">10,461</span> reviews
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhyPartner;
