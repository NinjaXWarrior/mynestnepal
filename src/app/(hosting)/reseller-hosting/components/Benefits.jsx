import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const Benefits = () => {
  return (
    <div className="container w-full my-12 max-w-[1300px]" id="benefits">
      <div className="text-[20px] font-[400] bg-[#F2F2F2] text-center border-collapse">
        <div className="grid grid-cols-2 md:grid-cols-3 divide-x-2 divide-y-2">
          <div
            className={
              "text-[48px] font-[700] col-span-2 md:col-span-3 bg-white pb-6 " +
              sourceserifprofont
            }
          >
            Benefits of <span className="text-primaryBlue">Reseller</span> Hosting
          </div>

          <div className="py-5 px-1">Revenue Generation</div>
          <div className="py-5 px-1">Brand Customization</div>
          <div className="py-5 px-1">Resource Scalability</div>

          <div className="py-5 px-1">Cost-Efficiency</div>
          <div className="py-5 px-1">Technical Support</div>
          <div className="py-5 px-1">Diverse Service Offerings</div>

          <div className="py-5 px-1">Flexibility</div>
          <div className="py-5 px-1">Centralized Control Panel</div>
          <div className="py-5 px-1">Infrastructure Reliability</div>

          <div className="py-5 px-1">Business Expansion</div>
          <div className="py-5 px-1">Backup and Security Features</div>
          <div className="py-5 px-1">Profit Margins</div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
