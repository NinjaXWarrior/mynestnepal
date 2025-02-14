import Image from "next/image";
import React from "react";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

const WhatWeDo = () => {
  return (
    <div
      id="benefits"
      className="container mt-24 flex flex-col items-center justify-center"
    >
      <div
        className={
          "font-[700] text-4xl text-center flex items-center justify-center gap-3 flex-wrap " +
          sourceserifprofont
        }
      >
        Benefits of
        <Image
          src="/images/gcc/glogo.png"
          width={120}
          height={120}
          alt="Google Cloud"
        />
        <span className="text-[#1A73E8]">Cloud</span> Console Services.
      </div>
      <div
        className={
          "mt-4 text-center max-w-[1000px] text-[#424B57] " + poppinsfont
        }
      >
        Elevate Your Business with Innovation, Collaboration, and Proven
        Expertise
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mt-12">
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/gcc/i5.png"
                width={60}
                height={60}
                alt="Innovation Hub"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <div
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] max-w-[50px] " +
                  poppinsfont
                }
              >
                Innovation Hub
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Access advanced technology and innovations through our Google Cloud
            Console partnership.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/gcc/i6.png"
                width={60}
                height={60}
                alt="Customized Solutions"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <div
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] max-w-[50px] " +
                  poppinsfont
                }
              >
                Customized Solutions
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Industry-specific expertise for customized solutions, addressing the
            unique needs of your business.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/gcc/i7.png"
                width={60}
                height={60}
                alt="Data-Driven Decisions"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <div
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] max-w-[150px] " +
                  poppinsfont
                }
              >
                Data-Driven Decisions
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Utilize cutting-edge analytics for actionable insights, enabling
            informed and strategic decisions.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/gcc/i8.png"
                width={60}
                height={60}
                alt="AI & ML Integration"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <div
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] max-w-[100px] " +
                  poppinsfont
                }
              >
                AI & ML Integration
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Stay ahead in the digital landscape by incorporating machine
            learning and AI into your business processes.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/gcc/i9.png"
                width={60}
                height={60}
                alt="Global Infrastructure"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <div
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] max-w-[50px] " +
                  poppinsfont
                }
              >
                Global Infrastructure
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Benefit your business from scalable global infrastructure, offering
            easy access to services worldwide.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
              <Image
                src="/images/gcc/i10.png"
                width={60}
                height={60}
                alt="Robust Security"
              />
            </div>
            <div className="flex flex-col items-start justify-center">
              <div
                className={
                  "text-[#393939] font-[500] text-[22px] leading-[24px] max-w-[50px] " +
                  poppinsfont
                }
              >
                Robust Security
              </div>
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Implement enterprise-grade security measures, ensuring the
            protection and compliance of sensitive data.
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;
