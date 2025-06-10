"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("powerbi");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="">
        <div className="xl:bg-[url(/images/optimized/power-bi/bg.png)] bg-cover bg-no-repeat bg-center xl:h-[130vh] flex items-center justify-center">
          <div className="container my-3 flex flex-col lg:justify-evenly h-full">
            <div className="flex flex-col sm:items-center sm:justify-center">
              <div className="">
                <p className="bg-[#FFEEA4] rounded-full mb-4 px-4 py-2 w-fit flex flex-col items-center justify-center mx-auto">
                  <span
                    className={
                      "font-[700] text-sm leading-[100%] text-[#FDBB32] " +
                      poppinsfont
                    }
                  >
                    {" "}
                    Power BI
                  </span>
                </p>
              </div>
              <h1
                className={
                  "text-[22px] md:text-4xl lg:text-[50px] text-[#202020] font-[700] md:max-w-[820px] text-center sm:leading-10 md:leading-[120%] " +
                  montserratfont
                }
              >
                Power BI in Nepal: Your Insight-Led Growth Starts Here
              </h1>
              <div
                className={
                  "text-[14px] sm:text-lg text-center md:max-w-[820px] font-[500] text-[#202020] sm:leading-[44px] md:leading-[140%] py-4 " +
                  dmsansfont
                }
              >
                As an official Microsoft partner, Nest Nepal helps users
                automate decisions with Power BI in Nepal. Simplify data with
                dashboards, integrations, and local support.
              </div>
              <div>
                <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                  <Link
                    href="#plans"
                    aria-label="Navigate to available plans"
                    className={
                      "bg-[#292A2D] text-white lg:text-nowrap font-medium text-center text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap !w-full sm:w-fit " +
                      dmsansfont
                    }
                  >
                    Check plans
                  </Link>
                  <div className="flex">
                    <button
                      onClick={() => setIsModalOpen(true)}
                      aria-label="Open quotation request form"
                      className={
                        "text-[14.5px] font-[500] text-[#202020] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md border border-black px-6 py-3 !w-full sm:w-fit " +
                        dmsansfont
                      }
                    >
                      Get a quotation
                      <span aria-hidden="true" className="">
                        <MoveUpRight size={14} />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex justify-center items-center">
              <Image
                src="/images/optimized/power-bi/herob.png"
                alt="Hero Image"
                width={987}
                height={987}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
