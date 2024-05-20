import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const Benefits = () => {
  return (
    <div className="container w-full my-12 max-w-[1300px]" id="benefits">
      <div className="text-[20px] font-[400] bg-[#F2F2F2] text-center border-collapse">
        <div className="grid grid-cols-2 md:grid-cols-3 divide-x-2 divide-y-2">
          <h2
            className={
              "text-[48px] font-[700] col-span-2 md:col-span-3 bg-white pb-6 " +
              sourceserifprofont
            }
          >
            <span className="text-primaryBlue">Benefits </span> of Windows VPS
            Hosting
          </h2>

          <div className="py-5 px-1">Ease of Use</div>
          <div className="py-5 px-1">Compatibility</div>
          <div className="py-5 px-1">Remote Desktop Access</div>

          <div className="py-5 px-1">Scalability</div>
          <div className="py-5 px-1">Security</div>
          <div className="py-5 px-1">Dedicated Resources</div>

          <div className="py-5 px-1">Support for ASP.NET and MSSQL</div>
          <div className="py-5 px-1">Integration with Microsoft Products</div>
          <div className="py-5 px-1">Customization</div>

          <div className="py-5 px-1">24/7 Technical Support</div>
          <div className="py-5 px-1">Support for .NET Framework</div>
          <div className="py-5 px-1">Familiar Interface</div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
