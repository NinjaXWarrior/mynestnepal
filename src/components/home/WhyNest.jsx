import React from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";
import Image from "next/image";

const WhyNest = () => {
  return (
    <div className="container w-full flex flex-col mb-24">
      <div className="flex flex-col items-center justify-center">
        <div className={"text-4xl text-center lg:text-5xl font-bold " + sourceserifprofont}>
          Why <span className="text-[#1D4191]">Nest Nepal ?</span>
        </div>
        <div className="mt-4 max-w-[800px] font-[400] text-center text-md md:text-lg">
          With over 5 years of hosting experience, we focus on successful sites
          for web designers, developers, bloggers an online businesses. Our
          community and support helps you create a website fast and easy!
        </div>
      </div>
      <div className="w-full flex items-center justify-center">
        <div className="grid auto-rows-fr grid-cols-1 md:grid-cols-3 gap-16 mt-16 w-full">
          <div className="bg-[#B0926A] rounded-[30px] p-10">
            <Image width={100} height={100} src="/images/home/1.png" />
            <div
              className={"text-white text-3xl font-[600] mt-5 " + poppinsfont}
            >
              Renewal Cost
            </div>
            <div
              className={
                "text-white text-xl font-[400] mt-4 max-w-[250px] " +
                poppinsfont
              }
            >
              Renewal at same rate, While our competitors have high renewal
              rates
            </div>
          </div>
          <div className="bg-[#00434A] rounded-[30px] p-10">
            <Image width={100} height={100} src="/images/home/2.png" />
            <div
              className={"text-white text-3xl font-[600] mt-5 " + poppinsfont}
            >
              70% are Migrations
            </div>
            <div
              className={
                "text-white text-xl font-[400] mt-4 max-w-[250px] " +
                poppinsfont
              }
            >
              A majority of our customers have migrated from other hosts.
            </div>
          </div>
          <div className="bg-[#E4E4E4] rounded-[30px] p-10">
            <Image width={100} height={100} src="/images/home/3.png" />
            <div
              className={"text-black text-3xl font-[600] mt-5 " + poppinsfont}
            >
              99.99% Uptime
            </div>
            <div
              className={
                "text-black text-xl font-[400] mt-4 max-w-[250px] " +
                poppinsfont
              }
            >
              We partner with Cloudflare and utilize its global network of
              caching data center.
            </div>
          </div>
          <div className="bg-[#0C356A] rounded-[30px] p-10">
            <Image width={100} height={100} src="/images/home/4.png" />
            <div
              className={"text-white text-3xl font-[600] mt-5 " + poppinsfont}
            >
              Ultra-Fast Speed
            </div>
            <div
              className={
                "text-white text-xl font-[400] mt-4 max-w-[250px] " +
                poppinsfont
              }
            >
              Your website will load faster than ever because our servers are
              never overloaded.
            </div>
          </div>
          <div className="bg-[#E1AA74] rounded-[30px] p-10">
            <Image width={100} height={100} src="/images/home/5.png" />
            <div
              className={"text-white text-3xl font-[600] mt-5 " + poppinsfont}
            >
              24/7 Support
            </div>
            <div
              className={
                "text-white text-xl font-[400] mt-4 max-w-[250px] " +
                poppinsfont
              }
            >
              Our dedicated support team is available around the clock to help
              with any issues .
            </div>
          </div>
          <div className="bg-[#445D48] rounded-[30px] p-10">
            <Image width={100} height={100} src="/images/home/sec.webp" />
            <div
              className={"text-white text-3xl font-[600] mt-5 " + poppinsfont}
            >
              Top Security
            </div>
            <div
              className={
                "text-white text-xl font-[400] mt-4 max-w-[250px] " +
                poppinsfont
              }
            >
              Secured by Imunify360, Your website is secure and protected at
              Nest Nepal.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyNest;
