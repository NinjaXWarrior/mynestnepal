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
            Benefits of <span className="text-primaryBlue">Python</span> Hosting
          </h2>

          <div className="py-5 px-1">Versatility</div>
          <div className="py-5 px-1">Wide library support</div>
          <div className="py-5 px-1">Scalability</div>

          <div className="py-5 px-1">Rapid development</div>
          <div className="py-5 px-1">Extensive framework options</div>
          <div className="py-5 px-1">Cross-platform compatibility</div>

          <div className="py-5 px-1">Community support</div>
          <div className="py-5 px-1">Machine learning capabilities</div>
          <div className="py-5 px-1">Web development</div>

          <div className="py-5 px-1">Data analysis</div>
          <div className="py-5 px-1">Easy Database Integration</div>
          <div className="py-5 px-1">Robust security features</div>
        </div>
      </div>
    </div>
  );
};

export default MajorBenefits;
