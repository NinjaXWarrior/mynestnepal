"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

function Hero() {
  return (
    <div className="grid md:grid-cols-2 gap-6 my-3">
      <div className="bg-gradient-to-r from-[#1818B3] to-[#1565D8] rounded-tr-xl rounded-br-xl hidden md:flex items-center justify-center pt-8 pb-4">
        <Image
          src="/images/optimized/contact/chero.png"
          width={600}
          height={600}
        />
      </div>
      <div className="h-full flex flex-col items-start justify-center container">
        <h1
          className={cn(
            "text-[#123455] font-[700] sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:leading-[44px] md:leading-[50px] lg:leading-[56px] max-w-2xl",
            montserratfont
          )}
        >
          Round-the-Clock Assistance, Just For You!
        </h1>
        <div
          className={cn(
            "text-[#183B56] text-sm sm:text-lg max-w-2xl mt-3 sm:mt-6",
            dmsansfont
          )}
        >
          Empower your business with cutting-edge web hosting and cloud services
          designed to scale with your needs.
        </div>
        <div
          className={cn(
            "mt-8 grid md:grid-cols-2 gap-4 sm:gap-8 md:gap-x-10 md:gap-y-8"
          )}
        >
          <div className="flex items-center justify-start gap-3">
            <div>
              <Image
                src={"/images/optimized/contact/ci5.png"}
                width={40}
                height={40}
              />
            </div>
            <div
              className={cn(
                "flex flex-col items-start justify-center gap-0.5",
                dmsansfont
              )}
            >
              <div className="text-[#183B56] font-bold">
                Seamless Onboarding
              </div>
              <div className="text-[#5A7184] text-sm">Easy Service Setup</div>
            </div>
          </div>
          <div className="flex items-center justify-start gap-3">
            <div>
              <Image
                src={"/images/optimized/contact/ci6.png"}
                width={40}
                height={40}
              />
            </div>
            <div
              className={cn(
                "flex flex-col items-start justify-center gap-0.5",
                dmsansfont
              )}
            >
              <div className="text-[#183B56] font-bold">
                Dedicated Account Assistance
              </div>
              <div className="text-[#5A7184] text-sm">From Setup to Launch</div>
            </div>
          </div>
          <div className="flex items-center justify-start gap-3">
            <div>
              <Image
                src={"/images/optimized/contact/ci2.png"}
                width={40}
                height={40}
              />
            </div>
            <div
              className={cn(
                "flex flex-col items-start justify-center gap-0.5",
                dmsansfont
              )}
            >
              <div className="text-[#183B56] font-bold">Business Inquiries</div>
              <div className="text-[#5A7184] text-sm">Get in Touch with Us</div>
            </div>
          </div>
          <div className="flex items-center justify-start gap-3">
            <div>
              <Image
                src={"/images/optimized/contact/ci3.png"}
                width={40}
                height={40}
              />
            </div>
            <div
              className={cn(
                "flex flex-col items-start justify-center gap-0.5",
                dmsansfont
              )}
            >
              <div className="text-[#183B56] font-bold">Support Team</div>
              <div className="text-[#5A7184] text-sm">24/7 Expert Support</div>
            </div>
          </div>
        </div>
        <div className="mt-8">
          {/* <button
            onClick={() => {
              window?.$chatwoot.toggle();
            }}
            className={
              "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
              dmsansfont
            }
          >
            Contact Support
          </button> */}
          <Button
            onClick={() => {
              window?.$chatwoot.toggle();
            }}
            className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
          >
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
