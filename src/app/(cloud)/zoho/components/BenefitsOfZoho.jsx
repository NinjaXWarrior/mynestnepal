import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BenefitsOfZoho() {
  return (
    <div id="benefits" className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] grid grid-cols-12 items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <div
          className={
            "px-3 col-span-12 md:col-span-3 text-center md:text-start text-[40px] font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All Zoho Plans consists of
        </div>
        <div className="flex col-span-12 md:col-span-9 flex-row flex-wrap p-3 gap-y-6 mt-6">
          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/zoho/p1.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Zoho Mails
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Secure email and collaboration for businesses, ensuring
              communication confidentiality.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/zoho/p2.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Zoho Cliq
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Team chat, audio, and video conferencing for effective
              collaboration.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/zoho/p3.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Zoho Workdrive
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Cloud file storage, collaboration, and document management for
              seamless workflow.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/zoho/p4.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Zoho Docs
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Online document editor and file sharing tool for collaborative
              work.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/zoho/p5.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Zoho Connect
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Social intranet connecting teams for enhanced communication and
              collaboration.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3 items-center">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/zoho/p6.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Zoho Meetings
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Online meeting and webinar platform with video conferencing
              features.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfZoho;
