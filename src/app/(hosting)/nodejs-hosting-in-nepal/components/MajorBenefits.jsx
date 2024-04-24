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
            Benefits of <span className="text-primaryBlue">Node.js</span> Hosting
          </h2>

          <div className="py-5 px-1">Scalability</div>
          <div className="py-5 px-1">Real-time applications</div>
          <div className="py-5 px-1">Speed</div>

          <div className="py-5 px-1">Single programming language</div>
          <div className="py-5 px-1">Rich ecosystem</div>
          <div className="py-5 px-1">Event-driven architecture</div>

          <div className="py-5 px-1">Package management (npm)</div>
          <div className="py-5 px-1">Cross-platform</div>
          <div className="py-5 px-1">Easy deployment</div>

          <div className="py-5 px-1">Microservices</div>
          <div className="py-5 px-1">Community support</div>
          <div className="py-5 px-1">Server-side rendering</div>
        </div>
      </div>
    </div>
  );
};

export default MajorBenefits;
