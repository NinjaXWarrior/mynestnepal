import Image from "next/image";
import React from "react";

import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";

const WhatAreAWS = () => {
  return (
    <div className="container my-20">
      <div className="w-full grid grid-cols-12 gap-4 lg:gap-0 items-center justify-center">
        <div className="col-span-12 lg:col-span-4">
          <div
            className={
              "font-[700] text-[22px] sm:text-4xl text-center lg:text-start sm:leading-[44px] md:leading-[48px] max-w-sm" +
              montserratfont
            }
          >
            <h2>
              What are{" "}
              <span className="text-[#F18C46]">AWS Managed Services ?</span>
            </h2>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-1"></div>
        <div
          className={
            "col-span-12 lg:col-span-7 font-[400] text-sm sm:text-[16px] text-[#424B57] leading-[28px] text-center lg:text-start " +
            dmsansfont
          }
        >
          AWS Managed Services is a collection of tools and services related to
          Amazon Web Services, or AWS. The entire point of AWS Managed Services
          is to ensure that businesses large and small are able to make use of
          the features and capabilities offered by AWS in the first place.
        </div>
      </div>
      <div className="mt-20 w-full hidden lg:grid grid-cols-4 gap-8 items-center justify-center relative">
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-[700] relative " +
            poppinsfont
          }
        >
          01
          <div className="absolute w-[14px] h-[14px] bg-[#F68536] rounded-[50%] z-[2]"></div>
        </div>
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-[700] relative " +
            poppinsfont
          }
        >
          02
          <div className="absolute w-[14px] h-[14px] bg-[#F68536] rounded-[50%] z-[2]"></div>
        </div>
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-[700] relative " +
            poppinsfont
          }
        >
          03
          <div className="absolute w-[14px] h-[14px] bg-[#F68536] rounded-[50%] z-[2]"></div>
        </div>
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-[700] relative " +
            poppinsfont
          }
        >
          04
          <div className="absolute w-[14px] h-[14px] bg-[#F68536] rounded-[50%] z-[2]"></div>
        </div>
        <div className="absolute w-[77%] left-[50%] -translate-x-[50%] h-[1px] bg-[#C1C7D0] z-[1]"></div>
      </div>
      <div className="mt-16 lg:mt-8 w-full grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-center justify-center">
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <div>
            <Image
              src="/images/optimized/aws/i7.png"
              width={40}
              height={40}
              alt="Assessment & Planning"
            />
          </div>
          <h3
            className={
              "text-center font-[500] text-lg sm:text-[20px] text-[#242424] " +
              montserratfont
            }
          >
            Assessment & Planning
          </h3>
          <div
            className={
              "text-center font-[300] text-sm sm:text-[16px] text-[#707070] " +
              dmsansfont
            }
          >
            Engage with teams or clients to understand their current processes
            and challenges. Set clear objectives based on their DevOps maturity.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <div>
            <Image
              src="/images/optimized/aws/i8.png"
              width={40}
              height={40}
              alt="Toolchain & Automation"
            />
          </div>
          <h3
            className={
              "text-center font-[500] text-lg sm:text-[20px] text-[#242424] " +
              montserratfont
            }
          >
            Toolchain & Automation
          </h3>
          <div
            className={
              "text-center font-[300] text-sm sm:text-[16px] text-[#707070] " +
              dmsansfont
            }
          >
            Integrate and configure tools for CI/CD, infrastructure automation,
            and monitoring, ensuring a seamless & automated workflow from code
            to deployment.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <div>
            <Image
              src="/images/optimized/aws/i9.png"
              width={40}
              height={40}
              alt="Security & Monitoring"
            />
          </div>
          <h3
            className={
              "text-center font-[500] text-lg sm:text-[20px] text-[#242424] " +
              montserratfont
            }
          >
            Security & Monitoring
          </h3>
          <div
            className={
              "text-center font-[300] text-sm sm:text-[16px] text-[#707070] " +
              dmsansfont
            }
          >
            Engage with teams or clients to understand their current processes
            and challenges. Set clear objectivesbased on their DevOps maturity.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <div>
            <Image
              src="/images/optimized/aws/i7.png"
              width={40}
              height={40}
              alt="Training & Support"
            />
          </div>
          <h3
            className={
              "text-center font-[500] text-lg sm:text-[20px] text-[#242424] " +
              montserratfont
            }
          >
            Training & Support
          </h3>
          <div
            className={
              "text-center font-[300] text-sm sm:text-[16px] text-[#707070] " +
              dmsansfont
            }
          >
            Integrate a variety of resources ranging from documentation and
            certifications to community support, professional training programs,
            and support plans.
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatAreAWS;
