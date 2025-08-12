import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

const WhyNest = () => {
  return (
    <div className="container my-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="px-2 flex flex-col items-start justify-center">
          <div
            className={"text-[18px] font-[400] text-[#393939] " + poppinsfont}
          >
            Why Join Us ?{" "}
          </div>
          <h2
            className={
              "font-[900] text-lg sm:text-3xl sm:text-[40px] text-[#393939] leading-[44px] mt-3 sm:mt-6 max-w-[350px] " +
              sourceserifprofont
            }
          >
            Nest Nepal <span className="text-primaryBlue">Values</span> .
          </h2>
          <h3
            className={
              "text-[#424B57] text-sm sm:text-base font-[400] sm:mt-6 " +
              poppinsfont
            }
          >
            At Nest Nepal, we keep it real. We're all about honesty,
            trustworthiness, and personal connections. No corporate mumbo jumbo
            here, just genuine values.
          </h3>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image
                src="/images/optimized/career/i1.png"
                width={40}
                height={40}
                alt="Work-Life Balance"
              />
            </div>
            <p
              className={
                "text-[#393939] font-[600] text-lg sm:text-[24px] leading-[24px] max-w-[125px] " +
                poppinsfont
              }
            >
              Work-Life Balance
            </p>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-sm sm:text-base text-[#424B57] mt-3 sm:mt-6 " +
              poppinsfont
            }
          >
            Enjoy flexible work arrangements and benefits that prioritize your
            well-being, ensuring a healthy balance between work and life.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image
                src="/images/optimized/career/i2.png"
                width={40}
                height={40}
                alt="Personal Growth"
              />
            </div>
            <p
              className={
                "text-[#393939] font-[600] text-lg sm:text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Personal Growth
            </p>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-sm sm:text-base text-[#424B57] mt-3 sm:mt-6 " +
              poppinsfont
            }
          >
            Experience opportunities for professional development and
            advancement, tailored to your skills and aspirations.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image
                src="/images/optimized/career/i3.png"
                width={40}
                height={40}
                alt="Meaningful Work"
              />
            </div>
            <p
              className={
                "text-[#393939] font-[600] text-lg sm:text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Meaningful Work
            </p>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-sm sm:text-base text-[#424B57] mt-3 sm:mt-6 " +
              poppinsfont
            }
          >
            Contribute to projects that matter, knowing that your efforts are
            making a real difference in the lives of our customers.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image
                src="/images/optimized/career/i4.png"
                width={40}
                height={40}
                alt="Community Engagement"
              />
            </div>
            <p
              className={
                "text-[#393939] font-[600] text-lg sm:text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Community Engagement
            </p>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-[#424B57] text-sm sm:text-base mt-3 sm:mt-6 " +
              poppinsfont
            }
          >
            Join a company that is actively involved in giving back to the
            community, making a positive impact beyond the workplace.
          </div>
        </div>
        <div className="border-[#F4F4F4] border-2 rounded-[16px] p-8 business-card transition-all duration-300 ease-in-out">
          <div className="flex items-center justify-start gap-3">
            <div className="w-[60px] h-[60px] rounded-[6px] bg-[#2C2CFC] flex items-center justify-center">
              <Image
                src="/images/optimized/career/i5.png"
                width={40}
                height={40}
                alt="Innovating Creatively"
              />
            </div>
            <p
              className={
                "text-[#393939] font-[600] text-lg sm:text-[24px] leading-[24px] max-w-[50px] " +
                poppinsfont
              }
            >
              Innovating Creatively
            </p>
          </div>
          <div
            className={
              "font-[400] leading-[24px] text-sm sm:text-base text-[#424B57] mt-3 sm:mt-6 " +
              poppinsfont
            }
          >
            Be at the forefront of technological advancements in web hosting
            solutions, driving innovation and pushing boundaries.
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyNest;
