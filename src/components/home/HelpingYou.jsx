import Image from "next/image";
import React from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";

const HelpingYou = () => {
  return (
    <div className="container w-full my-24">
      <div className="flex flex-row flex-wrap w-full items-center justify-center">
        <div className="basis-full md:basis-1/2">
          <h3
            className={
              "font-[700] text-[40px] text-center md:text-start " +
              sourceserifprofont
            }
          >
            Expert help for Beginners, pros and just about anyone.
          </h3>
          <div className="font-[500] mt-4 text-center md:text-start text-md md:text-lg">
            Put your money to work, with our affordable promised web hosting
            features and pricing we make sure each people visit Nest Nepal to
            start their website.
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 mt-8">
            <div className="bg-[#F5F5F5] rounded-[12px] p-5 me-4 flex flex-col items-center justify-center">
              <Image
                src="/images/optimized/home/i1.png"
                alt="Nest Nepal provides 24/7 support"
                width={32}
                height={32}
              />
              <div
                className={
                  "text-[14px] text-center font-[600] mt-4 " + poppinsfont
                }
              >
                24/7 Support
              </div>
              <div
                className={
                  "text-[14px] text-center font-[400] mt-4 " + poppinsfont
                }
              >
                Every Nest Nepal account comes with a free 24/7 chat and a phone
                support.
              </div>
            </div>
            <div className="bg-[#F5F5F5] rounded-[12px] p-5 me-4 flex flex-col items-center justify-center">
              <Image
                src="/images/optimized/home/i2.png"
                alt="Nest Nepal provides expert guidance"
                width={32}
                height={32}
              />
              <div
                className={
                  "text-[14px] text-center font-[600] mt-4 " + poppinsfont
                }
              >
                Expert Guidance
              </div>
              <div
                className={
                  "text-[14px] text-center font-[400] mt-4 " + poppinsfont
                }
              >
                Launch your business effortlessly with Nest Nepal's
                beginner-friendly support
              </div>
            </div>
            <div className="bg-[#F5F5F5] rounded-[12px] p-5 me-4 flex flex-col items-center justify-center mt-6 md:mt-0">
              <Image
                src="/images/optimized/home/i3.png"
                alt="Nest Nepal provides beyond limits resources and services"
                width={32}
                height={32}
              />
              <div
                className={
                  "text-[14px] text-center font-[600] mt-4 " + poppinsfont
                }
              >
                Beyond Limits
              </div>
              <div
                className={
                  "text-[14px] text-center font-[400] mt-4 " + poppinsfont
                }
              >
                Unlimited Domains, SSD Storage, Band- width & Deployment
                Support.
              </div>
            </div>
          </div>
        </div>
        <div className="basis-full md:basis-1/2 w-full flex justify-end">
          <Image
            src="/images/optimized/home/help.png"
            alt="host website in nepal with nest nepal"
            width={600}
            height={600}
          />
        </div>
      </div>
    </div>
  );
};

export default HelpingYou;
