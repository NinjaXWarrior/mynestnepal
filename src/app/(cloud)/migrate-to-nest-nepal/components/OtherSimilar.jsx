import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const OtherSimilar = () => {
  return (
    <div className="container md:mt-24 my-12 md:p-0">
      <div className="bg-[#F5F5F5] rounded-[24px] p-10 flex flex-row flex-wrap md:flex-nowrap gap-8">
        <div className="basis-full md:basis-3/12">
          <h3
            className={
              "text-[#242424] font-[600] leading-7 text-[24px] max-w-60 " + montserratfont
            }
          >
            Ready To Make Switch ?
          </h3>
          <div
            className={
              "text-sm leading-6 font-[400] mt-4 text-[#707070]  " + dmsansfont
            }
          >
            Join the NEST Nepal family and experience top-tier web hosting. With
            our seamless migration process, superior performance, and dedicated
            support, we're the perfect choice for your hosting needs. Contact us
            today to elevate your online presence with NEST Nepal.
          </div>
          <Link
            href="/contact"
            className={
              "text-[#1818B31F] text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
              poppinsfont
            }
          >
            Contact Us
            <MoveUpRight />
          </Link>
        </div>
        <div className="basis-full md:basis-3/12">
          <div className="md:max-w-full md:max-h-[180px] overflow-hidden rounded-xl flex items-start justify-center">
            <Image
              src="/images/migrate/b1.png"
              width={500}
              height={500}
              alt="microsoft-365"
            />
          </div>
          <h4
            className={
              "font-[700] text-[16px] mt-4 leading-[26px] text-[#242424] " + sourceserifprofont
            }
          >
            VPS Hosting
          </h4>
          <div
            className={
              "font-[400] text-[16px] text-[#707070] mt-2 " + montserratfont
            }
          >
            For growing businesses that need more power and flexibility, our VPS
            hosting provides dedicated resources and greater control over your
            hosting environment.
          </div>
          <Link
            href="/nepal-based-vps-hosting/"
            className={
              "text-[#1818B31F] text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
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
              src="/images/migrate/b2.png"
              width={500}
              height={500}
              alt="zoho"
              className=""
            />
          </div>
          <h4
            className={
              "font-[700] text-[16px] text-[#242424] leading-[26px] mt-4 md:max-w-[225px] " +
              sourceserifprofont
            }
          >
            Dedicated Hosting
          </h4>
          <div
            className={
              "font-[400] text-[16px] text-[#707070] mt-2 " + montserratfont
            }
          >
            For high-traffic websites and mission-critical applications, our
            dedicated hosting offers unmatched performance, security, and
            customization options.
          </div>
          <Link
            href="/vps-hosting"
            className={
              "text-[#1818B31F] text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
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
              src="/images/migrate/b5.png"
              width={500}
              height={500}
              alt="zoho"
            />
          </div>
          <h4
            className={
              "font-[700] text-[16px] text-[#242424] mt-4 md:max-w-[200px] leading-[26px] " +
              sourceserifprofont
            }
          >
            Cloud Hosting
          </h4>
          <div
            className={
              "font-[400] text-[16px] text-[#707070] mt-2 " + montserratfont
            }
          >
            Take advantage of the scalability and reliability of the cloud with
            our cloud hosting solutions, designed to handle varying traffic
            loads with ease.
          </div>
          <Link
            href="/cloud-hosting/"
            className={
              "text-[#1818B31F] text-[18px] font-[400] mt-8 flex items-center justify-start gap-3 " +
              poppinsfont
            }
          >
            Get Started
            <MoveUpRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OtherSimilar;
