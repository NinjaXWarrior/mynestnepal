import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const CompanyVision = () => {
  return (
    <div className="container py-10 flex flex-col w-full items-start justify-center">
      <div
        className={
          `text-[#242424] font-[700] text-[36px] ` + sourceserifprofont
        }
      >
        Our Vision
      </div>
      <div
        className={
          "grid grid-cols-1 md:grid-cols-2 w-full gap-4 mt-4 font-[400] text-[16px] text-[#393939] leading-7 " +
          poppinsfont
        }
      >
        <div>
          Our vision at Nest Nepal is to be more than just a hosting service
          provider; we aim to be the catalyst for growth and success in the
          digital landscape. We envision a world where every idea, no matter how
          big or small, can thrive online. Through our innovative hosting
          solutions and unwavering commitment to customer satisfaction, we
          strive to make this vision a reality.
        </div>
        <div>
          We aspire to redefine the hosting experience, setting new standards of
          excellence and driving positive change in the industry. With a focus
          on continuous improvement and adaptation, we aim to anticipate and
          meet the evolving needs of our clients, enabling them to achieve their
          goals and realize their full potential online.
        </div>
      </div>
    </div>
  );
};

export default CompanyVision;
