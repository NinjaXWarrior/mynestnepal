import Image from "next/image";
import React from "react";

import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import { GoogleWorkspaceWord } from "../../g-suite/components/NewHero";

const WhatIsGCP = () => {
  return (
    <div className="container my-8 sm:my-20">
      <div className="w-full grid grid-cols-12 gap-4 lg:gap-0 items-center justify-center">
        <div className="col-span-12 lg:col-span-3">
          <div
            className={
              "font-bold text-[22px] sm:text-4xl text-center lg:text-start sm:leading-[44px] md:leading-[48px] " +
              montserratfont
            }
          >
            <h2>
              What is{" "}
              <span className=""><GoogleWorkspaceWord showWorkspace={false} /> <span className="text-[#1A73E8]">Cloud</span> Console ?</span>
            </h2>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-2"></div>
        <div
          className={
            "col-span-12 lg:col-span-7 font-[400] text-sm sm:text-[16px] text-[#424B57] sm:leading-[28px] text-center lg:text-start "
          }
        >
          Google Cloud Console provides the robust capabilities that streamline
          operations, enhance collaboration, and provide actionable insights for
          data-driven decision-making. Join us as we guide you through the
          intricacies of Google Cloud Console, making cloud management a
          seamless and accessible experience for all users visiting our website.
        </div>
      </div>
      <div className="mt-20 w-full hidden lg:grid grid-cols-4 gap-8 items-center justify-center relative">
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-bold relative " +
            poppinsfont
          }
        >
          01
          <div className="absolute w-[14px] h-[14px] bg-[#4969FF] rounded-[50%] z-[2]"></div>
        </div>
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-bold relative " +
            poppinsfont
          }
        >
          02
          <div className="absolute w-[14px] h-[14px] bg-[#4969FF] rounded-[50%] z-[2]"></div>
        </div>
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-bold relative " +
            poppinsfont
          }
        >
          03
          <div className="absolute w-[14px] h-[14px] bg-[#4969FF] rounded-[50%] z-[2]"></div>
        </div>
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-bold relative " +
            poppinsfont
          }
        >
          04
          <div className="absolute w-[14px] h-[14px] bg-[#4969FF] rounded-[50%] z-[2]"></div>
        </div>
        <div className="absolute w-[77%] left-[50%] -translate-x-[50%] h-[1px] bg-[#C1C7D0] z-[1]"></div>
      </div>
      <div className="mt-16 lg:mt-8 w-full grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-center justify-center">
        <div className="w-full flex flex-col items-center justify-start gap-4 h-full">
          <div>
            <Image
              src="/images/optimized/google-cloud-console/i1.png"
              width={40}
              height={40}
              alt="Manage Resources"
            />
          </div>
          <div
            className={"text-center font-semibold text-[20px] " + montserratfont}
          >
            Manage Resources
          </div>
          <div
            className={
              "text-center font-[300] text-sm sm:text-[16px] leading-[26px] " +
              dmsansfont
            }
          >
            Users have the ability to create, edit, and delete various cloud
            resources like virtual machines, storage containers, databases, and
            similar items.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-start gap-4 h-full">
          <div>
            <Image
              src="/images/optimized/google-cloud-console/i2.png"
              width={40}
              height={40}
              alt="Analyze Data"
            />
          </div>
          <div
            className={"text-center font-semibold text-[20px] " + montserratfont}
          >
            Analyze Data
          </div>
          <div
            className={
              "text-center font-[300] text-sm sm:text-[16px] leading-[26px] " +
              dmsansfont
            }
          >
            Utilize Google Cloud's analytics and machine learning tools,
            including BigQuery for large datasets and AI/ML APIs for integrating
            machine learning.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-start gap-4 h-full">
          <div>
            <Image
              src="/images/optimized/google-cloud-console/i3.png"
              width={40}
              height={40}
              alt="Monitor Services"
            />
          </div>
          <div
            className={"text-center font-semibold text-[20px] " + montserratfont}
          >
            Monitor Services
          </div>
          <div
            className={
              "text-center font-[300] text-sm sm:text-[16px] leading-[26px] " +
              dmsansfont
            }
          >
            It provides tools for monitoring the performance and health of
            deployed services, including logs, metrics, and other diagnostic
            information.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-start gap-2 sm:gap-4 h-full">
          <div>
            <Image
              src="/images/optimized/google-cloud-console/i4.png"
              width={40}
              height={40}
              alt="Deploy Applications"
            />
          </div>
          <div
            className={"text-center font-semibold text-[20px] " + montserratfont}
          >
            Deploy Applications
          </div>
          <div
            className={
              "text-center font-[300] text-sm sm:text-[16px] leading-[26px] " +
              dmsansfont
            }
          >
            Users deploy and manage applications on Google Cloud, utilizing
            services such as Google App Engine, Kubernetes Engine, and other
            resources.
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIsGCP;
