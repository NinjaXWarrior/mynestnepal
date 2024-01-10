import Image from "next/image";
import React from "react";
import { sourceserifprofont } from "../font/sourceserifpro";
import { poppinsfont } from "../font/poppins";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";

function HostingPlans() {
  return (
    <div className="container">
      <div className="w-full flex flex-col items-center justify-center my-20">
        <div
          className={"font-[700] text-5xl text-center " + sourceserifprofont}
        >
          Nest Nepal: <span className="text-[#1818B3]">Best Web Hosting</span>{" "}
          in Nepal to Ever Exist.
        </div>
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
      {/* <div>
        <div className="box-group">
          <div className="box box1">
            <div className="box-content">
              <div className="image-logo">
                <Image
                  src="/vps.png"
                  alt="Wordpress logo"
                  height={100}
                  width={100}
                />
              </div>

              <div className="box-title">VPS Hosting</div>

              <div className="box-text">
                Supercharge your website with our high-performance VPS hosting
                solutions.
                <button className="learn-more">Learn more</button>
              </div>
            </div>
          </div>

          <div className="box box2">
            <div className="box-content">
              <div className="image-logo">
                <Image
                  src="/group.png"
                  alt="Wordpress logo"
                  height={100}
                  width={100}
                />
              </div>

              <div className="box-title">Cloud Hosting</div>

              <div className="box-text">
                Harness the cloud’s potential with our cutting-edge cloud
                hosting in Nepal.
                <button className="learn-more learn-more2">Learn more</button>
              </div>
            </div>
          </div>

          <div className="box box3">
            <div className="box-content">
              <div className="image-logo">
                <Image
                  src="/wordpress.png"
                  alt="Wordpress logo"
                  height={100}
                  width={100}
                />
              </div>

              <div className="box-title">VPS Hosting</div>

              <div className="box-text">
                Harness the cloud’s potential with our cutting-edge cloud
                hosting in Nepal.
                <button className="learn-more learn-more2">Learn more</button>
              </div>
            </div>
          </div>
        </div>
      </div> */}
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
                <div
                  className={
                    "text-[#393939] font-[600] text-[28px] max-w-[100px] leading-[28px] " +
                    poppinsfont
                  }
                >
                  Cloud Hosting
                </div>
              </div>
              <div className={"font-[400] mt-6 " + poppinsfont}>
                Harness the cloud’s potential with our cutting-edge cloud
                hosting in Nepal.
              </div>
              <Link
                href="/cloud-hosting"
                className={
                  "text-[#1818B3] font-[400] text-[18px] mt-6 flex gap-2 items-center w-full justify-start " +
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
                <div
                  className={
                    "text-[#393939] font-[600] text-[28px] max-w-[100px] leading-[28px] " +
                    poppinsfont
                  }
                >
                  Cloud Solutions
                </div>
              </div>
              <div className={"font-[400] mt-6 " + poppinsfont}>
                Harness the cloud’s potential with our cutting-edge cloud
                hosting in Nepal.
              </div>
              <div
                className={
                  "text-[#1818B3] font-[400] text-[18px] mt-6 flex gap-2 items-center w-full justify-start " +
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
                <div
                  className={
                    "text-[#393939] font-[600] text-[28px] max-w-[100px] leading-[28px] " +
                    poppinsfont
                  }
                >
                  VPS Hosting
                </div>
              </div>
              <div className={"font-[400] mt-6 " + poppinsfont}>
                Supercharge your website with our high-performance VPS hosting .
              </div>
              <Link
                href="/nepal-based-vps-hosting"
                className={
                  "text-[#1818B3] font-[400] text-[18px] mt-6 flex gap-2 items-center w-full justify-start " +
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

export default HostingPlans;
