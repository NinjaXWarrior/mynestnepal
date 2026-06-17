"use client";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { Check } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

const ConsultBanner = ({
  title,
  content,
  list,
  contentColor,
  imageSrc,
  png = "/images/N.png",
  btnColor,
  newColor,
  btntext,
  maxWidth,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("zoho");
  return (
    <div>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section className=" overflow-hidden relative">
        <Image
          fill
          src={imageSrc}
          alt="Home banner background"
          className="object-cover object-center brightness-90"
        />
        <Image
          height={570}
          width={618}
          src={png}
          alt="Home banner background"
          className="object-contain absolute right-0 top-0 h-full w-[618px] hidden md:block"
        />
        <div className="grid grid-cols-1 lg:block gap-16 container items-center py-[3rem] sm:py-[4rem] relative  z-[2] ">
          <div
            className="flex flex-col justify-center w-full lg:w-[65%] col-span-1  gap-5"
            style={{ color: `${contentColor || "black"}` }}
          >
            <h2
              className={` text-[32px] text-white! sm:text-[36px] md:text-[48px] leading-[110%] md:leading-[105%] tracking-[-3%] ${maxWidth} `}
            >
              {title}
            </h2>
            <p
              className={
                " text-[14px] md:text-[16px] leading-[150%] tracking-normal font-normal  sm:max-w-[82% text-justify sm:text-left max-w-xl "
              }
            >
              {content}
            </p>

            <ul className={`space-y-4 ${maxWidth || "xl:max-w-[600px]  "} `}>
              {list.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-x-3 items-center font-normal text-[16px]  "
                >
                  <button
                    className={`  rounded-full ${contentColor ? `text-black` : "text-white"}  ${contentColor ? `bg-${contentColor}` : "bg-black"} p-1 `}
                    style={{ backgroundColor: `${contentColor || "black"}}` }}
                  >
                    <Check className={`size-[11px] ${newColor}`} />
                  </button>

                  <span className="">{item.title}</span>
                </li>
              ))}
            </ul>

            {newColor ? (
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                <Button
                  aria-label="Get a quotation"
                  className={`bg-white  ${newColor} w-fit  font-normal `}
                  variant="default"
                  onClick={() => setIsModalOpen(true)}
                >
                  Book a Consultation
                </Button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                <Button
                  aria-label="Get a quotation"
                  className={`bg-[#4285f4]  ${btnColor || "bg-[#4285f4]"} ${btnColor ? "text-black" : "text-white"}  font-normal `}
                  variant="default"
                  onClick={() => setIsModalOpen(true)}
                >
                  {btntext || "Book a Consultation"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ConsultBanner;
