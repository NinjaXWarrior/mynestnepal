import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import HoverButton from "../ui/HoverButton";

const SecureSectionReusable = ({
  title,
  content,
  tag,
  link,
  list,
  image,
  reverse,
  btn_link = "#",
  checkBg,
  btnShow = false,
  linkShow = true,
  tagColor,
  btnText = "Buy a domain",
  btnClass = "bg-[#3174F0] text-white ",
  btnIcon, // This accepts your SVG component/markup
  iconClass,
  badge,
}) => {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 2xl:gap-16 items-center`}
    >
      {/* Text content — always row 1 on mobile, col 1 or col 2 on desktop via order */}
      <div
        className={`w-full flex flex-col gap-5 row-start-1 ${
          reverse ? "lg:col-start-2" : "lg:col-start-1"
        }`}
      >
        <p
          className={`${tagColor ? tagColor : "text-[#2267EE]"} -mb-2 text-[14px] font-medium tracking-wide`}
        >
          {tag}
        </p>
        <h3 className="font-bold text-[28px] sm:text-[32px] 2xl:text-[40px] leading-tight sm:leading-snug lg:leading-tight xl:max-w-[500px] 2xl:max-w-2xl">
          {title}
        </h3>
        <p className="font-normal text-[14px] md:text-[17px] 2xl:text-[18px] leading-relaxed md:leading-relaxed xl:leading-relaxed 2xl:leading-relaxed xl:max-w-xl 2xl:max-w-2xl text-justify md:text-left lg:text-justify xl:text-left">
          {content}
        </p>
        <div className="space-y-3 mt-2">
          {list?.map((feature, index) => {
            const featureTitle =
              typeof feature === "string" ? feature : (feature?.title ?? "");
            return (
              <div key={index} className="flex gap-2.5 items-center">
                <div
                  className={`text-white rounded-full p-0.5 flex justify-center items-center ${
                    checkBg ? checkBg : "bg-[#3174F0]"
                  }`}
                >
                  <Check className="size-[12px] mx-auto" />
                </div>
                <p className="font-normal text-[14px] md:text-[15px] 2xl:text-[16px] leading-normal 2xl:leading-relaxed max-w-2xl">
                  {featureTitle.includes(":") ? (
                    <>
                      <span className="font-semibold text-[#111]">
                        {featureTitle.split(":")[0]}:
                      </span>
                      {featureTitle.split(":").slice(1).join(":")}
                    </>
                  ) : (
                    featureTitle
                  )}
                </p>
              </div>
            );
          })}
        </div>

        {btnShow && (
          <Link href={btn_link}>
            <HoverButton
              className={`text-[14px] md:text-[16px] font-medium w-fit px-5 py-2.5 rounded-lg mt-3 ${btnClass}`}
            >
              {/* Flex container ensures text and SVG sit nicely side-by-side */}
              <div className="flex items-center justify-center gap-2">
                <span>{btnText}</span>
                {btnIcon && <span className={iconClass}>{btnIcon}</span>}
              </div>
            </HoverButton>
          </Link>
        )}
      </div>

      <div
        className={`row-start-2 lg:row-start-1 ${
          reverse ? "lg:col-start-1" : "lg:col-start-2"
        }`}
      >
        <Image
          quality={95}
          className="object-cover md:object-contain w-full md:w-[420px] md:mr-auto lg:mr-0 xl:w-[540px] h-auto md:min-h-[440px] lg:w-[440px] lg:min-h-[400px] 2xl:w-[620px] 2xl:h-auto rounded-2xl"
          height={1500}
          width={1500}
          src={image}
          alt="secure"
        />
      </div>
    </div>
  );
};

export default SecureSectionReusable;
