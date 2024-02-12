"use client";

import { poppinsfont } from "@/components/font/poppins";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React from "react";
import { useEffect } from "react";

const AWSFeatures = () => {
  const useEffectTriggered = React.useRef(false);

  useEffect(() => {
    if (!useEffectTriggered.current) {
      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.create({
        trigger: ".aws-features",
        start: "top top",
        end: "bottom bottom",
        pin: ".aws-features ",
        pinSpacing: false,
        scrub: true,
      });

      useEffectTriggered.current = true;
    }
  }, []);

  return (
    <div className="container my-32 aws-features">
      <div
        className={
          "font-[500] text-[#393939] text-[36px] leading-[54px]" + poppinsfont
        }
      >
        Elevate your enterprise with scalable, enterprise-grade AWS managed
        services designed for sustained growth.
      </div>
      <div className="flex mt-12">
        <div className="aws-status-container w-1/2 ">
          <div className="h-max flex flex-col items-start justify-center gap-8">
            <div
              className={
                "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                poppinsfont
              }
            >
              <div className="w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"></div>
              Innovative AWS Solutions
            </div>
            <div
              className={
                "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                poppinsfont
              }
            >
              <div className="w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"></div>
              Expert AWS-Certified Professionals
            </div>
            <div
              className={
                "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                poppinsfont
              }
            >
              <div className="w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"></div>
              Scalability and Efficiency
            </div>
            <div
              className={
                "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                poppinsfont
              }
            >
              <div className="w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"></div>
              Strategic Collaboration with AWS
            </div>
            <div
              className={
                "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                poppinsfont
              }
            >
              <div className="w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"></div>
              Client-Centric Approach
            </div>
          </div>
        </div>
        <div className="w-1/2">
          <div className="h-screen flex items-center justify-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
            illum, adipisci quibusdam doloribus quo pariatur iusto molestiae
            nulla repellat ut laudantium corrupti labore, eligendi, enim
            praesentium nesciunt commodi ipsa eius?
          </div>
          <div className="h-screen flex items-center justify-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
            illum, adipisci quibusdam doloribus quo pariatur iusto molestiae
            nulla repellat ut laudantium corrupti labore, eligendi, enim
            praesentium nesciunt commodi ipsa eius?
          </div>
          <div className="h-screen flex items-center justify-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
            illum, adipisci quibusdam doloribus quo pariatur iusto molestiae
            nulla repellat ut laudantium corrupti labore, eligendi, enim
            praesentium nesciunt commodi ipsa eius?
          </div>
          <div className="h-screen flex items-center justify-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
            illum, adipisci quibusdam doloribus quo pariatur iusto molestiae
            nulla repellat ut laudantium corrupti labore, eligendi, enim
            praesentium nesciunt commodi ipsa eius?
          </div>
        </div>
      </div>
    </div>
  );
};

export default AWSFeatures;
