"use client";

import Image from "next/image";
import "@/components/css/main.css";
import { useState } from "react";
import Modal from "@/components/reusables/Modal";
import Button from "@/components/reusables/Button";
import { MoveUpRight } from "lucide-react";
import { Check } from "lucide-react";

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
              <div className="hidden xl:flex relative items-center justify-center  rounded-md">
                <Image
                  src="/images/optimized/microsoft-office/ms365office.png"
                  alt="Microsoft Office 365"
                  height={1000}
                  width={1000}
                  className="object-cover object-center"
                  priority
                />
                {/* <div className="aspect-[753/350] w-full"></div> */}
              </div>

              <div className="grid rounded-md md:grid-cols-2 gap-4">
                <div className="bg-[#F1F5FF] p-6 rounded-md flex justify-between items-center">
                  <div className="flex flex-col items-start justify-center">
                    <h2 className="font-semibold text-lg leading-tight">
                      Book an{" "}
                      <span className="block font-bold text-2xl">
                        Appointment
                      </span>
                    </h2>
                    <p className="text-sm text-[#393939] py-3 font-medium leading-snug max-w-[180px]">
                      Speak with our experts about your goals
                    </p>
                    <Button
                      onClick={() => setIsModalOpen(true)}
                      className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
                      size="sm"
                    >
                      Schedule Call
                    </Button>
                  </div>
                  <div className="hidden lg:block relative w-24 h-24">
                    <Image
                      fill
                      src="/images/optimized/microsoft-office/consu.svg"
                      alt="consultation"
                      className="object-contain"
                    />
                  </div>
                </div>

                <div className="bg-[url(/images/optimized/microsoft-office/background.svg)] bg-cover bg-center text-center p-6 flex flex-col items-center justify-center rounded-md border border-white/20">
                  <p className="font-medium text-xs text-slate-600 mb-1">
                    1-year purchase required.
                  </p>
                  <h2 className="font-bold text-black text-2xl leading-tight mb-4 max-w-[180px]">
                    Starting at only Rs. 420 /mo
                  </h2>
                  <Button
                    href="#plans"
                    variant="whitebg"
                    size="md"
                    className="shadow-md"
                  >
                    Host Website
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

export default NewHero;
