import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import React from "react";

const WhatWeDo = () => {
  return (
    <div className="container my-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="px-2 flex flex-col items-start justify-center">
          <div
            className={"text-[18px] font-[400] text-[#393939] " + poppinsfont}
          >
            What we Do
          </div>
          <div
            className={
              "font-[900] text-[40px] text-[#393939] leading-[45px] mt-6 max-w-[350px] " +
              sourceserifprofont
            }
          >
            The Best <span className="text-[#1818B3]">Solution</span> for Your{" "}
            <span className="text-[#1818B3]">Business</span>.
          </div>
          <div className="mt-6 flex items-center justify-start">
            Explore All <MoveUpRight size={15} className="ms-2" />
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" width={40} height={40} />
            </div>
            <div
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Cloud Solutions
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Adaptable IT services, locally optimized for business efficiency.
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#1818B3] text-[18px] mt-6 flex items-center justify-start " +
              poppinsfont
            }
          >
            Learn More <MoveUpRight className="ms-3" />
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" width={40} height={40} />
            </div>
            <div
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Cloud Hosting
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Harnessing the cloud’s potential with our cutting-edge cloud hosting
            in Nepal.
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#1818B3] text-[18px] mt-6 flex items-center justify-start " +
              poppinsfont
            }
          >
            Learn More <MoveUpRight className="ms-3" />
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" width={40} height={40} />
            </div>
            <div
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Web Hosting
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Online storage for websites, tailored for local performance needs.
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#1818B3] text-[18px] mt-6 flex items-center justify-start " +
              poppinsfont
            }
          >
            Learn More <MoveUpRight className="ms-3" />
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" width={40} height={40} />
            </div>
            <div
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Ecommerce Hosting
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Secure and efficient hosting for online businesses in Nepal.
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#1818B3] text-[18px] mt-6 flex items-center justify-start " +
              poppinsfont
            }
          >
            Learn More <MoveUpRight className="ms-3" />
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" width={40} height={40} />
            </div>
            <div
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Reseller Hosting
            </div>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Empowering entrepreneurs with customizable hosting solutions in
            Nepal.
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#1818B3] text-[18px] mt-6 flex items-center justify-start " +
              poppinsfont
            }
          >
            Learn More <MoveUpRight className="ms-3" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;
