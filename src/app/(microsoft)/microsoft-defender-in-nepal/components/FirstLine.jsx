import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const FirstLine = () => {
  return (
    <div className="container py-12">
      <div className="text-center pb-6 sm:pb-12">
        <h1
          className={cn(
            "text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] text-[#141415] font-[700] sm:leading-10 md:leading-[120%] " +
              montserratfont
          )}
        >
           Why Choose Microsoft Defender in Nepal
        </h1>
        <div
          className={cn(
            "text-[14px] sm:text-lg text-center font-[500] md:leading-[140%] mt-2 md:mt-5 " +
              dmsansfont
          )}
        >
          Get all these Features and more with Microsoft Defender from Nest
          Nepal.
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-rows-3 gap-8">
        <div className="md:col-span-2 shadow-[0px_4px_40px_0px_#0000001A;] min-h-[200px] relative">
          <Image
            src={"/images/optimized/defender/grid1.png"}
            alt="Tailored BI Implementations"
            fill
            className="object-contain rounded-2xl"
            objectFit="cover"
          />
        </div>
        <div className="bg-gradient-to-br from-[#F07042] to-[#F3D582] rounded-2xl flex flex-col justify-between shadow-[0px_4px_40px_0px_#0000001A;]">
          <div className="p-6">
            <p
              className={
                "font-[700] text-[18px] md:text-[28px] leading-[100%] text-white " +
                poppinsfont
              }
            >
              All-in-One Threat Protection{" "}
            </p>
            <p
              className={
                "text-sm md:text-base font-[500] text-[#FFFFFF] leading-6 pt-2 " +
                dmsansfont
              }
            >
              Get comprehensive protection against malware, ransomware,
              phishing, and zero-day attacks.
            </p>
          </div>
          <div className="pr-6 flex justify-center items-end">
            <Image
              src="/images/optimized/defender/grid2.png"
              height={318}
              width={700}
              alt="Tailored BI Implementations"
              className="rounded-2xl"
            />
          </div>
        </div>
        <div className="bg-gradient-to-br from-[#3C8A94] to-[#47BDAD] rounded-2xl shadow-[0px_4px_40px_0px_#0000001A;] flex flex-col justify-between">
          <div className="p-6">
            <p
              className={
                "font-[700] text-[18px] md:text-[28px] leading-[100%] text-white " +
                poppinsfont
              }
            >
              AI-Powered Detection and Response{" "}
            </p>
            <p
              className={
                "text-sm md:text-base font-[500] text-[#FFFFFF] leading-6 pt-2 " +
                dmsansfont
              }
            >
              Detect threats early, disrupt ransomware in progress, and get
              automated investigation and remediation.
            </p>
          </div>
          <div className="flex items-end w-full justify-end">
            <Image
              src="/images/optimized/defender/grid3.png"
              height={318}
              width={651}
              alt="AI-Powered Detection and Response"
              className="rounded-2xl"
            />
          </div>
        </div>
        <div className="bg-gradient-to-br from-[#213945] to-[#3D5E6E] rounded-2xl shadow-[0px_4px_40px_0px_#0000001A;] flex flex-col justify-between">
          <div className="p-6">
            <p
              className={
                "font-[700] text-[18px] md:text-[28px] leading-[100%] text-white " +
                poppinsfont
              }
            >
              Seamless Cross-Device Coverage{" "}
            </p>
            <p
              className={
                "text-sm md:text-base font-[500] text-[#FFFFFF] leading-6 pt-2 " +
                dmsansfont
              }
            >
              Protect every endpoint including Windows, macOS, iOS, and Android,
              with centralized control and simplified onboarding.
            </p>
          </div>
          <div className="">
            <Image
              src="/images/optimized/defender/grid4.png"
              height={318}
              width={651}
              alt="Seamless Cross-Device Coverage"
            />
          </div>
        </div>
        <div className="bg-gradient-to-br from-[#0B4EA6] to-[#0275BE] rounded-2xl flex flex-col justify-between shadow-[0px_4px_40px_0px_#0000001A;]">
          <div className="p-6">
            <p
              className={
                "font-[700] text-[18px] md:text-[28px] leading-[100%] text-white " +
                poppinsfont
              }
            >
              Tailored Security for Growing Businesses{" "}
            </p>
            <p
              className={
                "text-sm md:text-base font-[500] text-[#FFFFFF] leading-6 pt-2 " +
                dmsansfont
              }
            >
              Deploy scalable security with cloud-integrated threat management
              tailored to your organization’s needs.
            </p>
          </div>
          <div className="pl-6 flex justify-center items-end">
            <Image
              src="/images/optimized/defender/grid5.png"
              height={318}
              width={700}
              alt="Tailored Security for Growing Businesses"
              className="rounded-2xl"
            />
          </div>
        </div>{" "}
      </div>
    </div>
  );
};

export default FirstLine;
