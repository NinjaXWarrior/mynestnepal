import React from "react";
import Image from "next/image";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";

const EmpowerTeam = () => {
  return (
    <div className="container pb-12">
      <div className="flex flex-col items-center justify-center text-center">
        <h2
          className={
            "text-[22px] sm:text-3xl lg:text-4xl lg:leading-[50px] font-[700] max-w-3xl text-[#242424] " +
            montserratfont
          }
        >
          Empower your Team to Collaborate, Create, and Succeed
        </h2>
        <p
          className={
            "max-w-[800px] text-[#000000] text-sm sm:text-base leading-7 py-6 " +
            dmsansfont
          }
        >
          Google Workspace in Nepal—featuring Gmail, Docs, Drive, Calendar, and
          Meet—helps businesses collaborate securely from anywhere, on any
          device. As a trusted Google Partner in Nepal, we ensure seamless
          setup, support, and scalability for your growing team.
        </p>
        <p
          className={
            "font-[600] text-base sm:text-lg text-[#595959] mb-8 " + poppinsfont
          }
        >
          Google Workspace includes:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-10">
          <Image
            src="/images/optimized/google-partner/gmail.png"
            alt="Gmail"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/drive.png"
            alt="Drive"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/meet.png"
            alt="Meet"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/calendar.png"
            alt="Calendar"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/chat.png"
            alt="Chat"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/docs.png"
            alt="Docs"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/sheets.png"
            alt="Sheets"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/slides.png"
            alt="Slides"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/star.png"
            alt="Star"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/currents.png"
            alt="Currents"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/keep.png"
            alt="Keep"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/sites.png"
            alt="Sites"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/forms.png"
            alt="Forms"
            width={96}
            height={96}
          />
          <Image
            src="/images/optimized/google-partner/admin.png"
            alt="Admin"
            width={96}
            height={96}
          />
        </div>
      </div>
    </div>
  );
};

export default EmpowerTeam;
