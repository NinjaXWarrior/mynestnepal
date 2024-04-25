import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const CompanyText = () => {
  return (
    <div className="container py-10 flex flex-col w-full items-start justify-center">
      <div
        className={
          `text-[#242424] font-[700] text-[36px] ` + sourceserifprofont
        }
      >
        Our Mission
      </div>
      <div
        className={
          "grid grid-cols-1 md:grid-cols-2 w-full gap-4 mt-4 font-[400] text-[16px] text-[#393939] leading-7 " +
          poppinsfont
        }
      >
        <div>
          At Nest Nepal, our mission is to empower individuals and businesses
          with reliable, secure, and innovative hosting solutions. We believe in
          harnessing the power of technology to simplify the online journey for
          our clients. By offering cutting-edge services and unparalleled
          support, we strive to exceed expectations and ensure a seamless
          hosting experience for every customer.
        </div>
        <div>
          Our commitment to excellence drives us to continuously improve and
          innovate, ensuring that we remain at the forefront of the industry.
          With a customer-centric approach inherent in everything we do, we aim
          to build lasting relationships and become the preferred choice for web
          hosting solutions.
        </div>
      </div>
    </div>
  );
};

export default CompanyText;
