import Image from "next/image";

import { poppinsfont } from "@/components/font/poppins";

function BenefitsOfOffice() {
  return (
    <div id="benefits" className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] grid grid-cols-12 items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <h2
          className={
            "px-3 col-span-12 md:col-span-3 text-center md:text-start text-[40px] font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All Microsoft Office 365 Plans consists of
        </h2>
        <div className="flex col-span-12 md:col-span-9 flex-row flex-wrap p-3 gap-y-6 mt-6">
          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p1.png"
              alt="Microsoft Word"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              MS Word
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Word processing application for creating, editing, and formatting
              documents.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p2.png"
              alt="Microsoft Excel"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              MS Excel
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Spreadsheet software for data analysis, calculations, and
              visualization.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p3.png"
              alt="Microsoft PowerPoint"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              MS PowerPoint
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Presentation software for designing and delivering dynamic
              slideshows.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p4.png"
              alt="Microsoft Teams"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              MS Teams
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Collaboration platform offering chat, video conferencing, file
              sharing, and project management.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p5.png"
              alt="Microsoft Outlook"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              MS Outlook
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Email client with calendar, task management, and contact
              organization features.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3 items-center">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p6.png"
              alt="Microsoft SharePoint"
              width={100}
              height={100}
            />
            <h4 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              MS SharePoint
            </h4>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Web-based collaboration platform for document management, team
              collaboration, and version control.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfOffice;
