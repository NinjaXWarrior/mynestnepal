import Image from "next/image";
import React from "react";

import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";

const MigrationProcess = () => {
  return (
    <div className="container my-20">
      <div className="flex w-full items-center justify-center">
        <h2
          className={
            "font-[700] text-4xl text-center lg:text-start " + montserratfont
          }
        >
          How to <span className="text-[#2347EF]">Migrate</span> to{" "}
          <span className="text-[#2347EF]">Nest Nepal</span> ?
        </h2>
      </div>
      <div className="mt-20 w-full hidden lg:grid grid-cols-4 gap-8 items-center justify-center relative">
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-[700] relative " +
            poppinsfont
          }
        >
          01
          <div className="absolute w-[14px] h-[14px] bg-[#2347EF] rounded-[50%] z-[2]"></div>
        </div>
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-[700] relative " +
            poppinsfont
          }
        >
          02
          <div className="absolute w-[14px] h-[14px] bg-[#2347EF] rounded-[50%] z-[2]"></div>
        </div>
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-[700] relative " +
            poppinsfont
          }
        >
          03
          <div className="absolute w-[14px] h-[14px] bg-[#2347EF] rounded-[50%] z-[2]"></div>
        </div>
        <div
          className={
            "w-full flex flex-col items-center justify-center gap-4 text-[#F2F2F2] text-[70px] font-[700] relative " +
            poppinsfont
          }
        >
          04
          <div className="absolute w-[14px] h-[14px] bg-[#2347EF] rounded-[50%] z-[2]"></div>
        </div>
        <div className="absolute w-[77%] left-[50%] -translate-x-[50%] h-[1px] bg-[#C1C7D0] z-[1]"></div>
      </div>
      <div className="mt-16 lg:mt-8 w-full grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-center justify-center">
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <div>
            <Image
              src="/images/migrate/p1.png"
              width={40}
              height={40}
              alt="Contact Us"
            />
          </div>
          <h3
            className={"text-center font-[500] text-[20px] " + montserratfont}
          >
            Contact Us
          </h3>
          <div className={"text-center font-[300] text-[16px] " + dmsansfont}>
            Reach out to our team to discuss your website migration needs. We'll
            provide personalized guidance and assistance to help you get
            started.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <div>
            <Image
              src="/images/migrate/p2.png"
              width={40}
              height={40}
              alt="Migration Planning"
            />
          </div>
          <h3
            className={"text-center font-[500] text-[20px] " + montserratfont}
          >
            Migration Planning
          </h3>
          <div className={"text-center font-[300] text-[16px] " + dmsansfont}>
            Our experts will work with you to develop a customized migration
            plan tailored to your website's requirements, ensuring a seamless
            transition with minimal disruption.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <div>
            <Image
              src="/images/migrate/p3.png"
              width={40}
              height={40}
              alt="Migration Process"
            />
          </div>
          <h3
            className={"text-center font-[500] text-[20px] " + montserratfont}
          >
            Migration Process
          </h3>
          <div className={"text-center font-[300] text-[16px] " + dmsansfont}>
            Sit back and relax as we handle the migration process for you. Our
            team will take care of transferring your website's files, databases,
            and settings to our platform, ensuring everything is set up
            correctly.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <div>
            <Image
              src="/images/migrate/p4.png"
              width={40}
              height={40}
              alt="Post-Migration Support"
            />
          </div>
          <h3
            className={"text-center font-[500] text-[20px] " + montserratfont}
          >
            Post-Migration Support
          </h3>
          <div className={"text-center font-[300] text-[16px] " + dmsansfont}>
            Once the migration is complete, our support team will be on hand to
            assist with any questions or issues you may encounter. We're here to
            ensure your website remains up and running smoothly on our platform.
          </div>
        </div>
      </div>
    </div>
  );
};

export default MigrationProcess;
