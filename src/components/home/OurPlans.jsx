import Image from "next/image";
import React from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";

function OurPlans() {
  return (
    <div className="container">
      <div className="w-full flex flex-col items-center justify-center my-20">
        <h2 className={"font-[700] text-5xl text-center " + sourceserifprofont}>
          Nest Nepal: <span className="text-primaryBlue">Best Web Hosting</span>{" "}
          in Nepal to Ever Exist.
        </h2>
        <div
          className={
            "mt-4 text-[#424B57] font-[400] text-[18px] max-w-[800px] text-center " +
            poppinsfont
          }
        >
          Nest Nepal is &#35;1 Best web hosting in Nepal packed with unlimited
          nvme-SSD Disk Space and bandwidth with free domain, SSL & Email
          accounts.
        </div>
      </div>
      <div className="flex w-full items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-10 max-w-[1300px]">
          <div>
            <div
              className="bg-[#FBFBFB] border-2 border-[#F2F2F2] rounded-[16px] p-8 text-[#393939] flex flex-col items-start justify-center h-full hover:scale-[1.03] transition-all ease-in-out duration-300"
              style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
            >
              <div className="w-full flex items-center justify-start gap-6">
                <div>
                  <Image
                    src="/images/hero/hp1.png"
                    width={60}
                    height={60}
                    alt="cloud hosting logo"
                  />
                </div>
                <h3
                  className={
                    "text-[#393939] font-[600] text-[28px] max-w-[100px] leading-[28px] " +
                    poppinsfont
                  }
                >
                  Cloud Hosting
                </h3>
              </div>
              <div className={"font-[400] mt-6 " + poppinsfont}>
                Harness the cloud’s potential with our cutting-edge cloud
                hosting in Nepal.
              </div>
              <Link
                href="/cloud-hosting"
                className={
                  "text-primaryBlue font-[400] text-[18px] mt-6 flex gap-2 items-center w-full justify-start " +
                  poppinsfont
                }
              >
                <div>Learn More </div>
                <MoveUpRight size={20} />
              </Link>
            </div>
          </div>
          <div>
            <div
              className="bg-[#FBFBFB] border-2 border-[#F2F2F2] rounded-[16px] p-8 text-[#393939] flex flex-col items-start justify-center h-full hover:scale-[1.03] transition-all ease-in-out duration-300"
              style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
            >
              <div className="w-full flex items-center justify-start gap-6">
                <div>
                  <Image
                    src="/images/hero/hp2.png"
                    width={60}
                    height={60}
                    alt="cloud hosting logo"
                  />
                </div>
                <h3
                  className={
                    "text-[#393939] font-[600] text-[28px] max-w-[100px] leading-[28px] " +
                    poppinsfont
                  }
                >
                  Cloud Solutions
                </h3>
              </div>
              <div className={"font-[400] mt-6 " + poppinsfont}>
                Scalable, efficient cloud solutions for seamless business
                operations and growth.
              </div>
              <div
                className={
                  "text-primaryBlue font-[400] text-[18px] mt-6 flex gap-2 items-center w-full justify-between " +
                  poppinsfont
                }
              >
                <div className="group relative w-full flex gap-2 items-center justify-start">
                  Learn More
                  <MoveUpRight size={20} />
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
                    <Image
                      src="/images/home/op1.png"
                      alt="Google Workspace"
                      width={20}
                      height={20}
                    />
                  </div>
                  <div className="bg-[#F2F2F2] rounded-[50%] h-[31px] w-[31px] flex items-center justify-center">
                    <Image
                      src="/images/home/op2.png"
                      alt="Microsoft 365"
                      width={20}
                      height={20}
                    />
                  </div>
                  <div className="bg-[#F2F2F2] rounded-[15px] h-[31px] w-[66px] flex items-center justify-center">
                    <Image
                      src="/images/home/op3.png"
                      alt="Zoho Mail"
                      width={43}
                      height={43}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div
              className="bg-[#FBFBFB] border-2 border-[#F2F2F2] rounded-[16px] p-8 text-[#393939] flex flex-col items-start justify-center h-full hover:scale-[1.03] transition-all ease-in-out duration-300"
              style={{ boxShadow: "0px 32px 80px 0px #00000014" }}
            >
              <div className="w-full flex items-center justify-start gap-6">
                <div>
                  <Image
                    src="/images/hero/hp3.png"
                    width={60}
                    height={60}
                    alt="cloud hosting logo"
                  />
                </div>
                <h3
                  className={
                    "text-[#393939] font-[600] text-[28px] max-w-[100px] leading-[28px] " +
                    poppinsfont
                  }
                >
                  VPS Hosting
                </h3>
              </div>
              <div className={"font-[400] mt-6 " + poppinsfont}>
                Supercharge your website with our high-performance VPS hosting .
              </div>
              <Link
                href="/nepal-based-vps-hosting"
                className={
                  "text-primaryBlue font-[400] text-[18px] mt-6 flex gap-2 items-center w-full justify-start " +
                  poppinsfont
                }
              >
                <div>Learn More </div>
                <MoveUpRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurPlans;
