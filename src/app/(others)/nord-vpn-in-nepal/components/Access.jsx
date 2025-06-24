"use client"
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Access() {
   const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("nord-vpn");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="bg-[#E3ECFF]">
        <div className="container flex flex-col items-center justify-center my-12 py-12">
          <div className="pb-4">
            <Image
              src={"/images/optimized/nord-vpn/himal.png"}
              alt="mountain"
              width={100}
              height={100}
            />
          </div>
          <h2
            className={
              "font-[700] text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] text-center max-w-[750px] mx-auto " +
              montserratfont
            }
          >
            Access a Safer and Better Internet With VPN in Nepal
          </h2>
          <p
            className={
              "font-[500] text-[14px] md:text-lg sm:leading-[140%] text-[#202020] max-w-[750px] mx-auto py-4 text-center " +
              dmsansfont
            }
          >
            Buy NordVPN with Nest Nepal today. Secure remote access, protect
            team data, and work safely from anywhere.
          </p>
          <div className="flex mt-3 gap-3 sm:gap-6">
            {/* <Link
              href="#plans"
              className={
                "bg-[#4580FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                dmsansfont
              }
              role="link"
              aria-label="Start now by viewing our hosting plans"
            >
              Start Now
            </Link> */}
            <Button
              role="link"
              href="#plans"
              aria-label="Start now by viewing our hosting plans"
              className="bg-[#4580FF] text-white"
            >
              Start Now
            </Button>
            <div className="flex">
              {/* <button
                onClick={() => setIsModalOpen(true)}
                className={
                  "text-[14.5px] text-[#4580FF] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md border border-[#4580FF] px-6 py-3 " +
                  dmsansfont
                }
                aria-label="Open quotation request form"
              >
                Get quotation
                <span aria-hidden="true" className="">
                  <MoveUpRight size={14} />
                </span>
              </button> */}
              <Button
                onClick={() => setIsModalOpen(true)}
                aria-label="Open quotation request form"
                className="text-[#4580FF] !border-[#4580FF]"
                variant="outline"
              >
                Get quotation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
