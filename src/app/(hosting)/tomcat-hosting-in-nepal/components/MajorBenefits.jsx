import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const MajorBenefits = () => {
  return (
    <div className="container w-full mt-16 mb-20 max-w-[1300px]" id="benefits">
      <div className="text-[20px] font-[400] bg-[#F2F2F2] text-center border-collapse">
        <div className="grid grid-cols-2 md:grid-cols-3 divide-x-2 divide-y-2">
          <h2
            className={
              "text-[48px] font-[700] col-span-2 md:col-span-3 bg-white pb-6 " +
              sourceserifprofont
            }
          >
            Benefits of <span className="text-primaryBlue">Tomcat</span> Hosting
          </h2>

          <div className="py-5 px-1">Java Servlet and JSP Support</div>
          <div className="py-5 px-1">Open Source</div>
          <div className="py-5 px-1">Scalability</div>

          <div className="py-5 px-1">Flexibility</div>
          <div className="py-5 px-1">Security</div>
          <div className="py-5 px-1">Reliable Performance</div>

          <div className="py-5 px-1">Cross-Platform Compatibility</div>
          <div className="py-5 px-1">Easy Configuration</div>
          <div className="py-5 px-1">Robust Monitoring Tools</div>

          <div className="py-5 px-1">Compatibility with Apache</div>
          <div className="py-5 px-1">Active Community</div>
          <div className="py-5 px-1">Cost-Effective</div>
        </div>
      </div>
    </div>
  );
};

export default MajorBenefits;
