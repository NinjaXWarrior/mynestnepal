"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { cn } from "@/lib/utils";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("aws");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-3">
        <div className="bg-gradient-to-r from-[#FFEADC] via-[#FFFFFF] to-[#FFEADC] bg-cover grid lg:grid-cols-2 relative rounded-md">
          <div className="grid w-full p-6">
            <div className="flex flex-col justify-center">
              <p className={"pb-5 font-[500] text-xs leading-4 " + poppinsfont}>
                <span className="bg-gradient-to-r from-[#FFDADA] to-[#FFE3CF] px-3 py-2 rounded-md">
                  Managed AWS Services in Nepal
                </span>
              </p>
              <h1
                className={
                  "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-xl " +
                  montserratfont
                }
              >
                Elevate Your Business With Expert{" "}
                <span className="text-[#F18C46]">AWS Solutions</span>
              </h1>

              <p
                className={
                  "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Tailored AWS solutions for unparalleled performance, security,
                and scalability your roadmap to digital transformation success.
              </p>
              <ul
                className={
                  "flex flex-col md:flex-row gap-x-8 gap-y-4 sm:gap-y-6 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
                  dmsansfont
                }
              >
                <div className="flex flex-col gap-4 sm:gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/aws/awsic1.svg"
                      alt="Effortless Website Operations"
                    />
                    Effortless Website Operations
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/aws/awsic2.svg"
                      alt="Blazing Fast Content Delivery"
                    />
                    Blazing Fast Content Delivery
                  </li>
                </div>
                <div className="flex flex-col gap-4 sm:gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/aws/awsic3.svg"
                      alt="Flexible Storage for Growth"
                    />
                    Flexible Storage for Growth
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/aws/awsic4.svg"
                      alt="Easy Website Scaling"
                    />
                    Easy Website Scaling
                  </li>
                </div>
              </ul>
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className={
                    "bg-[#FA8432] text-white lg:text-nowrap font-medium text-[14.5px] text-center py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className="bg-[#FA8432] text-white"
                >
                  Check Benefits
                </Button>
                {/* <button
                  onClick={() => setIsModalOpen(true)}
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                  aria-label="Open quotation request modal"
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight aria-hidden="true" size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className=""
                  aria-label="Open quotation request modal"
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div className="relative lg:block hidden">
            <div className="flex items-end justify-evenly h-full w-full">
              <Image
                width={590}
                height={650}
                src="/images/optimized/aws/awsgirlhero.png"
                alt="hero girl"
                className="object-contain"
              />
            </div>
            <div className="flex flex-row gap-8 justify-start items-center mx-auto rounded-lg space-y-1 absolute z-[1] -left-16 bottom-10 !bg-white/60 backdrop-blur-sm min-w-[340px] p-5">
              <div>
                <Image
                  src="/images/optimized/aws/phone.svg"
                  height={60}
                  width={60}
                  alt="phone"
                />
              </div>
              <div className={"flex flex-col " + dmsansfont}>
                <h2 className="font-[700] text-sm leading-4 text-[#393939]">
                  Book Appointment
                </h2>
                <p className="font-[500] text-xs leading-5 text-[#6D6969] py-1 mt-1 max-w-[200px]">
                  Speak with our experts about your goals.
                </p>
                <div className="mt-1.5">
                  {/* <button
                    onClick={() => setIsModalOpen(true)}
                    className={cn(
                      "bg-[#FA8432] font-[500] text-[14.5px] leading-3 text-[#FFFFFF] px-4 py-3 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300",
                      dmsansfont
                    )}
                    aria-label="Schedule a call"
                  >
                    Schedule Now
                  </button> */}
                  <Button
                    onClick={() => setIsModalOpen(true)}
                    aria-label="Schedule a call"
                    className="bg-[#FA8432] text-white "
                    size="md"
                  >
                    Schedule Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
