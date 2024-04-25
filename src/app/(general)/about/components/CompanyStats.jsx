import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { Calendar } from "lucide-react";
import { Users } from "lucide-react";
import { Settings } from "lucide-react";
import { Smile } from "lucide-react";
import React from "react";

const CompanyStats = () => {
  return (
    <div className="bg-[#F5F5F5] py-10">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 items-center justify-center gap-8">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="w-[60px] h-[60px] rounded-[50%] bg-[#1818b332] flex items-center justify-center">
              <Calendar size={24} strokeWidth={3} />
            </div>
            <div
              className={
                "text-[#1818B3] font-[700] text-[48px] leading-6 " +
                sourceserifprofont
              }
            >
              05 +
            </div>
            <div
              className={"text-[#707070] font-[400] text-[12px] " + poppinsfont}
            >
              Years Of Experience
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="w-[60px] h-[60px] rounded-[50%] bg-[#1818b332] flex items-center justify-center">
              <Users size={24} strokeWidth={3} />
            </div>
            <div
              className={
                "text-[#1818B3] font-[700] text-[48px] leading-6 " +
                sourceserifprofont
              }
            >
              50 +
            </div>
            <div
              className={"text-[#707070] font-[400] text-[12px] " + poppinsfont}
            >
              Skilled Employees
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="w-[60px] h-[60px] rounded-[50%] bg-[#1818b332] flex items-center justify-center">
              <Settings size={24} strokeWidth={3} />
            </div>
            <div
              className={
                "text-[#1818B3] font-[700] text-[48px] leading-6 " +
                sourceserifprofont
              }
            >
              17
            </div>
            <div
              className={"text-[#707070] font-[400] text-[12px] " + poppinsfont}
            >
              Services Provided
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="w-[60px] h-[60px] rounded-[50%] bg-[#1818b332] flex items-center justify-center">
              <Smile size={24} strokeWidth={3} />
            </div>
            <div
              className={
                "text-[#1818B3] font-[700] text-[48px] leading-6 " +
                sourceserifprofont
              }
            >
              5000 +
            </div>
            <div
              className={"text-[#707070] font-[400] text-[12px] " + poppinsfont}
            >
              Services Provided
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyStats;
