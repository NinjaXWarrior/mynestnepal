import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const OtherSimilar = () => {
  return (
    <div className="mb-12">
      <div className="container">
        <div className="bg-[#F5F5F5] rounded-[24px] p-10 md:mx-8 flex flex-row flex-wrap md:flex-nowrap gap-8">
          <div className="basis-full md:basis-4/12">
            <div
              className={
                "text-[#1D2A3B] font-[600] text-[24px] " + sourceserifprofont
              }
            >
              Nest Nepal’s Microsoft 365 and Zoho Workspace have you covered
            </div>
            <div
              className={
                "text-[16px] leading-7 font-[400] mt-4 " + montserratfont
              }
            >
              Microsoft 365 enhances collaboration with apps like Word, Excel,
              Teams, and many more. Zoho transforms work, prioritizing privacy
              for businesses.
            </div>
            <div
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Learn More
              <MoveUpRight />
            </div>
          </div>
          <div className="basis-full md:basis-4/12">
            <div>
              <Image
                src="/images/gsuite/ot1.png"
                width={500}
                height={500}
                alt="microsoft-365"
              />
            </div>
            <div
              className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}
            >
              Microsoft 365: Elevate your Business
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              Microsoft 365 is a comprehensive productivity suite offering apps
              like Word, Excel, Teams, and Outlook, enhancing collaboration and
              efficiency.
            </div>
            <Link
              href="/microsoft-office-365"
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
                poppinsfont
              }
            >
              Get Started
              <MoveUpRight />
            </Link>
          </div>
          <div className="basis-full md:basis-4/12">
            <div>
              <Image
                src="/images/gsuite/ot2.png"
                width={500}
                height={500}
                alt="zoho"
              />
            </div>
            <div
              className={"font-[700] text-[16px] mt-4 " + sourceserifprofont}
            >
              Your life covered by ZOHO.
            </div>
            <div
              className={
                "font-[400] text-[16px] text-[#393939] mt-2 " + montserratfont
              }
            >
              A unique and powerful software suite to transform the way you
              work. Designed for businesses of all sizes, built by a company
              that values your privacy.
            </div>
            <Link
              href="/zoho"
              className={
                "text-primaryBlue text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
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
