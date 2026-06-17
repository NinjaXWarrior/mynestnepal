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
}) => {
  return (
    <div
      className={` flex justify-between items-center flex-col gap-8 xl:gap-0 2xl:gap-20  ${reverse || " lg:flex-row"}  `}
    >
      <div className="w-full lg:w-[50%] xl:w-[50%] 2xl:w-[55%] flex flex-col gap-5">
        <h3 className="font-semibold text-[28px] sm:text-[32px] lg:text-[48px] leading-[110%] lg:leading-[120%] tracking-[0px] xl:max-w-[500px] 2xl:max-w-2xl">
          {title}
        </h3>
        <p className="  text-[14px] md:text-[17px] 2xl:text-[18px] leading-[130%] md:leading-[140%] xl:leading-[145%] 2xl:leading-[155%] tracking-[0px] xl:max-w-xl 2xl:max-w-3xl text-justify md:text-left lg:text-justify xl:text-left">
          {content}
        </p>

        {linkShow && (
          <Link
            href={link}
            className="text-[#3174F0] text-[14px] md:text-[17px] leading-6 tracking-[0px] underline-offset-2  underline "
          >
            Find out why it's the fastest platform
          </Link>
        )}

        <div className=" space-y-5 mt-2">
          {list.map((feature, index) => {
            return (
              <div key={index} className=" flex gap-2.5 items-center">
                <div
                  className={`text-white rounded-full p-0.5 flex justify-center items-center  ${checkBg || "bg-[#3174F0]"}`}
                >
                  <Check className=" size-[9px] mx-auto" />
                </div>

                <p className=" font-normal text-[14px] md:text-[15px] 2xl:text-[16px] leading-[120%] 2xl:leading-[115%] tracking-[0px] 2xl:text-justify">
                  {feature.title}
                </p>
              </div>
            );
          })}
        </div>
        {btnShow && (
          <Link
            href={btn_link}
            className="bg-[#3174F0] text-white text-[14px] md:text-[16px] font-medium w-fit px-5 py-2.5 rounded-lg mt-3 "
          >
            Buy a domain
          </Link>
        )}
      </div>
      <div className="relative py-20 px-8 rounded-3xl overflow-hidden">
        {/* Background Image */}
        <Image
          fill
          quality={95}
          src="/images/optimized/zohomail/bgsecuresection.webp"
          alt="background"
          className="object-cover -z-10"
        />

        {/* Main Content Image */}
        <Image
          quality={95}
          className="object-cover md:object-contain w-full h-auto md:min-h-[440px] lg:w-[440px] xl:w-[460px] lg:min-h-[400px] 2xl:w-[620px] 2xl:h-auto rounded-2xl relative z-10"
          height={450}
          width={300}
          src={image}
          alt="secure"
        />
      </div>
    </div>
  );
};

export default SecureSectionReusable;
