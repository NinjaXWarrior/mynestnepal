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
            Benefits of <span className="text-primaryBlue">VPS</span> Hosting
          </div>

          <div className="py-5 px-1">Enhanced Performance</div>
          <div className="py-5 px-1">Scalability</div>
          <div className="py-5 px-1">Reliability</div>

          <div className="py-5 px-1">Customization</div>
          <div className="py-5 px-1">Quick Deployment</div>
          <div className="py-5 px-1">Cost-Effective</div>

          <div className="py-5 px-1">Security</div>
          <div className="py-5 px-1">Dedicated IP Address</div>
          <div className="py-5 px-1">Flexibility</div>

          <div className="py-5 px-1">Root Access</div>
          <div className="py-5 px-1">Resource Allocation</div>
          <div className="py-5 px-1">Ease of Management</div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
