import Image from "next/image";

import { poppinsfont } from "@/components/font/poppins";

function BenefitsOfGsuite() {
  return (
    <div id="benefits" className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] grid grid-cols-12 items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <h2
          className={
            "px-3 col-span-12 md:col-span-3 text-center md:text-start text-[40px] font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All G-Suite Plans consists of
        </h2>
        <div className="flex col-span-12 md:col-span-9 flex-row flex-wrap p-3 gap-y-6 mt-6">
          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/gsuite/p1.png"
              alt="Google Drive"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Google Drive
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Cloud-based storage service for storing, accessing, and sharing
              files seamlessly across devices.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/gsuite/p2.png"
              alt="Google Docs"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Google Docs
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Collaborative document editor enabling real-time editing,
              commenting, and version history tracking.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/gsuite/p3.png"
              alt="Google Calender"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Google Calender
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Calendar application for scheduling events, appointments, and
              sharing schedules with others.{" "}
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/gsuite/p4.png"
              alt="Google Sheets"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Google Sheets
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Online spreadsheet tool for creating, editing, and collaborating
              on spreadsheets in real-time.{" "}
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/gsuite/p5.png"
              alt="Google Chat"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Google Chat
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Messaging and collaboration platform integrated with Google
              Workspace for real-time communication.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3 items-center">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/gsuite/p6.png"
              alt="Google Slides"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Google Slides
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Presentation software facilitating collaborative creation and
              editing of slideshows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfGsuite;
