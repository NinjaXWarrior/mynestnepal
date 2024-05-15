import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const Benefits = () => {
  return (
    <div className="container w-full mt-14 mb-16 max-w-[1300px]" id="benefits">
      <div className="text-[20px] font-[400] bg-[#F2F2F2] text-center border-collapse">
        <div className="grid grid-cols-2 md:grid-cols-3 divide-x-2 divide-y-2">
          <h2
            className={
              "text-[48px] font-[700] col-span-2 md:col-span-3 bg-white pb-6 " +
              sourceserifprofont
            }
          >
            Benefits of <span className="text-primaryBlue">Cloud</span> Hosting
          </h2>

          <div className="py-5 px-1">Scalable resources</div>
          <div className="py-5 px-1">Improved performance & reliability</div>
          <div className="py-5 px-1">Increased security measures</div>

          <div className="py-5 px-1">Lower costs</div>
          <div className="py-5 px-1">Access from anywhere</div>
          <div className="py-5 px-1">High uptime</div>

          <div className="py-5 px-1">Disaster recovery options</div>
          <div className="py-5 px-1">Fully managed services</div>
          <div className="py-5 px-1">24/7 support</div>

          <div className="py-5 px-1">Focus on growing business</div>
          <div className="py-5 px-1">Automated software updates</div>
          <div className="py-5 px-1">Environmentally friendly solution</div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
