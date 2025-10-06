"use client"
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import { useState } from "react";

export default function Secured() {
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
      <div className="">
        <div className="container flex flex-col items-center justify-center py-8 sm:py-12">
          <div className="pb-4">
            <Image
              src={"/images/optimized/nord-vpn/himal.png"}
              alt="Tmountain"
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
            Get Next-Level Online Security{" "}
          </h2>
          <p
            className={
              "font-[500] text-[14px] md:text-lg leading- sm:leading-[140%] text-[#202020] max-w-3xl mx-auto py-4 text-center " +
              dmsansfont
            }
          >
            Stay safe from hackers, trackers, and cyber threats whether you're
            at home, in the office, or on the go. Try NordVPN today and access
            the internet without restrictions.
          </p>
          <div className="flex mt-3 gap-3 sm:gap-6">
        
            <Button
              href="#plans"
              role="link"
              aria-label="Start now by exploring our plans"
              className="bg-[#4580FF] text-white"
            >
              Start Now
            </Button>
            <div className="flex">
             
              <Button
                onClick={() => setIsModalOpen(true)}
                aria-label="Request a custom pricing quote"
                variant="outline"
                className="text-[#4580FF] !border-[#4580FF]"
              >
                Request Pricing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
