"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ContactPlan = () => {
  return (
    <div className="container  py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-8 ">
        <div className="row-span-2 grid grid-rows-2 justify-between bg-[#E6F5FF] rounded-xl">
          <div className=" flex flex-col justify-center items-center max-w-full lg:max-w-[350px]">
            <div>
              {" "}
              <Image
                src="/images/optimized/contact/live.svg"
                height={60}
                width={60}
                alt="live"
              />
              <p
                className={
                  "font-[600] text-lg sm:text-2xl leading-9 pt-6  " +
                  poppinsfont
                }
              >
                Live Chat
              </p>
              <p
                className={
                  "font-[400] text-sm sm:text-base leading-6 text-[#393939] sm:py-2 max-w-[280px] " +
                  dmsansfont
                }
              >
                Don't hesitate to reach out to us - whether by email, WhatsApp,
                or AI chat.
              </p>
              <div className={"flex mt-4 " + poppinsfont}>
                {/* <button
                  onClick={() => {
                    window?.$chatwoot.toggle();
                  }}
                  className="font-[600] text-base leading-5 text-center bg-black text-white px-10 sm:px-14 py-3 rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out "
                >
                  Chat Now
                </button> */}
                <Button
                  onClick={() => {
                    window?.$chatwoot.toggle();
                  }}
                  variant="blackbg"
                >
                  Chat Now
                </Button>
              </div>
            </div>
          </div>
          <div className="rounded-xl flex justify-end items-end ">
            <Image
              src="/images/optimized/contact/livebuttom.png"
              height={490}
              width={490}
              alt="phone"
              className="rounded-xl"
            />
          </div>
        </div>

        <div className="bg-[url('/images/optimized/contact/newfeedback.png')] bg-cover bg-center w-full h-[375px] rounded-xl">
          <p
            className={
              "font-[600] text-lg sm:text-xl md:text-2xl leading-9 tracking-wide text-center text-[#2F4F2F] pt-10 " +
              poppinsfont
            }
          >
            Suggest feedback
          </p>
        </div>
        <div className="bg-[url('/images/optimized/contact/emailus.png')] bg-cover bg-center w-full h-[375px] rounded-xl">
          <p
            className={
              "font-[600] text-lg sm:text-xl md:text-2xl leading-6 tracking-wide text-center text-[#5A4B00] pt-10 " +
              poppinsfont
            }
          >
            Email Us
          </p>
        </div>

        <div className="col-span-1 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 bg-gradient-to-r from-[#EFF8F7] to-[#F7F8FA33] to-20% rounded-xl ">
          <div className=" flex flex-col justify-center py-10 pl-10">
            <div>
              <p
                className={
                  "font-[600] text-lg sm:text-2xl leading-9 text-black " +
                  poppinsfont
                }
              >
                Contact Us
              </p>
              <p
                className={
                  "font-[400] text-sm sm:text-base leading-6 text-[#393939] py-2 max-w-[261px] " +
                  dmsansfont
                }
              >
                Our Team is Ready to Assist You - Dial Our Number for Instant
                Support and Solutions.
              </p>
              <div className="flex mt-3">
                {/* <Link
                  href={"tel:+977-981-511-1199"}
                  className={
                    "font-[600] text-sm leading-5 tracking-wide text-center bg-black text-white px-10 sm:px-14 py-3 rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out " +
                    poppinsfont
                  }
                >
                  Call Now
                </Link> */}
                <Button
                  href={"tel:+977-981-511-1199"}
                  variant="blackbg"
                  className=""
                >
                  Call Now
                </Button>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className=" absolute h-[95px] w-[95px] hidden lg:flex items-center justify-center rounded-full bg-white shadow-[0px_4px_4px_0px_#00000014] top-5 left-1/2 -translate-x-1/2 sm:-left-[3%]">
              <Image
                src="/images/optimized/contact/cont.png"
                height={65}
                width={65}
                alt="icon"
                className="contact image"
              />
            </div>
            <div className="lg:flex hidden md:mt-0">
              <Image
                src="/images/optimized/contact/contactbg.png"
                height={300}
                width={350}
                alt="background"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPlan;
