import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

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
          <h2
            className={
              "font-[900] text-[40px] text-[#393939] leading-[45px] mt-6 max-w-[350px] " +
              sourceserifprofont
            }
          >
            The Best <span className="text-primaryBlue">Solution</span> for Your{" "}
            <span className="text-primaryBlue">Business</span>.
          </h2>
          <Link href="#plans" className="mt-6 flex items-center justify-start">
            Explore All <MoveUpRight size={15} className="ms-2" />
          </Link>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" alt="Cloud Solutions" width={40} height={40} />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Cloud Solutions
            </h3>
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
              "text-primaryBlue font-[400] text-[18px] mt-6 flex items-center w-full justify-between " +
              poppinsfont
            }
          >
            <div className="group relative w-full flex items-center justify-start">
              Learn More
              <MoveUpRight size={20} className="ms-3" />
              <div
                className={
                  "hidden group-hover:flex flex-col absolute bg-white px-3 py-3 shadow-md rounded-lg z-[103] gap-2 text-[14px] -left-1 top-7 w-fit " +
                  poppinsfont
                }
              >
                <Link
                  href="/g-suite"
                  className="hover:bg-[#b2b2ff45] text-black hover:text-blue-900 p-2 rounded-lg cursor-pointer"
                >
                  Google Workspace
                </Link>
                <Link
                  href="/zoho"
                  className="hover:bg-[#b2b2ff45] text-black hover:text-blue-900 p-2 rounded-lg cursor-pointer"
                >
                  Zoho Workspace
                </Link>
                <Link
                  href="/microsoft-office-365"
                  className="hover:bg-[#b2b2ff45] text-black hover:text-blue-900 p-2 rounded-lg cursor-pointer"
                >
                  Microsoft Office 365
                </Link>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="bg-[#F2F2F2] rounded-[50%] h-[31px] w-[31px] flex items-center justify-center">
                <Image src="/images/home/op1.png" alt="Google Workspace" width={20} height={20} />
              </div>
              <div className="bg-[#F2F2F2] rounded-[50%] h-[31px] w-[31px] flex items-center justify-center">
                <Image src="/images/home/op2.png" alt="Microsoft 365" width={20} height={20} />
              </div>
              <div className="bg-[#F2F2F2] rounded-[15px] h-[31px] w-[66px] flex items-center justify-center">
                <Image src="/images/home/op3.png" alt="Zoho Mail" width={43} height={43} />
              </div>
            </div>
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" width={40} height={40} alt="Cloud Hosting" />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Cloud Hosting
            </h3>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Harnessing the cloud’s potential with our cutting-edge cloud hosting
            in Nepal.
          </div>
          <Link
            href="/cloud-hosting"
            className={
              "font-[400] leading-[24px] text-primaryBlue text-[18px] mt-6 flex items-center justify-start " +
              poppinsfont
            }
          >
            Learn More <MoveUpRight className="ms-3" />
          </Link>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" width={40} height={40} alt="Web Hosting" />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Web Hosting
            </h3>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Online storage for websites, tailored for local performance needs.
          </div>
          <Link
            href="/web-hosting"
            className={
              "font-[400] leading-[24px] text-primaryBlue text-[18px] mt-6 flex items-center justify-start " +
              poppinsfont
            }
          >
            Learn More <MoveUpRight className="ms-3" />
          </Link>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" width={40} height={40} alt="Ecommerce Hosting" />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Ecommerce Hosting
            </h3>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Secure and efficient hosting for online businesses in Nepal.
          </div>
          <Link
            href="/ecommerce-hosting-in-nepal"
            className={
              "font-[400] leading-[24px] text-primaryBlue text-[18px] mt-6 flex items-center justify-start " +
              poppinsfont
            }
          >
            Learn More <MoveUpRight className="ms-3" />
          </Link>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image src="/images/business/i2.png" width={40} height={40} alt="Reseller Hosting" />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Reseller Hosting
            </h3>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Empowering entrepreneurs with customizable hosting solutions in
            Nepal.
          </div>
          <Link
            href="/reseller-hosting"
            className={
              "font-[400] leading-[24px] text-primaryBlue text-[18px] mt-6 flex items-center justify-start " +
              poppinsfont
            }
          >
            Learn More <MoveUpRight className="ms-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;
