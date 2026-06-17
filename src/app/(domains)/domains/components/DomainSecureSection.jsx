import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const DomainSecureSection = ({
  title,
  content,
  link,
  list,
  image,
  reverse,
  btn_link,
  checkBg,
  btnShow = false,
  btnText = "Buy a domain",
  btnClass = "bg-[#3174F0] text-white ",
  iconClass,
}) => {
  return (
    <div
      className={`flex justify-between items-center flex-col gap-8 lg:gap-10 2xl:gap-16 ${
        reverse && "lg:flex-row-reverse"
      } lg:flex-row`}
    >
      <div className="w-full lg:w-[50%] flex flex-col gap-5">
        <h3 className="font-bold text-[28px] sm:text-[32px] 2xl:text-[48px] leading-[110%] lg:leading-[120%] tracking-[0px] xl:max-w-[500px] 2xl:max-w-2xl">
          {title}
        </h3>
        <p className="font-normal text-[14px] md:text-[17px] 2xl:text-[16.6px] leading-[130%] md:leading-[140%] xl:leading-[145%] 2xl:leading-[155%] tracking-[0px] xl:max-w-xl 2xl:max-w-3xl text-justify md:text-left lg:text-justify xl:text-left">
          {content}
        </p>

        <div className="space-y-3 mt-2">
          {list?.map((feature, index) => {
            return (
              <div key={index} className="flex gap-2.5 items-center">
                <div
                  className={`text-white rounded-full p-0.5 flex justify-center items-center ${
                    checkBg || "bg-[#3174F0]"
                  }`}
                >
                  <Check className="size-[9px] mx-auto" />
                </div>

                <p className="font-normal text-[14px] md:text-[15px] leading-[120%] 2xl:leading-[115%] tracking-[0px] 2xl:text-justify">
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

      <div className="relative w-full md:w-[420px] lg:w-[440px] xl:w-[540px] 2xl:w-[620px]">
        <Image
          quality={95}
          className="object-cover md:object-contain w-full h-auto md:min-h-[440px] lg:min-h-[400px] rounded-2xl"
          height={500}
          width={300}
          src={image}
          alt="secure"
        />

        <Link
          href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
          className="absolute top-2 left-1/2 -translate-x-1/2 md:top-9 lg:top-3 2xl:top-5 
                     px-1 py-1 md:px-1 md:py-1.5 xl:px-2 xl:py-1 
                     rounded-sm lg:rounded-md xl:rounded-2xl 
                     text-[10px] md:text-xs xl:text-sm 
                     bg-white/30 text-white 
                     hover:scale-105 transition-transform duration-200 cursor-pointer
                     whitespace-nowrap"
        >
          Secure now
        </Link>
      </div>
    </div>
  );
};

export default DomainSecureSection;
