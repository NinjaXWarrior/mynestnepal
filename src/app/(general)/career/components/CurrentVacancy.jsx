import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";
import vacancyData from "./CurrentVacancy.json";
import Link from "next/link";
import { Briefcase } from "lucide-react";

const CurrentVacancy = () => {
  return (
    <div id="currentvacancy" className="container mt-20">
      <div className="flex flex-col w-full items-center justify-center">
        <h2 className={"font-[700] text-[22px] sm:text-4xl " + sourceserifprofont}>
          <span className="text-primaryBlue">Current</span> Vacancies.
        </h2>
        <h3
          className={
            "text-[#707070] font-[400] text-sm sm:text-[16px] mt-3 text-center " +
            poppinsfont
          }
        >
          If You Think You're a Fit, Apply Now! We're Eager to Hear from You.
        </h3>
      </div>
      <div className="w-full items-center justify-center flex">
        <div className="mt-10 bg-[#F5F5F5] rounded-[24px] px-10 py-10 flex flex-col items-center justify-center max-w-[1200px] w-full divide-y divide-gray-300">
          {vacancyData.length > 0 ? (
            vacancyData.map((vacancy, index) => (
              <div
                key={index}
                className={
                  vacancyData.length > 1
                    ? "w-full flex flex-col md:flex-row items-start gap-8 md:gap-0 md:items-center justify-between pb-8 last:pb-0 [&:not(:first-child)]:pt-8"
                    : "w-full flex flex-col md:flex-row items-start gap-8 md:gap-0 md:items-center justify-between py-4"
                }
              >
                <div className="flex items-start md:items-center gap-4">
                  <div className="w-[60px] h-[60px] min-w-[60px] min-h-[60px] bg-[rgba(24,24,179,0.2)] rounded-[12px] flex items-center justify-center">
                    <Briefcase size={26} strokeWidth={3} color="#1818B3" />
                  </div>
                  <div className="flex flex-col items-start justify-center gap-1">
                    <div
                      className={
                        "text-[#393939] font-[600] text-lg sm:text-[20px] " + poppinsfont
                      }
                    >
                      {vacancy.post}
                    </div>
                    <div
                      className={
                        "text-[#707070] font-[600] text-[14px] " + poppinsfont
                      }
                    >
                      {vacancy.location}
                    </div>
                  </div>
                </div>
                <Link
                  href={vacancy.applyLink}
                  className={
                    "bg-[#1818B3] py-[12px] px-[24px] text-white font-[500] text-[14.5px] transition-all ease-in-out duration-300 hover:scale-[1.04] rounded-md " +
                    poppinsfont
                  }
                >
                  {vacancy.buttonName}
                </Link>
              </div>
            ))
          ) : (
            <div className="w-full flex items-center justify-center">
              No Vacancies Found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CurrentVacancy;
