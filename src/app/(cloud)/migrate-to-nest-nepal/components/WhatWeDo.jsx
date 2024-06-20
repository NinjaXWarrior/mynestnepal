"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { ChevronDown } from "lucide-react";
import { ChevronUp } from "lucide-react";

const WhatWeDo = () => {
  const [showMore, setShowMore] = React.useState(false);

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
            Your <span className="text-primaryBlue">Website,</span> Moved with{" "}
            <span className="text-primaryBlue">Care !</span>.
          </h2>
          <div
            className={`text-[#707070] text-[18px] mt-4 max-w-[300px] ${poppinsfont}`}
          >
            Expert Solutions for Smooth and Hassle-Free Transfers
          </div>
          {/* <Link href="#plans" className="mt-6 flex items-center justify-start">
            Explore All <MoveUpRight size={15} className="ms-2" />
          </Link> */}
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#1818B3] flex items-center justify-center">
              <Image
                src="/images/migrate/w1.png"
                width={25}
                height={25}
                alt="Server Migration"
              />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Server Migration
            </h3>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Move your website to a new server without any downtime or data loss.
            This includes all files, databases, and configurations.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#1818B3] flex items-center justify-center">
              <Image
                src="/images/migrate/w2.png"
                width={30}
                height={30}
                alt="Database Migration"
              />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Database Migration
            </h3>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Safely transfer your website’s database to a new system, ensuring
            data integrity, minimal disruption & Top-notch Security.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#1818B3] flex items-center justify-center">
              <Image
                src="/images/migrate/w3.png"
                width={40}
                height={40}
                alt="cPanel Migration"
              />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              cPanel Migration
            </h3>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Move your website from one cPanel account to another, ensuring all
            files, databases, emails, and configurations are transferred
            seamlessly.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#1818B3] flex items-center justify-center">
              <Image
                src="/images/migrate/w4.png"
                width={30}
                height={30}
                alt="VPS Migration"
              />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              VPS Migration
            </h3>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Migrate your website to a new Virtual Private Server (VPS) to
            improve performance and scalability, ensuring minimal downtime.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#1818B3] flex items-center justify-center">
              <Image
                src="/images/migrate/w5.png"
                width={30}
                height={30}
                alt="CMS Migration"
              />
            </div>
            <h3
              className={
                "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              CMS Migration
            </h3>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
            }
          >
            Perform a full migration including platform, server, design, and
            domain, essentially rebuilding your website on a new foundation.
          </div>
        </div>
        {showMore && (
          <>
            <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
              <div className="flex items-center justify-start gap-3">
                <div className="w-[60px] h-[60px] rounded-[6px] bg-[#1818B3] flex items-center justify-center">
                  <Image
                    src="/images/migrate/w6.png"
                    width={30}
                    height={30}
                    alt="Platform Migration"
                  />
                </div>
                <h3
                  className={
                    "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                    poppinsfont
                  }
                >
                  Platform Migration
                </h3>
              </div>
              <div
                className={
                  "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
                }
              >
                Transition your website seamlessly from one platform to another,
                ensuring all your data, content, and functionality are
                preserved.
              </div>
            </div>
            <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
              <div className="flex items-center justify-start gap-3">
                <div className="w-[60px] h-[60px] rounded-[6px] bg-[#1818B3] flex items-center justify-center">
                  <Image
                    src="/images/migrate/w7.png"
                    width={30}
                    height={30}
                    alt="Domain Migration"
                  />
                </div>
                <h3
                  className={
                    "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                    poppinsfont
                  }
                >
                  Domain Migration
                </h3>
              </div>
              <div
                className={
                  "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
                }
              >
                Change your website's domain name and ensure that all links, SEO
                rankings, and traffic are properly redirected to the new domain.
              </div>
            </div>
            <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
              <div className="flex items-center justify-start gap-3">
                <div className="w-[60px] h-[60px] rounded-[6px] bg-[#1818B3] flex items-center justify-center">
                  <Image
                    src="/images/migrate/w8.png"
                    width={30}
                    height={30}
                    alt="Wordpress Migration"
                  />
                </div>
                <h3
                  className={
                    "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[50px] " +
                    poppinsfont
                  }
                >
                  WordPress Migration
                </h3>
              </div>
              <div
                className={
                  "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
                }
              >
                Transfer your WordPress site to a new host, domain, or server,
                ensuring all themes, plugins, and settings are retained.
              </div>
            </div>
          </>
        )}
      </div>
      <div className="relative mt-16">
        <div className="flex items-center justify-center w-full z-[2] relative">
          <button
            onClick={() => setShowMore(!showMore)}
            className={`border border-[#9C9CFF] text-[#9C9CFF] hover:text-primaryBlue hover:border-primaryBlue transition-all ease-in-out duration-300 rounded-lg px-3 py-2 text-[14px] flex items-center justify-center gap-1 bg-white ${poppinsfont}`}
          >
            {showMore ? "Show Less" : "Show More"}
            {showMore ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
        <div className="h-[1px] bg-[#E0E0FF] absolute top-[50%] -translate-y-[50%] w-full z-[1]">
          {" "}
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;
