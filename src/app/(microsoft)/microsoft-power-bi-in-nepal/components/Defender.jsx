"use client"
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./Defender.css";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Button from "@/components/reusables/Button";

export default function Defender() {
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
      <div className="container my-12">
        <div
          className={
            "font-[600] text-base leading-7 text-center " + poppinsfont
          }
        >
          <span className="text-gradient">Microsoft Office 365</span>
        </div>

        <h2
          className={
            "font-[700] text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] max-w-4xl mx-auto text-center pb-4 pt-2 " +
            montserratfont
          }
        >
          Ultimate Data Insight With Microsoft 365 and Power BI
        </h2>
        <p
          className={
            "font-[500] text-[14px] md:text-lg leading-6 sm:leading-[140%] text-[#202020] max-w-[837px] mx-auto text-center " +
            dmsansfont
          }
        >
          Give life to your data-driven insights with the Ultimate tool you need
          to create and connect. Supercharge your Microsoft 365 with Power BI
          today.
        </p>

        <div className="flex flex-col sm:flex-row sm:justify-center sm:items-center my-6 gap-3 sm:gap-6">
          {/* <Link
            href="#plans"
            className={
              "bg-[#0976C8] text-white lg:text-nowrap text-center font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
              dmsansfont
            }
          >
            Start Now
          </Link> */}
          <Button href="#plans" className="bg-[#0976C8] text-white">
            Start Now
          </Button>
          <div className="flex">
            {/* <button
              onClick={() => setIsModalOpen(true)}
              className={
                "text-[14.5px] text-[#0976C8] text-center tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md border font-[600] border-[#0976C8] px-6 py-3 w-full sm:w-fit " +
                dmsansfont
              }
            >
              Request Pricing
              <span className="">
                <MoveUpRight size={14} />
              </span>
            </button> */}
            <Button
              onClick={() => setIsModalOpen(true)}
              variant="empty"
              className="text-[#0976C8] border border-[#0976C8] w-full sm:w-fit"
            >
              Request Pricing
            </Button>
          </div>
        </div>

        <div className="flex justify-center">
          <Image
            src="/images/optimized/power-bi/defender.png"
            alt="Defender"
            width={1048}
            height={300}
          />
        </div>
      </div>
    </>
  );
}
