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
          At Nest Nepal, our vision is to be the foremost provider of web
          hosting solutions, recognized not only for our technical expertise but
          also for our unwavering commitment to customer satisfaction. We
          envision a digital landscape where every individual and business has
          the resources they need to succeed online, and we are dedicated to
          playing a pivotal role in making that vision a reality.
        </div>
        <div>
          We aspire to be more than just a service provider; we aim to be a
          catalyst for growth and innovation in the online world.
        </div>
      </div>
    </div>
  );
};

export default CompanyVision;
