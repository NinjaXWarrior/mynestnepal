import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Image from "next/image";
import React from "react";

const AllPlans = () => {
  return (
    <div className="bg-[#F5F5F5] w-full " id="benefits">
      <div className="container flex flex-col items-center justify-center py-12">
        <div className={"font-bold text-4xl " + sourceserifprofont}>
          Choose Your Best Zoho Mail Plans
        </div>
        <div className="mt-3 max-w-[1000px] text-center">
          Our !-click app install makes it easy to build your site with the app
          you love. Need a CMS? Joomla and Drupal are yours for a click. You
          have 125+apps available with cPanel /Linux hosting
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 w-full mt-10 gap-5">
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/zoho/p1.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Zoho Mails
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                Secure, feature rich email for your business
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/zoho/p2.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Zoho Cliq
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                Instant messaging app for your team interaction
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/zoho/p3.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Zoho Workdrive
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                File storage and content collaboration platform for teams
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/zoho/p4.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Zoho Docs
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                Online word processing tool with real-time collaboration
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/zoho/p5.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Zoho Connect
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                Social Intranet that lets your organization communicate and work
                together efficiently
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/zoho/p6.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Zoho Meetings
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                Web conferencing solution to host online meetings
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllPlans;
