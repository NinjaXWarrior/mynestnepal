import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Image from "next/image";
import React from "react";

const WhyNest = () => {
  return (
    <div className="container w-full flex flex-col mb-24 mt-16" id="whynest">
      <div className="flex flex-col items-center justify-center">
        <div
          className={
            "text-4xl text-center lg:text-5xl font-bold " + sourceserifprofont
          }
        >
          What makes <span className="text-[#1D4191]">Nest Nepal ?</span> The #1
          Cloud host ?
        </div>
      </div>
      <div className="w-full flex items-center justify-center">
        <div className="grid auto-rows-fr grid-cols-1 md:grid-cols-3 gap-16 mt-16 w-full">
          <div className="bg-[#F5F5F5] rounded-[30px] p-10">
            <Image
              width={100}
              height={100}
              src="/images/cloud-hosting/i1.png"
            />
            <div
              className={"text-black text-3xl font-[600] mt-5 " + poppinsfont}
            >
              Scalability
            </div>
            <div
              className={
                "text-black text-xl font-[400] mt-4 max-w-[300px] " +
                poppinsfont
              }
            >
              We Offer seamless scalability, allowing users to easily scale
              their resources up or down based on their needs.{" "}
            </div>
          </div>
          <div className="bg-[#F5F5F5] rounded-[30px] p-10">
            <Image
              width={100}
              height={100}
              src="/images/cloud-hosting/i2.png"
            />
            <div
              className={"text-black text-3xl font-[600] mt-5 " + poppinsfont}
            >
              Managed Services
            </div>
            <div
              className={
                "text-black text-xl font-[400] mt-4 max-w-[300px] " +
                poppinsfont
              }
            >
              Implement advanced security measures, including firewalls, regular
              security audits, and malware detection, to protect websites from
              potential threats.
            </div>
          </div>
          <div className="bg-[#F5F5F5] rounded-[30px] p-10">
            <Image
              width={100}
              height={100}
              src="/images/cloud-hosting/i3.png"
            />
            <div
              className={"text-black text-3xl font-[600] mt-5 " + poppinsfont}
            >
              High Perfromance
            </div>
            <div
              className={
                "text-black text-xl font-[400] mt-4 max-w-[300px] " +
                poppinsfont
              }
            >
              We Offer 24/7 customer support with a knowledgeable and responsive
              team to assist with technical issues, inquiries, and other
              concerns.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyNest;
