import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Image from "next/image";
import React from "react";

const AllPlans = () => {
  return (
    <div className="bg-[#F5F5F5] w-full ">
      <div className="container flex flex-col items-center justify-center py-12">
        <div className={"font-bold text-4xl " + sourceserifprofont}>
          All Google Plans Included
        </div>
        <div className="mt-3 max-w-[1000px] text-center">
          A flexible, innovative solution for people and businesses with
          superior support and technical assistance to achieve more. Get Google
          Workspace for Improved Team Collaboration & Stay worry-free always.
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 w-full mt-10 gap-5">
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/gsuite/p1.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">Google Drive</div>
              <div className={"text-sm mt-2 leading-[26px] text-center md:text-start " + poppinsfont}>
                With this PC only app, precisely layout and style pictures,
                text, calendars, and border.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/gsuite/p2.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">Google Docs</div>
              <div className={"text-sm mt-2 leading-[26px] text-center md:text-start " + poppinsfont}>
                Create, Edit & Share Documents on the Go either Online or
                Offline.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/gsuite/p3.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">Google Calender</div>
              <div className={"text-sm mt-2 leading-[26px] text-center md:text-start " + poppinsfont}>
                Schedule your Meetings & Manage your time.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/gsuite/p4.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">Google Sheets</div>
              <div className={"text-sm mt-2 leading-[26px] text-center md:text-start " + poppinsfont}>
                Build, edit & Share Spreadsheets Online or Offline.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/gsuite/p5.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">Google Chat</div>
              <div className={"text-sm mt-2 leading-[26px] text-center md:text-start " + poppinsfont}>
                Real time, Real Conversation with Chat.
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row flex-nowrap md:flex-wrap items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px] py-12 px-8">
            <div className="basis-1/3">
              <Image
                src="/images/gsuite/p6.png"
                alt="df"
                width="100"
                height="100"
              />
            </div>
            <div className="basis-2/3 mt-4 md:mt-0">
              <div className="font-bold text-center md:text-start">Google Slides</div>
              <div className={"text-sm mt-2 leading-[26px] text-center md:text-start " + poppinsfont}>
                Present your ideas with google slides and stay on top in
                business
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllPlans;
