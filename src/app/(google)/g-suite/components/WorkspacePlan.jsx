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
          "text-center font-[700] text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50.4px] text-[#242424] py-12 max-w-3xl mx-auto " +
          montserratfont
        }
      >
        <h2>What’s So Great About Our Google Workspace Plans?</h2>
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
                className={"font-medium text-lg sm:text-xl py-3 " + poppinsfont}
              >
                Smart Calendars & Scheduling
              </p>
              <p
                className={
                  "font-light text-sm sm:text-base text-[#393939] max-w-xl " +
                  dmsansfont
                }
              >
                Coordinate meetings with smart calendar suggestions, room
                availability, and team event syncing.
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
                className={"font-medium text-lg sm:text-xl py-4 " + poppinsfont}
              >
                Enterprise-Grade Compliance
              </p>
              <p
                className={
                  "font-light text-sm sm:text-base text-[#393939] max-w-xl " +
                  dmsansfont
                }
              >
                Compliant with GDPR, ISO/IEC 27001, HIPAA, and more to
                prioritize data privacy.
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
                className={"font-medium text-lg sm:text-xl py-4 " + poppinsfont}
              >
                Flexible Plans for Any Business Size
              </p>
              <p
                className={
                  "font-light text-sm sm:text-base text-[#393939] max-w-xl " +
                  dmsansfont
                }
              >
                From startups to enterprises, choose the right plan tailored to
                your storage, security, and collaboration needs.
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
                className={"font-medium text-lg sm:text-xl py-4 " + poppinsfont}
              >
                Built-in Security & Admin Controls
              </p>
              <p
                className={
                  "font-light text-sm sm:text-base text-[#393939] max-w-xl " +
                  dmsansfont
                }
              >
                Advanced admin panel to manage users, permissions, 2FA, data
                loss prevention, and more.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkspacePlan;
