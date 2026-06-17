"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const PerformanceSectionReusable = ({
  title,
  content,
  link = "#",
  list,
  image,
  btn_text,
  reverse,
  btn_link = "#",
  btnShow = false,
  btnType = "onClick", // "onClick" | "link"
  children,
}) => {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const buttonClass =
    "bg-[#3174F0] text-white text-[14px] md:text-[16px] font-medium w-fit px-5 py-4 rounded-lg mt-[12px] cursor-pointer";

  return (
    <div
      className={`flex justify-between 2xl:justify-center items-center sm:items-start lg:items-center flex-col gap-8 md:gap-10 2xl:gap-24 container ${reverse || "lg:flex-row"
        }`}
    >
      <div className="w-full lg:w-[49%] 2xl:w-[50%] flex flex-col gap-5 justify-start">
        <h3 className="font-bold text-[28px] sm:text-[32px] lg:text-[36px] 2xl:text-[48px] leading-[125%] lg:leading-[120%] tracking-[0px] xl:max-w-[500px] 2xl:max-w-3xl">
          {title}
        </h3>
        <p className="font-normal text-[14px] lg:text-[16px] xl:text-[18px] leading-[150%] md:leading-6 2xl:leading-[28px] tracking-[0px] text-justify sm:text-left xl:max-w-[540px] 2xl:max-w-3xl">
          {content}
        </p>

        <div className="space-y-3.5 md:space-y-3">
          {list.map((feature, index) => (
            <div key={index} className="flex gap-3 sm:items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"
                className="size-[20px] mt-1 sm:mt-0 text-[#3174F0] lg:size-5 shrink-0"
              ><path fill="currentColor" d="m10.6 13.8l-2.15-2.15q-.275-.275-.7-.275t-.7.275t-.275.7t.275.7L9.9 15.9q.3.3.7.3t.7-.3l5.65-5.65q.275-.275.275-.7t-.275-.7t-.7-.275t-.7.275zM12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22"></path></svg>
              <p className="font-normal text-[15px] xl:text-[16px] leading-[130%] tracking-[0px]">
                {feature}
              </p>
            </div>
          ))}
        </div>

        {btnShow &&
          (btnType === "link" ? (
            <Link href={btn_link} className={buttonClass}>
              {btn_text || "Buy a domain"}
            </Link>
          ) : (
            <button onClick={handleScrollToTop} className={buttonClass}>
              {btn_text || "Buy a domain"}
            </button>
          ))}
      </div>
      <div>{children}</div>
    </div>
  );
};

export default PerformanceSectionReusable;
