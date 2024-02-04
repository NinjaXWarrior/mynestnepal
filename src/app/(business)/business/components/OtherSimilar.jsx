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
              Explore Nest Nepal's Business Hosting Services for Optimal Online
              Solutions.
            </div>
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
                src="/images/business/ot1.png"
                width={500}
                height={500}
                alt="microsoft-365"
              />
            </div>
            <div
              className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}
            >
              Tech Startups
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Business hosting suits tech-driven startups, offering advanced
              infrastructure, flexibility, and scalability for innovative online
              products and services.
            </div>
            {/* <div
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </div> */}
          </div>
          <div className="basis-full md:basis-3/12">
            <div>
              <Image
                src="/images/business/ot2.png"
                width={500}
                height={500}
                alt="zoho"
              />
            </div>
            <div
              className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}
            >
              Business and Enterprises
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Nest Nepal offers robust and secure business hosting, customized
              for businesses and enterprises featuring cPanel, DDoS protection,
              and NVMe SSD storage.
            </div>
            {/* <div
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </div> */}
          </div>
          <div className="basis-full md:basis-3/12">
            <div>
              <Image
                src="/images/business/ot3.png"
                width={500}
                height={500}
                alt="zoho"
              />
            </div>
            <div
              className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}
            >
              Web Developers
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Web developers who build websites for clients can benefit from
              stable platform and reliable business specific hosting services
              provided by Nest Nepal.
            </div>
            {/* <div
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherSimilar;
