import React from "react";
import { dmsansfont } from "../font/dmsans";
import { poppinsfont } from "../font/poppins";
import Image from "next/image";

const WhyWork = () => {
  return (
    <div className="container">
      <div className="w-full flex flex-col items-center justify-center my-20">
        <h2 className={"font-[700] text-4xl text-center " + dmsansfont}>
          Why work with Nest Nepal?
        </h2>
        <div
          className={
            "mt-4 text-[#424B57] font-[400] text-[16px] max-w-[600px] text-center leading-7 " +
            poppinsfont
          }
        >
          Trusted by 7,500+ customers and powering 10,000+ websites, we drive
          business growth with reliable hosting, email, and security solutions.
        </div>
        <div className="mt-10 grid md:grid-cols-3 w-full gap-7 md:auto-rows-fr">
          <div className="bg-gradient-to-br from-[#FFC3C4] to-[#FFE3E3] rounded-xl p-6 flex flex-col items-start justify-between gap-5 h-full">
            <div
              className={`${poppinsfont} font-[500] text-[28px] text-white leading-9`}
            >
              Health Ministry to CAN — Government trusted Cloud Service Provider
            </div>
            <div className="mt-2">
              <Image
                src="/images/home/ww1.png"
                alt="cloud hosting logo"
                width={125}
                height={100}
              />
            </div>
            <div className="w-full flex items-center justify-end">
              <Image
                src="/images/home/ww2.png"
                alt="cloud hosting logo"
                width={150}
                height={100}
              />
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#F7F8FF] to-[#D9DFFF] rounded-xl flex flex-col items-start justify-between gap-5 h-full">
            <div
              className={`${poppinsfont} font-[500] text-[28px] text-black p-6 leading-9`}
            >
              Local Partner for Google, Microsoft, Zoho, Zoom & Adobe.
            </div>
            <div className="flex items-center justify-end w-full">
              <Image
                src="/images/home/ww3.png"
                alt="cloud hosting logo"
                width={300}
                height={100}
              />
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#F5F5F5] to-[#F5F5F5] rounded-xl p-6 flex flex-col items-start justify-center gap-5 h-full">
            <div>
              <Image
                src={"/images/home/ww4.png"}
                alt="cloud hosting logo"
                width={50}
                height={50}
              />
            </div>
            <div
              className={`${poppinsfont} font-[500] text-[28px] text-black leading-9`}
            >
              Beyond hosting: 10,000+ trust us for websites, emails, and more.
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#F5F5F5] to-[#F5F5F5] rounded-xl p-6 flex flex-col items-start justify-center gap-5 h-full">
            <div>
              <Image
                src={"/images/home/ww4.png"}
                alt="cloud hosting logo"
                width={50}
                height={50}
              />
            </div>
            <div
              className={`${poppinsfont} font-[500] text-[28px] text-black leading-9`}
            >
              Beyond hosting: 10,000+ trust us for websites, emails, and more.
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#FFC997] to-[#FFE5CE] rounded-xl p-6 grid md:grid-cols-2 items-center justify-start md:col-span-2 gap-5 h-full">
            <div
              className={`${poppinsfont} font-[500] text-[28px] text-black leading-9 order-2 md:order-1`}
            >
              Everything your business needs first—hosting, domains, email, and
              more.
            </div>
            <div className="order-1 md:order-2">
              <Image
                src={"/images/home/ww5.png"}
                alt="cloud hosting logo"
                width={1200}
                height={1200}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyWork;
