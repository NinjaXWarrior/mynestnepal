"use client";

import "@/components/css/main.css";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { Check } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import "./NewHero.css";

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("microsoft");

  const checkItems = [
    "Effortless Website Operations",
    "Flexible Storage for Growth",
    "Blazing Fast Content Deliverys",
  ];

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="bg-[#FFFFFF] w-full">
        <div className="container my-2">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 pb-10">
            <div className="flex flex-col justify-center h-full w-full">
              <p className="badge">Managed Microsoft 365 in Nepal</p>
              <h1 className="font-bold sm:font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-[56px] sm:leading-11 md:leading-tight max-w-2xl ms-office-365-text-gradient">
                Collaborate, Create <br className="hidden lg:block" /> &  Connect With <br className="hidden lg:block" /> Microsoft 365
              </h1>
              <p className="text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-4 sm:pt-4.5 lg:max-w-xl ">
                Seamless Integration, Robust Security, 24/7 Support: Elevate
                Productivity with Tailored Microsoft 365 Hosting Solutions
                Today.
              </p>
              <ul className="space-y-2 pt-4">
                {checkItems.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-x-3 items-center  text-[16px]  "
                  >
                    <button className=" bg-[#0078D4] rounded-full text-white  p-1 ">
                      <Check className="size-[11px] stroke-3" />
                    </button>

                    <span className=" ">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-4 pt-4">
                <Button
                  className="bg-linear-to-r from-[#1F43ED] to-[#4969FF] text-white font-semibold"
                  aria-label="Check our available plans"
                  href="#plans"
                >
                  Check Plans
                </Button>

                <Button
                  aria-label="Get a quotation"
                  className="border-blue-500 text-blue-500 font-semibold"
                  variant="outline"
                  onClick={() => setIsModalOpen(true)}
                >
                  Get a quotation
                </Button>
              </div>
            </div>
            <div className="grid grid-rows-[1fr_auto] gap-4 h-full">
              <div className="hidden xl:flex relative items-center justify-center  ">
                <Image
                  src="/revamp/microsoft/microsoft365.webp"
                  alt="Microsoft Office 365"
                  height={1200}
                  width={1200}
                  className="object-cover  object-center"
                  priority
                />
                {/* <div className="aspect-[753/350] w-full"></div> */}
              </div>

            
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
