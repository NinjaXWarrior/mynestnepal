"use client";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function AfterHero() {
  return (
    <div>
      <section class="container pt-20 ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-16">
          <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out flex flex-col items-start justify-between">
            <div>
              <div className="flex items-center justify-start gap-4">
                <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
                  <Image src="/images/contact/i4.png" width={60} height={60} alt="Call us" />
                </div>
                <div className="flex flex-col items-start justify-center">
                  <div
                    className={
                      "text-[#393939] font-[600] text-[24px] leading-[24px] " +
                      poppinsfont
                    }
                  >
                    Call Us
                  </div>
                </div>
              </div>
              <div
                className={
                  "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
                }
              >
                Our Team is Ready to Assist You - Dial Our Number for Instant
                Support and Solutions.
              </div>
            </div>
            <Link
              href="tel:+977015917627"
              className={
                "mt-6 bg-[#242424] text-white rounded-[4px] w-full py-2 flex items-center justify-center text-[14px] font-[400] transition-all ease-in-out duration-300 hover:scale-105 " +
                poppinsfont
              }
            >
              Call : 01-5917627
            </Link>
          </div>
          <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out flex flex-col items-start justify-between">
            <div>
              <div className="flex items-center justify-start gap-4">
                <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
                  <Image src="/images/contact/i5.png" width={50} height={50} alt="Live Chat" />
                </div>
                <div className="flex flex-col items-start justify-center">
                  <div
                    className={
                      "text-[#393939] font-[600] text-[24px] leading-[24px] " +
                      poppinsfont
                    }
                  >
                    Live Chat
                  </div>
                </div>
              </div>
              <div
                className={
                  "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
                }
              >
                Instant Assistance: Engage with Us Through Live Chat Support for
                Real-Time Solutions and Support.
              </div>
            </div>
            <div
              onClick={() => {
                window?.$chatwoot.toggle();
              }}
              className={
                "mt-6 bg-[#242424] text-white rounded-[4px] w-full py-2 flex items-center justify-center text-[14px] font-[400] transition-all ease-in-out duration-300 cursor-pointer hover:scale-105 " +
                poppinsfont
              }
            >
              Chat Now
            </div>
          </div>
          <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out flex flex-col items-start justify-between">
            <div>
              <div className="flex items-center justify-start gap-4">
                <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
                  <Image src="/images/contact/i6.png" width={50} height={50} alt="Email Us" />
                </div>
                <div className="flex flex-col items-start justify-center">
                  <div
                    className={
                      "text-[#393939] font-[600] text-[24px] leading-[24px] " +
                      poppinsfont
                    }
                  >
                    Email Us
                  </div>
                </div>
              </div>
              <div
                className={
                  "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
                }
              >
                Reach Out via Email for Quick Assistance and Reliable Support
                from Our Team
              </div>
            </div>
            <Link
              href="mailto: support@nestnepal.com"
              className={
                "mt-6 bg-[#242424] text-white rounded-[4px] w-full py-2 flex items-center justify-center text-[14px] font-[400] transition-all ease-in-out duration-300 hover:scale-105 " +
                poppinsfont
              }
            >
              Email : support@nestnepal.com
            </Link>
          </div>
        </div>
        <div>
          <h1
            className={
              "font-[400] tracking-wider block text-center text-[16px] text-[#393939] " +
              poppinsfont
            }
          >
            CONTACT PRESS, MEDIA AND LEGAL
          </h1>
          <p
            class={
              "md:text-center font-[700] text-4xl md:text-6xl leading-[42px] md:leading-[72px] mt-2 mb-10 text-[#393939] " +
              sourceserifprofont
            }
          >
            Email specific programs & offices.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mt-12">
          <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
            <div className="flex items-center justify-start gap-3">
              <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
                <Image src="/images/contact/i1.png" width={60} height={60} alt="Press & Media" />
              </div>
              <div className="flex flex-col items-start justify-center">
                <div
                  className={
                    "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[100px] " +
                    poppinsfont
                  }
                >
                  Press & Media
                </div>
              </div>
            </div>
            <div
              className={
                "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
              }
            >
              If you’re a member of the press or have press and media questions,
              please email:{" "}
              <Link
                href="mailto:press@nestnepal.com"
                className="text-[#1818B3]"
              >
                press@nestnepal.com
              </Link>
            </div>
          </div>
          <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
            <div className="flex items-center justify-start gap-3">
              <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
                <Image src="/images/contact/i2.png" width={60} height={60} alt="Affiliate Program" />
              </div>
              <div className="flex flex-col items-start justify-center">
                <div
                  className={
                    "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[100px] " +
                    poppinsfont
                  }
                >
                  Affiliate Program
                </div>
              </div>
            </div>
            <div
              className={
                "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
              }
            >
              For any questions about our affiliate program, please email:{" "}
              <Link
                href="mailto:press@nestnepal.com"
                className="text-[#1818B3]"
              >
                affiliates@nestnepal.com
              </Link>
            </div>
          </div>
          <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
            <div className="flex items-center justify-start gap-3">
              <div className="w-[60px] h-[60px] rounded-[6px] bg-transparent flex items-center justify-center">
                <Image src="/images/contact/i3.png" width={50} height={50} alt="Legal Acts" />
              </div>
              <div className="flex flex-col items-start justify-center">
                <div
                  className={
                    "text-[#393939] font-[600] text-[24px] leading-[24px] max-w-[100px] " +
                    poppinsfont
                  }
                >
                  Legal Acts
                </div>
              </div>
            </div>
            <div
              className={
                "font-[400] leading-[24px] text-[#424B57] mt-6 " + poppinsfont
              }
            >
              Please review our{" "}
              <Link href="/terms-of-service" className="text-[#1818B3]">
                terms of service
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="text-[#1818B3]">
                privacy policy
              </Link>
              . For all other legal questions email:{" "}
              <Link
                href="mailto:press@nestnepal.com"
                className="text-[#1818B3]"
              >
                legal@nestnepal.com
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AfterHero;
