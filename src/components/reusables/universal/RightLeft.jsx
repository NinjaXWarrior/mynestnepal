"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { CheckIcon } from "@/icons/CheckIcon";
import dynamic from "next/dynamic";
import { Suspense, useState } from "react";
import Button from "../Button";
import HoverButton from "@/components/ui/HoverButton";

const Modal = dynamic(() => import("@/components/reusables/Modal"), {
  ssr: false,
});

function RightLeft(props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("/");
  return (
    <section
      className="container mx-auto px-4 my-12 overflow-hidden"
      style={props.style ? props.style : null}
    >
      <Suspense fallback={null}>
        <Modal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </Suspense>
      <div className=" grid lg:grid-cols-2 justify-around gap-8 lg:items-center h-full w-full">
        
        {/* Left Side: Dynamic Image Shell */}
        <div className={`right-image relative w-full   h-full! flex! justify-center items-center  ${props.imageContainerClass} mx-auto lg:mx-0`}>
          <Image
            width={1100}
            height={900}
            src={props.image}
            /* Added h-auto and w-full to dynamically scale the asset without layout overflow */
            className="rounded-2xl w-full lg:p-4 h-auto object-contain"
            alt={props.alt}
            loading="lazy"
          />
          {props.iconsrc && (
            <div
              className="absolute -right-2 md:-right-12 -bottom-2 md:bottom-20 rounded-[16px]  z-10 xl:min-w-[160px] xl:min-h-[160px] lg:min-w-[140px] lg:min-h-[140px] min-w-[120px] min-h-[120px] flex items-center justify-center"
              style={{ boxShadow: "15px 17px 49px 0px #0000001A" }}
            >
              <Image
                width={90}
                height={90}
                src={props.iconsrc}
                alt={props.alt}
                className="w-auto h-auto max-w-[80px]"
              />
            </div>
          )}
        </div>
        
        {/* Right Side: Copywriting Engine */}
        <div className="mt-6 lg:mt-0 left-text w-full  flex flex-col justify-center items-start">
          {props.subtitle && (
            <div
              className={cn(
                "font-medium text-base sm:text-[18px] ps-0.5 text-left w-full text-[#2347EF]",
                props.subtitleClass,
              )}
            >
              {props.subtitle}
            </div>
          )}
          {/* Changed 'min-w-xl' typo causing layout calculation blowout to 'max-w-xl' */}
          <h3
            className="title text-[22px] text-[#0A1616] sm:text-3xl md:text-4xl font-bold text-left !leading-tight sm:!leading-[44px] md:!leading-[52px] mt-2 max-w-2xl"
          >
            {props.title}
          </h3>
          <div
            className="des text-sm sm:text-base font-[400] text-left !leading-[28px] max-w-[650px] text-[#0A1616] mt-3 sm:mt-5"
          >
            {props.des}
          </div>
          
          {props.points && (
            <div className=" text-[14px] sm:text-[16px] mt-4 ">
              {props.points.map((point, index) => (
                <div key={index} className="mt-2 first:mt-0">
                  <ul>
                    <li
                      className={`flex gap-2 items-center text-[#0A1616] max-w-[600px]`}
                    >
                      <CheckIcon iconColor={props.iconColor} />
                      {point.point}
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          )}
          {console.log("rightleftsection"+ props.buttonBg)}
          {props.link && props.buttonName ? (
            <div className="flex items-center justify-start w-full">
              <HoverButton
                href={props.link}
                role="button"
                tabIndex={0}
                aria-label={props.buttonName}
                className={`${props.buttonBg || "bg-[#F18C46]"} text-white mt-6 sm:mt-8`}
              >
                 <div className="flex items-center justify-center gap-3">
                  <span>{props.buttonName}</span>
                  <span>{props?.buttonIcon}</span>
                </div>
              </HoverButton>
            </div>
          ) : (
            <HoverButton
              onClick={() => setIsModalOpen(true)}
              aria-label="Get a service quotation"
              variant="outline"
              className={`${props.buttonBg || "bg-[#F18C46]"} text-white mt-6 sm:mt-8 border-none`}
            >
              <span>Get a quotation</span>
            </HoverButton>
          )}
        </div>
      </div>
    </section>
  );
}

export default RightLeft;