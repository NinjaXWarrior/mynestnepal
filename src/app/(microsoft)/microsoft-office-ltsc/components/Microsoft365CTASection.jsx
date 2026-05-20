"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Microsoft365CTASection({
  tag,
  title,
  content,
  imgSrc,
}) {
  return (
    <section className="w-full bg-[#0F6CBD] py-10 md:py-[3rem] 2xl:py-8 ">
      <div className="container grid grid-cols-1 md:grid-cols-2 items-center gap-6 lg:gap-10">
        {/* Left Content */}
        <div className="text-white text-center md:text-left">
          <p className="text-[16px] font-semibold mb-4 ">
            {tag || "Microsoft Office LTSC 2024"}
          </p>

          <h1 className="text-[28px]  md:text-left  lg:text-[40px]  md:font-[700] leading-tight mb-6 xl:max-w-lg 2xl:max-w-fit">
            {title ||
              "Get Office LTSC 2024 Today - Lifetime Access, No Subscription"}
          </h1>

          <p className="text-white/90 text-[16px] lg:text-[18px] leading-[140%] mb-8 max-w-xl">
            {content ||
              "Unlock the full potential of Microsoft Office 365 with expert support from Nest Nepal. From setup to adoption, we help your organization work smarter, collaborate better, and stay connected"}
          </p>

          {/* Buttons */}
          <div className="flex  items-center gap-2.5 sm:gap-4 justify-center sm:justify-start">
            <Link href="/microsoft-office-365">
              <button className="bg-white text-[#0F6CBD] text-[15px] font-semibold px-7 py-2.5 rounded-full hover:bg-gray-100 transition">
                Start now
              </button>
            </Link>

            <Link href="#plans">
              <button className=" text-white text-[15px] border border-white font-semibold px-7 py-2.5 rounded-full flex items-center gap-2 hover:bg-white hover:text-[#0F6CBD] transition">
                Request Pricing
                <ArrowUpRight size={16} />
              </button>
            </Link>
          </div>
        </div>

        <div className="relative z-10">
          <Image
            src="/images/365/office_icons.png"
            alt="Microsoft"
            width={700}
            height={580}
            className="object-cover md:object-contain w-[390px] sm:w-[500px] lg:w-[700px] 2xl:w-[650px]  md:h-auto lg:ml-auto  "
            priority
          />
        </div>
      </div>
    </section>
  );
}
