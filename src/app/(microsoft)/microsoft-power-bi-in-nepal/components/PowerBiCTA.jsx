"use client"
import Button from "@/components/reusables/Button";
import Image from "next/image";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";

export default function PowerBiCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("default");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section className="bg-[linear-gradient(0deg,rgba(255,175,15,0)_-0.75%,rgba(255,118,5,0.24)_92.53%)]">
        <div className="container flex flex-col items-center justify-center py-12">
          <div className="pb-4">
            <Image
              src={"/revamp/microsoft-powerbi/analytics.png"}
              alt="Transform Data"
              width={100}
              height={100}
            />
          </div>
          <h2
            className={
              "font-bold! text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] text-center"
            }
          >
            Begin Your Data Analytics Journey With Nest Nepal
          </h2>
          <p
            className={
              "font-normal text-[14px] md:text-xl leading-[140%] text-[#202020] max-w-6xl mx-auto py-4 text-center"
            }
          >
            Unlock smarter business decisions with Power BI in Nepal. Transform data into interactive dashboards, real-time analytics, and actionable insights. Get genuine licensing and 24/7 local support from Nest Nepal.
          </p>
          <div className="flex flex-row gap-6">
            <Button
              href="#plans"
              className="bg-linear-to-r from-[#FFAA00] to-[#F56F00] text-white"
            >
              Start Now
            </Button>
            <Button
              onClick={() => setIsModalOpen(true)}
              aria-label="Click to request pricing information for Power BI"
              className=""
              variant="outline"
            >
              Request Pricing
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
