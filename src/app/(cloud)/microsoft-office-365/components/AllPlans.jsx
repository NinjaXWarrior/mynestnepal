import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Image from "next/image";
import React from "react";

const AllPlans = () => {
  return (
    <div className="bg-[#F5F5F5] w-full " id="benefits">
      <div className="container flex flex-col items-center justify-center py-12">
        <div className={"font-bold text-4xl " + sourceserifprofont}>
          Choose Your Best Microsoft Office 365 Plan{" "}
        </div>
        <div className="mt-3 max-w-[1000px] text-center">
          Our !-click app install makes it easy to build your site with the app
          you love. Need a CMS? Joomla and Drupal are yours for a click. You
          have 125+apps available with cPanel /Linux hosting
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 w-full mt-10 gap-5">
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/microsoft/p1.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Create Visually Rich Publications
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                With this PC only app, precisely layout and style pictures,
                text, calendars, and border.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/microsoft/p2.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Flexible Subscription Model
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                Office 365 offers various subscription plans, allowing you to
                choose the most suitable option.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/microsoft/p3.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Always Up-to-Date
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                With Office 365, you haveaccess to the latest versions of
                Microsoft Office applications.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/microsoft/p4.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Video Conferencing{" "}
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                Meet via virtual meetings, chats, video conferences that will
                help you stay connected with your team.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/microsoft/p5.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Create Visually Rich Publications
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                Your email, calendar, contacts and tasks at one place.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/microsoft/p6.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">
                Create Visually Rich Publications{" "}
              </div>
              <div
                className={
                  "text-sm mt-2 leading-[26px] text-center md:text-start " +
                  poppinsfont
                }
              >
                With SharePoint, share and manage content, knowledge, and
                applications.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllPlans;
