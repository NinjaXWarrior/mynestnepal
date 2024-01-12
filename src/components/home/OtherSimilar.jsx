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
              Who needs Best VPS Hosting in Nepal ?
            </div>
            <div
              className={
                "text-[16px] leading-7 font-[400] mt-4 " + montserratfont
              }
            >
              Businesses and individuals seeking optimal performance,
              reliability, and security for their online ventures can benefit
              from the best VPS in Nepal offered by Nest Nepal.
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
                src="/images/Nest/2.jpg"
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
              Making Your Online Business Launch Effortless
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Get all the premium tools from Nest Nepal and get your business
              online in a matter of no time. We can also help beginners to
              launch their first website without any burden.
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
            <div className="md:max-w-full md:max-h-[180px] overflow-hidden rounded-xl flex items-center justify-center">
              <Image
                src="/images/Nest/16.jpg"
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
              Nest Nepal believes in your right to put your ideas online.
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Put your money to work, with our affordable promised web hosting
              features and pricing. That is the Reason We claim ourselves the
              Best WebHosting in Nepal.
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
