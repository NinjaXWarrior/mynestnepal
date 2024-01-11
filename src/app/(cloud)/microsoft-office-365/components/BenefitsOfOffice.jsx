import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BenefitsOfOffice() {
  return (
    <div className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] flex flex-row flex-wrap items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <div
          className={
            "px-3 text-[40px] basis-full md:basis-3/4 xl:basis-1/5 font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All G-Suite Plans consists of
        </div>
        <div className="basis-full md:basis-4/5 flex flex-row flex-wrap p-3 gap-y-6 mt-6">
          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p1.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Create Visually Rich Publications
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              With this PC only app, precisely layout and style pictures, text,
              calendars, and border.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p2.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Flexible Subscription Model
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Office 365 offers various subscription plans, allowing you to
              choose the most suitable option.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p3.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Always Up-to-Date
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              With Office 365, you haveaccess to the latest versions of
              Microsoft Office applications.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p4.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Video Conferencing
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Meet via virtual meetings, chats, video conferences that will help
              you stay connected with your team.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p5.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Create Visually Rich Publications
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Your email, calendar, contacts and tasks at one place.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3 items-center">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/microsoft/p6.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Create Visually Rich Publications
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              With SharePoint, share and manage content, knowledge, and
              applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfOffice;
