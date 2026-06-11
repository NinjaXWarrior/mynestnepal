"use client"
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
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
      <div className="bg-[#E3ECFF]"
        style={{
          background: "linear-gradient(0deg, #FFFFFF 0%, #EAF0FF 100%);"

        }}
      >
        <div className="container flex flex-col items-center justify-center my-12 py-12">
          <div className="pb-4">
            <Image
              src={"/revamp/nord-vpn/hero2.png"}
              alt="mountain"
              width={200}
              height={200}
            />
          </div>
          <h2
            className={
              "font-bold text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] text-center max-w-[750px] mx-auto "
            }
          >
            All-in-one digital security solution
            with premium VPN features
          </h2>
          <p
            className={
              "font-medium text-[14px] md:text-lg sm:leading-[140%] text-[#202020] max-w-[750px] mx-auto py-4 text-center "
            }
          >The most advanced VPN and a next-generation antivirus — all in one digital security app.
          </p>
          <div className="flex flex-col mt-3 gap-3 sm:gap-6">

            <Button
              role="link"
              href="#plans"
              aria-label="Start now by viewing our hosting plans"
              className="bg-[#E02F1F] text-white"
            >
              Get NordVPN
            </Button>

            <div className="flex items-center gap-1">
              <Image
                src={"/revamp/nord-vpn/tick.svg"}
                alt="mountain"
                width={16}
                height={16}
              />
              <p>30-day money-back guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
