import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const OtherSimilar = () => {
  return (
    <div className="my-12">
      <div className="container">
        <div className="bg-[#F5F5F5] rounded-[24px] p-10 md:mx-8 flex flex-row flex-wrap md:flex-nowrap gap-8">
          <div className="basis-full md:basis-3/12">
            <div
              className={
                "text-[#1D2A3B] font-[600] text-[24px] " + sourceserifprofont
              }
            >
              Nest Nepal: Unleashing Your Online Potential with WordPress
              Brilliance
            </div>
            <div
              className={
                "text-[16px] leading-7 font-[400] mt-4 " + montserratfont
              }
            >
              Launch your business effortlessly with Nest Nepal's premium tools
              and beginner-friendly support for free migration. Optimized
              performance and security with a lightning-fast WordPress site.
            </div>
            <Link
              href="/nepal-based-vps-hosting"
              className={
                "text-[#1818B3] text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Learn More
              <MoveUpRight />
            </Link>
          </div>
          <div className="basis-full md:basis-3/12">
            <div className="md:max-w-full md:max-h-[180px] overflow-hidden rounded-xl flex items-start justify-center">
              <Image
                src="/images/Nest/lr3.jpg"
                width={500}
                height={500}
                alt="microsoft-365"
              />
            </div>
            <div
              className={
                "font-[700] text-[16px] mt-4 leading-[26px] " +
                sourceserifprofont
              }
            >
              Switching from another host? Get free migration!{" "}
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Nest Nepal’s dedicated migration team is ready to seamlessly
              transfer your web content, ensuring zero data loss and minimal
              downtime during the process.
            </div>
            <Link
              href="/microsoft-office-365"
              className={
                "text-[#1818B3] text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </Link>
          </div>
          <div className="basis-full md:basis-3/12">
            <div className="md:max-w-full md:max-h-[180px] overflow-hidden rounded-xl flex items-start justify-center">
              <Image
                src="/images/Nest/lr2.jpg"
                width={500}
                height={500}
                alt="zoho"
              />
            </div>
            <div
              className={
                "font-[700] text-[16px] leading-[26px] mt-4 md:max-w-[225px] " +
                sourceserifprofont
              }
            >
              Feel the speed of wordpress: Unleashing its True Power
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Our servers incorporate effective caching for your WordPress site,
              ensuring optimal performance and speed, all while efficiently
              managing resources.
            </div>
            <Link
              href="/web-hosting"
              className={
                "text-[#1818B3] text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </Link>
          </div>
          <div className="basis-full md:basis-3/12">
            <div className="md:max-w-full md:max-h-[180px] overflow-hidden rounded-xl flex items-start justify-start">
              <Image
                src="/images/Nest/lr1.jpg"
                width={500}
                height={500}
                alt="zoho"
              />
            </div>
            <div
              className={
                "font-[700] text-[16px] mt-4 md:max-w-[200px] leading-[26px] " +
                sourceserifprofont
              }
            >
              Don't Get Mad, Get WordPress.
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              A lightning-fast WordPress site, featuring premium tools and
              top-notch security, stands as the ultimate choice for optimal
              performance and robust protection.
            </div>
            <Link
              href="/wordpress-hosting-in-nepal"
              className={
                "text-[#1818B3] text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherSimilar;
