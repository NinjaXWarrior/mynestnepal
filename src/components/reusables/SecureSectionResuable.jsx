import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SecureSectionReusable = ({
  title,
  content,
  link,
  list,
  image,
  reverse,
  btn_link,
  checkBg,
  btnShow = false,
  linkShow = true,
  btnText = "Buy a domain",
  btnClass = "bg-[#3174F0] text-white ",
  iconClass,
  tag
}) => {
  return (
    <div
      className={` flex justify-between items-center flex-col gap-8 lg:gap-10 2xl:gap-16  ${reverse || " lg:flex-row"}  `}
    >

      <div className="w-full lg:w-[50%]  flex flex-col gap-5">
        {tag && (
          <p className="text-[#2267EE] font-medium">{tag}</p>
        )}
        <h3 className="font-semibold text-[28px] sm:text-[32px] 2xl:text-[36px] leading-tight  tracking-[0px] xl:max-w-[500px] 2xl:max-w-2xl">
          {title}
        </h3>
        <p className=" font-[400] text-[14px] md:text-[17px] 2xl:text-[18px] leading-[130%] md:leading-[140%] xl:leading-[145%] 2xl:leading-[155%] tracking-[0px] xl:max-w-xl 2xl:max-w-3xl text-justify md:text-left lg:text-justify xl:text-left">
          {content}
        </p>

        {linkShow && (
          <Link
            href={link || "#"}
            className="text-[#3174F0] text-[14px] md:text-[17px] leading-[24px] tracking-[0px] underline-offset-2  underline "
          >
            Find out why it's the fastest platform
          </Link>
        )}

        <div className=" space-y-3 mt-2">
          {list?.map((feature, index) => {
            return (
              <div key={index} className=" flex gap-2.5 items-center">
                <div
                  className={`text-white rounded-full p-0.5 flex justify-center items-center  ${checkBg || "bg-[#3174F0]"}`}
                >
                  <Check className={` size-[9px] mx-auto `} />
                </div>

                <p className=" font-[400] text-[14px] md:text-[15px] 2xl:text-[16px] leading-[120%] 2xl:leading-[115%] tracking-[0px] 2xl:text-justify">
                  {feature.title}
                </p>
              </div>
            );
          })}
        </div>
        {btnShow && (
          <Link
            href={btn_link}
            className={`text-[14px] md:text-[16px] font-medium w-fit px-5 py-2.5 rounded-lg mt-3 hover:scale-105 transition-transform duration-200 ${btnClass}`}
          >
            {btnText}
          </Link>
        )}
      </div>
      <Image
        quality={95}
        className="object-cover md:object-contain w-full md:w-[420px] md:mr-auto lg:mr-0 xl:w-[540px] h-auto  md:min-h-[440px] lg:w-[440px]  lg:min-h-[400px] 2xl:w-[620px] 2xl:h-auto rounded-2xl"
        height={1500}
        width={1500}
        src={image}
        alt="secure"
      />
    </div>
  );
};

export default SecureSectionReusable;
