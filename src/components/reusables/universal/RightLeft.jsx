"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
// import Image from "../../CloudflareImage";
import Button from "../Button";
import { poppinsfont } from "@/components/font/poppins";
import { dmsansfont } from "@/components/font/dmsans";
import dynamic from "next/dynamic";
import { Suspense, useState } from "react";

const Modal = dynamic(() => import("@/components/reusables/Modal"), {
  ssr: false,
});

function RightLeft(props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("/");
  return (
    <section
      className="container flex lg:w-full my-12"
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
      <div className="flex flex-col lg:flex-row justify-around gap-6 lg:items-left items-center w-full">
        <div className="right-image rounded-[2px] relative">
          <Image
            width={700}
            height={700}
            src={props.image}
            className="rounded-[2px]"
            alt={props.alt}
            loading="lazy"
          />
          {props.iconsrc && (
            <div
              className="absolute -right-2 md:-right-12 -bottom-2 md:bottom-20 rounded-[16px] bg-white z-2 xl:min-w-[160px] xl:min-h-[160px] lg:min-w-[140px] lg:min-h-[140px] min-w-[120px] min-h-[120px] flex items-center justify-center"
              style={{ boxShadow: "15px 17px 49px 0px #0000001A" }}
            >
              <Image
                width={90}
                height={90}
                src={props.iconsrc}
                alt={props.alt}
              />
            </div>
          )}
        </div>
        <div className="mt-6 lg:mt-0 lg:ms-10 xl:ms-10 left-text lg:w-[50%] flex flex-col justify-center items-start">
          {props.subtitle && (
            <div
              className={cn(
                "font-medium text-base sm:text-[18px] ps-0.5 text-left w-full text-[#2347EF]",
                poppinsfont,
                props.subtitleClass,
              )}
            >
              {props.subtitle}
            </div>
          )}
          <h3
            className={
              "title text-[22px] sm:text-4xl font-bold sm:font-bold text-left sm:!leading-[44px] md:!leading-[52px] mt-2 min-w-xl" +
              poppinsfont
            }
          >
            {props.title}
          </h3>
          <div
            className={
              "des text-sm sm:text-base font-[400] text-left !leading-[28px] max-w-[650px] text-[#424B57] mt-3 sm:mt-5 " +
              poppinsfont
            }
          >
            {props.des}
          </div>
          {props.points && (
            <div className="text-[14px] sm:text-[16px] mt-8 pl-4">
              {props.points.map((point, index) => (
                <div key={index} className="mt-6 first:mt-0">
                  <ul>
                    <li
                      className={`list-disc list-outside text-gray-800 ${dmsansfont} max-w-[600px]`}
                      dangerouslySetInnerHTML={{ __html: point.point }}
                    ></li>
                  </ul>
                </div>
              ))}
            </div>
          )}
          {props.link && props.buttonName ? (
            <div className="flex items-center justify-start w-full">
              <Button
                href={props.link}
                role="button"
                tabIndex={0}
                aria-label={props.buttonName}
                className="bg-[#1D4ED8] text-white mt-4 sm:mt-8"
              >
                <span>{props.buttonName}</span>
              </Button>
            </div>
          ) : (
            <Button
              onClick={() => setIsModalOpen(true)}
              aria-label="Get a service quotation"
              variant="outline"
              className="bg-[#1D4ED8] text-white mt-4 sm:mt-8 border-none"
            >
              <span>Get a quotation</span>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default RightLeft;
