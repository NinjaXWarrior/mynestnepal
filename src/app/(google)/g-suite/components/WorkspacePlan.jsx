import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const WorkspacePlan = () => {
  return (
    <div className="container my-12">
      <div
        className={
          "text-center font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-5xl sm:leading-[44px] md:leading-[50.4px] text-[#242424] py-12 max-w-3xl mx-auto "
        }
      >
        <h2>Why Choose Our Google Workspace Plans? </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grid grid-rows-2 sm:grid-rows-10 gap-6">
          <div className="sm:row-span-6 flex flex-col justify-between items-center bg-[#FEF7E0] p-8 rounded-2xl">
            <Image
              src="/images/optimized/g-suite/grid1.png"
              height={407}
              width={476}
              alt="Smart Calendars"
            />
            <div className="flex flex-col justify-center items-center text-center">
              <p
                className={"font-medium text-lg sm:text-xl py-3 "}
              >
               Smart Calendar & Scheduling Tools
              </p>
              <p
                className={
                  "font-light text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
                Simplify meetings with smart scheduling, shared calendars, and seamless team coordination.

              </p>
            </div>
          </div>
          <div className="sm:row-span-4 flex flex-col justify-between items-center bg-[#FCE8E6] p-8 rounded-2xl">
            <Image
              src="/images/optimized/g-suite/grid3.png"
              height={162}
              width={253}
              alt="Compliance"
            />
            <div className="flex flex-col justify-between items-center text-center">
              <p
                className={"font-medium text-lg sm:text-xl py-4 "}
              >
                 Enterprise-Grade Security & Compliance 
              </p>
              <p
                className={
                  "font-light text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
               Advanced protection with GDPR, ISO 27001, HIPAA, and enterprise security compliance support. 


              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-rows-2 sm:grid-rows-10 gap-6">
          <div className="sm:row-span-4 flex flex-col justify-between items-center bg-[#FCE8E6] p-8 rounded-2xl">
            <Image
              src="/images/optimized/g-suite/grid2.png"
              height={188}
              width={308}
              alt="Flexible Plans"
            />
            <div className="flex flex-col justify-center items-center text-center">
              <p
                className={"font-medium text-lg sm:text-xl py-4 "}
              >
            Flexible Plans for Every Business 

              </p>
              <p
                className={
                  "font-light text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
               Scalable Google Workspace plans in Nepal for startups, teams, and growing businesses.


              </p>
            </div>
          </div>
          <div className="sm:row-span-6 flex flex-col justify-between items-center bg-[#FEF7E0] p-8 rounded-2xl">
            <Image
              src="/images/optimized/g-suite/grid4.png"
              height={450}
              width={550}
              alt="Security Controls"
            />
            <div className="flex flex-col justify-center items-center text-center">
              <p
                className={"font-medium text-lg sm:text-xl py-4 "}
              >
                Advanced Admin Controls & User Management

              </p>
              <p
                className={
                  "font-light text-sm sm:text-base text-[#393939] max-w-xl "
                }
              >
               Manage users, permissions, devices, and security settings from one powerful admin dashboard.

              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkspacePlan;
