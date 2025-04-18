"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";

const UltimateSolution = () => {
  const marqueeRef1 = useRef(null);
  const marqueeRef2 = useRef(null);

  useEffect(() => {
    gsap.to(marqueeRef1.current, {
      xPercent: -100,
      repeat: -1, // Infinite loop
      yoyo: false, // Avoid reversing the animation (just continue forward)
      duration: 20,
      ease: "none", // Keep constant speed for smoothness
      delay: 1,
      modifiers: {
        xPercent: gsap.utils.unitize((xPercent) => {
          // Keep the movement continuous by modifying position directly
          return xPercent % 100; // Create smooth continuous loop
        }),
      },
    });

    // Second marquee line (with reversed order)
    gsap.to(marqueeRef2.current, {
      xPercent: -100,
      repeat: -1,
      yoyo: false,
      duration: 20,
      ease: "none",
      delay: 1,
      modifiers: {
        xPercent: gsap.utils.unitize((xPercent) => {
          return xPercent % 100;
        }),
      },
    });
  }, []);

  const marqueeItems = [
    {
      text: "Seamless Integration",
      bgColor: "bg-[#fffaed]",
      textColor: "text-[#ecc885]",
    },
    {
      text: "99% Uptime Guarantee",
      bgColor: "bg-[#e7f4ff]",
      textColor: "text-[#8fb6db]",
    },
    { text: "Live Chat", bgColor: "bg-[#d6ffdb]", textColor: "text-[#8dca94]" },
    {
      text: "Simplified Migration",
      bgColor: "bg-[#ffe9e9]",
      textColor: "text-[#f69b98]",
    },
    {
      text: "Seamless Integration",
      bgColor: "bg-[#fffaed]",
      textColor: "text-[#ecc885]",
    },
    {
      text: "99% Uptime Guarantee",
      bgColor: "bg-[#e7f4ff]",
      textColor: "text-[#8fb6db]",
    },
    { text: "Live Chat", bgColor: "bg-[#d6ffdb]", textColor: "text-[#8dca94]" },
    {
      text: "Simplified Migration",
      bgColor: "bg-[#ffe9e9]",
      textColor: "text-[#f69b98]",
    },
    {
      text: "Seamless Integration",
      bgColor: "bg-[#fffaed]",
      textColor: "text-[#ecc885]",
    },
    {
      text: "99% Uptime Guarantee",
      bgColor: "bg-[#e7f4ff]",
      textColor: "text-[#8fb6db]",
    },
    { text: "Live Chat", bgColor: "bg-[#d6ffdb]", textColor: "text-[#8dca94]" },
    {
      text: "Simplified Migration",
      bgColor: "bg-[#ffe9e9]",
      textColor: "text-[#f69b98]",
    },
    {
      text: "Seamless Integration",
      bgColor: "bg-[#fffaed]",
      textColor: "text-[#ecc885]",
    },
    {
      text: "99% Uptime Guarantee",
      bgColor: "bg-[#e7f4ff]",
      textColor: "text-[#8fb6db]",
    },
    { text: "Live Chat", bgColor: "bg-[#d6ffdb]", textColor: "text-[#8dca94]" },
    {
      text: "Simplified Migration",
      bgColor: "bg-[#ffe9e9]",
      textColor: "text-[#f69b98]",
    },
    {
      text: "Seamless Integration",
      bgColor: "bg-[#fffaed]",
      textColor: "text-[#ecc885]",
    },
    {
      text: "99% Uptime Guarantee",
      bgColor: "bg-[#e7f4ff]",
      textColor: "text-[#8fb6db]",
    },
    { text: "Live Chat", bgColor: "bg-[#d6ffdb]", textColor: "text-[#8dca94]" },
    {
      text: "Simplified Migration",
      bgColor: "bg-[#ffe9e9]",
      textColor: "text-[#f69b98]",
    },
    {
      text: "Seamless Integration",
      bgColor: "bg-[#fffaed]",
      textColor: "text-[#ecc885]",
    },
    {
      text: "99% Uptime Guarantee",
      bgColor: "bg-[#e7f4ff]",
      textColor: "text-[#8fb6db]",
    },
    { text: "Live Chat", bgColor: "bg-[#d6ffdb]", textColor: "text-[#8dca94]" },
    {
      text: "Simplified Migration",
      bgColor: "bg-[#ffe9e9]",
      textColor: "text-[#f69b98]",
    },
  ];

  const duplicatedItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className=" my-12 ">
      <div className="grid grid-row-2">
        <div className="flex flex-col  justify-between  relative">
          <div className="container mx-auto max-w-[900px]">
            <h1
              className={
                " font-[700] text-3xl md:text-4xl lg:text-[43px] lg:leading-[52px] text-[#12141D] text-center flex items-center justify-center pb-4 " +
                poppinsfont
              }
            >
              The Ultimate Solution for Business Management
            </h1>
            <p
              className={
                "font-[400] text-base leading-7 text-[#12141D] text-center max-w-[910px] py-6  " +
                dmsansfont
              }
            >
              As a Zoho Authorized Partner, Nest Nepal helps businesses automate
              workflows, optimize sales, and enhance customer management. From
              lead management system features to automation of workflows, our
              Zoho CRM solutions empower businesses to grow with AI-driven
              insights and seamless integration tools.
            </p>
          </div>

          <div className="xl:flex hidden">
            <div className="w-full overflow-hidden absolute top-1/3 left-0 z-0 pt-6 ">
              <div className="overflow-hidden">
                <div
                  ref={marqueeRef1}
                  className="flex space-x-8 whitespace-nowrap"
                >
                  {duplicatedItems.map((item, index) => (
                    <span
                      key={`line1-${index}`}
                      className={`px-6 py-3 rounded-full font-poppins font-[700] text-[30px] leading-[30px] ${item.bgColor} ${item.textColor}`}
                    >
                      {item.text}
                    </span>
                  ))}
                </div>
              </div>

              <div className="h-6"> </div>

              <div className="overflow-hidden">
                <div
                  ref={marqueeRef2}
                  className="flex space-x-8 whitespace-nowrap"
                >
                  {[...duplicatedItems].reverse().map((item, index) => (
                    <span
                      key={`line2-${index}`}
                      className={`px-6 py-3 rounded-full font-poppins font-[700] text-[30px] leading-[30px] ${item.bgColor} ${item.textColor}`}
                    >
                      {item.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="z-[1] flex items-end justify-start  w-full ">
              <Image
                src="/images/nepal-crm/girl1.png"
                width={1380}
                height={791}
                alt="Dashboard"
              />
              {/* <div className="absolute bottom-0 left-0 ">
                <Image
                  src="/images/nepal-crm/laptopgirl.png"
                  width={681}
                  height={682}
                  alt="Dashboard Overlay"
                />
              </div> */}
            </div>
          </div>
        </div>
        <div>
          <div className="bg-[#202020] text-white pt-10 relative ">
            <div className="container mx-auto max-w-[900px]">
              <h1
                className={
                  " font-[700] text-3xl md:text-4xl lg:text-[43px] lg:leading-[52px] text-[#FFF] text-center flex items-center justify-center pb-4 " +
                  poppinsfont
                }
              >
                Effortless Sales & Deal Management
              </h1>
              <p
                className={
                  "font-[400] text-base leading-7 text-white text-center max-w-[910px] py-6 " +
                  dmsansfont
                }
              >
                Bigin by Zoho is a simple CRM designed for startups and small
                businesses. With Bigin Solutions, Nest Nepal helps you track
                deals, manage workflows, and streamline customer interactions in
                one easy-to-use platform. Gain real-time sales insights and
                customize workflows for a personalized CRM experience.
              </p>
            </div>
            <div className="xl:flex hidden justify-center ">
              <div className="absolute left-36  ">
                <Image
                  src="/images/nepal-crm/dot.png"
                  alt="dot"
                  width={150}
                  height={150}
                  className=""
                />
              </div>

              <div className="mt-10 flex justify-end items-end w-full z-[1] ">
                {/* <Image
                  src="/images/nepal-crm/dashboard.png"
                  alt="Dashboard"
                  width={1090}
                  height={620}
                  className=""
                /> */}
                <div className="">
                  <Image
                    src="/images/nepal-crm/girl2.png"
                    alt="Girl"
                    width={1345}
                    height={772}
                    className=" "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UltimateSolution;
