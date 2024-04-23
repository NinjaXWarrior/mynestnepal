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
            <h3
              className={
                "text-[#1D2A3B] font-[600] text-[24px] " + sourceserifprofont
              }
            >
              Which Hosting Plan is Best for you ?
            </h3>
            <div
              className={
                "text-[16px] leading-7 font-[400] mt-4 " + montserratfont
              }
            >
              Entrepreneurs, SMEs, web developers, content creators, digital
              agencies, and startups benefit from Nest Nepal's business hosting,
              ensuring scalable, reliable solutions for online success.
            </div>
            <Link
              href="#plans"
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Learn More
              <MoveUpRight />
            </Link>
          </div>
          <div className="basis-full md:basis-3/12">
            <div>
              <Image
                src="/images/hosting/ot1.png"
                width={500}
                height={500}
                alt="microsoft-365"
              />
            </div>
            <h4 className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}>
              Budget Option
            </h4>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Web (or Shared) Hosting is the most budget-friendly type of
              hosting. Since you're sharing resources — you spend less but have
              fewer options and less control.
            </div>
            <Link
              href="/web-hosting"
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Web Hosting
              <MoveUpRight />
            </Link>
          </div>
          <div className="basis-full md:basis-3/12">
            <div>
              <Image
                src="/images/hosting/ot2.png"
                width={500}
                height={500}
                alt="zoho"
              />
            </div>
            <h4 className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}>
              More Power & Control
            </h4>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Virtual Private Servers (VPS) and Business Hosting dedicate
              specific portions of a web server’s capacity and processing to
              each customer. Like a condo, your space (on the server) is yours.
            </div>
            <Link
              href="/vps-hosting"
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              VPS Hosting
              <MoveUpRight />
            </Link>
          </div>
          <div className="basis-full md:basis-3/12">
            <div>
              <Image
                src="/images/hosting/ot3.png"
                width={500}
                height={500}
                alt="zoho"
              />
            </div>
            <h4 className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}>
              Dedicated Resources
            </h4>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              If you want the Resources to be only yours, We've got you Covered.
              Whether its about the RAM assigned to you or CPU, Its yours along
              with the Flexibility of cPanel.
            </div>
            <Link
              href="/business"
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Business Hosting
              <MoveUpRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherSimilar;
