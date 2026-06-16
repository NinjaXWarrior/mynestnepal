"use client";

import Image from "next/image";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Button from "@/components/reusables/Button";
import { Check } from "lucide-react";

const checkItems = [
  "Power Your Creativity",
  "Cinematographic Videography",
  "Professional Digital Designs",
];

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("adobe");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section className="relative bg-black bg-[url(/images/optimized/adobe/adobebg.png)] bg-cover min-h-[88vh] ">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10 container overflow-clip lg:min-h-[88vh]  relative z-[2]">
          {/* Left Content */}
          <div className="flex flex-col justify-center w-full lg:max-w-[600px] xl:max-w-175 gap-4">
            <h1 className="font-bold text-[32px] lg:text-[42px] xl:text-[44px] 2xl:text-[56px] leading-[110%] tracking-[-3%] text-white max-w-[600px]">
              Explore <br className="hidden lg:block" /> the Power of Adobe: Creative Solutions for Every Need
            </h1>

            <p className="text-[14px] md:text-[18px] leading-[150%] font-normal text-white">
              Unleash creativity with Adobe's powerful tools: design, streamline, and collaborate with ease. Edit like a pro with Premiere & After Effects.
            </p>

            <ul className="space-y-4">
              {checkItems.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-x-3 items-center text-[16px]"
                >
                  <span className="bg-white rounded-full text-black p-1">
                    <Check className="size-[11px] stroke-3" />
                  </span>
                  <span className="text-white">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-row mt-3 gap-3 sm:gap-6">
              <Button
                className="bg-[#0B5CFF] text-white font-medium"
                aria-label="Check available plans"
                variant="default"
                href="#plans"
              >
                Check Plans
              </Button>

              <Button
                aria-label="Get a quotation"
                className="border-white text-white border font-medium"
                variant="outline"
                onClick={() => setIsModalOpen(true)}
              >
                Get a quotation
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="hidden sm:flex items-center justify-end w-full lg:w-auto">
            <Image
              src="/images/optimized/adobe/heroadobe.png"
              alt="cover"
              width={600}
              height={600}
              priority
              quality={90}
              className="object-contain"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
