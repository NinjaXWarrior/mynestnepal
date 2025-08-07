"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { cn } from "@/lib/utils";
import { Play } from "lucide-react";
import { X } from "lucide-react";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isQuotationModalOpen, setIsQuotationModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("zoho-bigin");

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isModalOpen]);

  return (
    <>
      <Modal
        isModalOpen={isQuotationModalOpen}
        setIsModalOpen={setIsQuotationModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="mt-3 mb-3 md:mt-6 md:mb-6 xl:mt-12 xl:mb-0 relative flex flex-col items-center justify-center">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-10 xl:-mb-20">
          <div className="flex flex-col justify-center items-start">
            <div className={"flex flex-col " + poppinsfont}>
              <h1
                className={
                  "font-[700] sm:font-[800] text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-2xl " +
                  montserratfont
                }
              >
                <span className="text-[#0ECA6D]">Bigin</span> - The Simple But
                Powerful CRM for Small Businesses
              </h1>
              <p
                className={
                  "text-[#242424] leading-6 sm:leading-7 text-base pt-[10px] sm:pt-[18px] lg:max-w-2xl " +
                  dmsansfont
                }
              >
                Looking for a simple CRM setup in Nepal? Bigin by Zoho is
                perfect for your startup business. Simplify your sales, track
                your leads & automate your workflows. Get expert setup & support
                from Nest Nepal today!
              </p>
            </div>
            <div className="flex flex-col items-start xl:items-end justify-center w-full">
              <ul
                className={
                  "flex flex-col md:flex-row gap-x-8 gap-y-4 sm:gap-y-6 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
                  dmsansfont
                }
              >
                <div className="flex flex-col gap-4 sm:gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zoho-bigin/easy.svg"
                      alt="Easy To Use"
                    />
                    Easy To Use
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zoho-bigin/affordable.svg"
                      alt="Affordable"
                    />
                    Affordable
                  </li>
                </div>
                <div className="flex flex-col gap-4 sm:gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zoho-bigin/seamless.svg"
                      alt="Seamless Integration"
                    />
                    Seamless Integration
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/optimized/zoho-bigin/best.svg"
                      alt="Best For Startups"
                    />
                    Best For Startups
                  </li>
                </div>
              </ul>
              <div className="flex flex-col sm:flex-row w-full sm:w-fit mt-3 gap-3 sm:gap-6 z-[1]">
                {/* <Link
                  href={"#plans"}
                  className={
                    "bg-gradient-to-r from-[#0BB360] to-[#0ECA6D] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                  aria-label="Navigate to plans section"
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  className="bg-gradient-to-r from-[#0BB360] to-[#0ECA6D] text-white"
                  aria-label="Navigate to plans section"
                >
                  Check Plans
                </Button>
                {/* <button
                  onClick={() => setIsQuotationModalOpen(true)}
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-black " +
                    dmsansfont
                  }
                  aria-label="Open quotation modal"
                  aria-haspopup="dialog"
                  aria-expanded={isQuotationModalOpen ? "true" : "false"}
                >
                  Get a quotation
                  <MoveUpRight className="ms-3" aria-hidden="true" size={18} />
                </button> */}
                <Button
                  aria-label="Open quotation modal"
                  onClick={() => setIsQuotationModalOpen(true)}
                  className=""
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div
            onClick={() => setIsModalOpen(true)}
            className="relative group cursor-pointer"
          >
            <Image
              src="/images/optimized/zoho-bigin/thumb.webp"
              width={2500}
              height={400}
              alt="pipe "
              className="rounded-3xl overflow-hidden border-8 border-[#fae1b6]"
            />
            <div className="absolute bottom-5 right-[50%] translate-x-[50%]">
              <button
                className={cn(
                  "bg-red-600 px-5 py-2.5 rounded-full text-white flex items-center justify-start gap-1.5 font-[500] group-hover:bg-white group-hover:text-red-600 transition-all ease-in-out duration-300",
                  poppinsfont
                )}
              >
                Watch Now
                <Play size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="-mb-1 hidden xl:flex">
          <Image
            src="/images/optimized/zoho-bigin/nextpipe.webp"
            width={2500}
            height={400}
            alt="pipe"
          />
        </div>
      </div>
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="bg-[rgba(0,0,0,0.75)] w-screen h-screen fixed top-0 left-0 z-[9999999999] flex items-center justify-center"
        >
          <div className="bg-transparent">
            <iframe
              src="https://player.vimeo.com/video/797311730?autoplay=1"
              width="full"
              height="full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowfullscreen
              className="md:min-w-[80vw] lg:min-w-[60vw] min-h-screen min-w-[90vw]"
            ></iframe>
          </div>
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute top-5 right-5"
            aria-label="Close modal"
            type="button"
          >
            <X className="text-white" size={32} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}

export default Hero;
