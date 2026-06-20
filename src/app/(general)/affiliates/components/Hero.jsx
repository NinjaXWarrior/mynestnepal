"use client";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import Button from "@/components/reusables/Button";
import { useState } from "react";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("affiliates");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container py-4 font-medium">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Column Content */}
          <div className="flex flex-col justify-center">
            <h1 className="font-bold text-[#202020]! max-w-[590px]">
              Nepal’s Top Affiliate Program With Nest Nepal
            </h1>
            
            <p className="leading-6 sm:leading-7 text-[#202020]  sm:text-lg pt-3.5 lg:max-w-xl">
              Earn Big By Sharing Fast, Secure, And Scalable Hosting. And
              Boost Your Income While Empowering Websites To Perform At Their Best.
            </p>

            {/* Checkbox List Features */}
            <div className="mt-4 space-y-2 text-sm sm:text-base text-[#1a1a1a]">
              <div className="flex items-center gap-2">
                <span className="text-[#3160F0] font-bold">✓</span>
                <p>Ultrafast and reliable website performance</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#3160F0] font-bold">✓</span>
                <p>Bullet-proof security for your peace of mind</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#3160F0] font-bold">✓</span>
                <p>24/7 expert human support</p>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center mt-6 gap-4">
              <Button
                href="#program"
                className="bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-white px-6 py-3 rounded-md font-medium"
              >
                Check Plans
              </Button>
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="outline"
                className="px-6 py-3 rounded-md font-medium flex items-center gap-1"
              >
                Get A Quotation <span className="text-xs">↗</span>
              </Button>
            </div>
          </div>

          {/* Right Column Image */}
          <div className="hidden lg:flex justify-end items-center">
            <Image
              height={700}
              width={700}
              src="https://res.cloudinary.com/dltfmxs9j/image/upload/v1781959131/Group_1171275327_il5ijh.webp"
              alt="Nest Nepal Affiliate Dashboard and User Illustration"
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;