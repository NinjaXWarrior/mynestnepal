import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

const AllPlans = () => {
  return (
    <div className="bg-[#F5F5F5] w-full ">
      <div className="container flex flex-col items-center justify-center py-12">
        <div className={"font-bold text-4xl " + sourceserifprofont}>
          All Google Plans Included
        </div>
        <div className="mt-3 max-w-[1000px] text-center">
          A flexible, innovative solution for people and businesses with
          superior support and technical assistance to achieve more. Get Google
          Workspace for Improved Team Collaboration & Stay worry-free always.
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 w-full mt-10 gap-5">
          <div className="w-full flex items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px]">a</div>
          <div className="w-full flex items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px]">a</div>
          <div className="w-full flex items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px]">a</div>
          <div className="w-full flex items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px]">a</div>
          <div className="w-full flex items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px]">a</div>
          <div className="w-full flex items-center justify-center border-[#0000001F] border-md border-2 rounded-[16px]">a</div>
        </div>
      </div>
    </div>
  );
};

export default AllPlans;
