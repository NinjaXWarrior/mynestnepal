"use client";

import { poppinsfont } from "@/components/font/poppins";
import { AdContexts } from "@/context/AdContext";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import BusinessTimer from "./BusinessTimer";
import Link from "next/link";
import React from "react";
import { useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";

const BusinessModal = ({ reference }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [closable, setClosable] = useState(false);
  const modelRef = React.useRef(false);

  const timerRef = React.useRef(null);

  const { opened, setOpened } = useContext(AdContexts);

  const intersectionObserverRef = useRef(null);

  useEffect(() => {
    if (!modelRef.current) {
      modelRef.current = true;
      if (!opened.business_modal) {
        intersectionObserverRef.current = new IntersectionObserver(
          (entries, observe) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setIsModalOpen(true);

                setTimeout(() => {
                  setClosable(true);
                }, 3500);
              }
            });
          },
          { threshold: 0.1, rootMargin: "" }
        );
        intersectionObserverRef.current.observe(reference.current);
      }
    }
  }, []);

  useEffect(() => {
    const body = document.querySelector("html");

    if (isModalOpen) {
      setOpened((prev) => ({ ...prev, business_modal: true }));
      intersectionObserverRef.current.unobserve(reference.current);
      body.classList.add("overflow-hidden");
    } else {
      body.classList.remove("overflow-hidden");
    }
  }, [isModalOpen]);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div>
          <div
            className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 z-[100]"
            onClick={() => {
              if (closable) {
                setIsModalOpen(false);
                clearInterval(timerRef.current);
              }
            }}
          ></div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] right-[auto] bottom-[auto] z-[101] max-h-[85vh] shadow-md rounded-xl fixed overflow-hidden md:overflow-visible bg-white max-w-[90%] w-full md:w-[50%] md:max-w-[50%] p-8 md:py-10"
          >
            <div className="relative">
              <div className="absolute top-0 md:-top-[60px] right-0 md:-right-[60px] w-[30px] h-[30px] text-black md:text-white flex items-center justify-center z-[102]">
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    clearInterval(timerRef.current);
                  }}
                >
                  <X />
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-4 max-h-[75vh] overflow-y-scroll quote-scrollable">
              <div className="grid w-full grid-cols-12">
                <div className="col-span-12 md:col-span-6 py-4 overflow-x-hidden">
                  <div
                    className={
                      "font-[400] text-[14px] text-[#1D2A3B] " + poppinsfont
                    }
                  >
                    Fueling Business Growth
                  </div>
                  <div
                    className={
                      "text-[24px] text-[#1D2A3B] font-[600] leading-[32px] max-w-[350px] mt-2 " +
                      poppinsfont
                    }
                  >
                    Scalable Hosting Solutions for{" "}
                    <span className="bg-[#1818b314] text-primaryBlue px-2">
                      Business
                    </span>{" "}
                    Expansion.
                  </div>
                  <div
                    className={
                      "text-[15px] text-[#707070] font-[400] leading-[24px] max-w-[350px] mt-6 " +
                      poppinsfont
                    }
                  >
                    Unlock Your Business Potential: Seamless Scalability and
                    Robust Infrastructure Support for Sustainable Growth.
                  </div>
                  <BusinessTimer timerRef={timerRef} />
                  <div
                    className={
                      "font-[400] text-[12px] text-[#F00] mt-4 " + poppinsfont
                    }
                  >
                    Exclusive 30% off.
                  </div>
                  <div className="mt-10">
                    <Link
                      href="/business"
                      className={
                        "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] " +
                        poppinsfont
                      }
                    >
                      Visit Now
                    </Link>
                  </div>
                </div>
                <div className="hidden md:block col-span-6">
                  <Image
                    src="/images/business/mi1.png"
                    alt="Business Hosting with Nest Nepal"
                    width={800}
                    height={800}
                  />
                </div>
              </div>
              <div className="grid w-full grid-cols-12">
                <div className="md:mt-2 mt-6 col-span-12 md:col-span-7">
                  <div
                    className={
                      "font-[400] text-[14px] text-[#393939] text-center md:text-start " +
                      poppinsfont
                    }
                  >
                    Trusted By:
                  </div>
                  <div className="grid grid-cols-3 gap-3 md:gap-2 mt-4">
                    <Image
                      src="/images/trusted/2.png"
                      height={120}
                      width={120}
                    />
                    <Image
                      src="/images/trusted/3.png"
                      height={120}
                      width={120}
                    />
                    <Image
                      src="/images/trusted/7.png"
                      height={120}
                      width={120}
                    />
                  </div>
                </div>
                <div className="md:mt-2 col-span-12 mt-6 md:col-span-5 flex items-end justify-center">
                  <div className="flex items-center justify-start gap-8">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Image
                        src="/images/business/tp.png"
                        alt="trustpilot"
                        width={110}
                        height={110}
                      />

                      <Image
                        src="/images/business/sr.png"
                        alt="5 star rating"
                        width={110}
                        height={110}
                      />
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Image
                        src="/images/business/gg.png"
                        alt="google"
                        width={110}
                        height={110}
                      />

                      <Image
                        src="/images/business/sr.png"
                        alt="5 star rating"
                        width={110}
                        height={110}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BusinessModal;
