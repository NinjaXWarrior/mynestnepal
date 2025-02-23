"use client";

import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import React, { useContext, useEffect, useState, useRef } from "react";

import OfferTimer from "./OfferTimer";

import { AdContexts } from "@/context/AdContext";
import { useCallback } from "react";
import { dmsansfont } from "../font/dmsans";
import { Phone } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { montserratfont } from "../font/montserrat";
import "./OfferModal.css";
import { useRouter } from "next/navigation";

const OfferModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [closable, setClosable] = useState(false);
  const router = useRouter();

  const modelRef = useRef(false);
  const timerRef = useRef(null);
  const eventListenerRef = useRef(null);

  const { opened, setOpened } = useContext(AdContexts);

  const handleMouseLeft = useCallback(() => {
    const endDate = new Date("Sat Apr 13 2024 23:59:59 GMT+0545 (Nepal Time)");
    const now = new Date();

    const timeLeft = endDate.getTime() - now.getTime();
    if (timeLeft < 0) return;

    setIsModalOpen(true);

    setClosable(true);
    // setTimeout(() => {
    // }, 3500);
  }, [setIsModalOpen]);

  useEffect(() => {
    if (!modelRef.current) {
      modelRef.current = true;
      if (!opened.business_modal) {
        eventListenerRef.current = document.querySelector("html");

        eventListenerRef.current.addEventListener(
          "mouseleave",
          handleMouseLeft
        );
      }
    }
  }, []);

  useEffect(() => {
    const body = document.querySelector("body");

    if (isModalOpen) {
      setOpened((prev) => ({ ...prev, business_modal: true }));
      eventListenerRef.current.removeEventListener(
        "mouseleave",
        handleMouseLeft
      );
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
            className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 z-[100] backdrop-blur"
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
            className="top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] right-[auto] bottom-[auto] z-[101] max-h-[85vh] shadow-md rounded-xl fixed overflow-visible bg-gradient-to-r from-[#4740E5] to-[#4364FD] max-w-[90%] w-full md:w-[65%] md:max-w-[65%] p-4 lg:p-20 2xl:py-24 2xl:px-48"
          >
            <div className="absolute -top-4 -right-4 w-[30px] h-[30px] text-black bg-white rounded-full flex items-center justify-center z-[102]">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  clearInterval(timerRef.current);
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div className="absolute top-5 left-5 max-w-[200px] z-[1] hidden md:block">
              <Image
                src={"/images/popup/nestwhite.png"}
                width={2000}
                height={100}
              />
            </div>
            <div className="absolute top-[50%] -translate-y-[50%] left-0 max-w-[100px] z-[1]">
              <Image
                src={"/images/popup/shape1.png"}
                width={2000}
                height={100}
              />
            </div>
            <div className="absolute bottom-0 right-0 max-w-[200px] z-[1] rounded-br-xl overflow-hidden">
              <Image
                src={"/images/popup/shape2.png"}
                width={2000}
                height={100}
              />
            </div>
            <div className="absolute top-0 right-[10%] max-w-[150px] z-[1]">
              <Image
                src={"/images/popup/shape3.png"}
                width={2000}
                height={100}
              />
            </div>
            <div className="absolute top-[50%] -translate-y-[0%] left-0 max-w-[175px] z-[1] hidden md:block">
              <Image
                src={"/images/popup/gsuite.png"}
                width={2000}
                height={100}
              />
            </div>
            <div className="absolute top-0 left-[50%] -translate-x-[50%] max-w-[200px] z-[1] hidden md:block">
              <Image src={"/images/popup/vs.png"} width={2000} height={100} />
            </div>
            <div className="absolute bottom-0 left-[50%] translate-x-[10%] max-w-[200px] z-[1] hidden md:block">
              <Image
                src={"/images/popup/domain.png"}
                width={2000}
                height={100}
              />
            </div>
            <div className="absolute top-[50%] -translate-y-[100%] right-0 max-w-[175px] z-[1] hidden md:block">
              <Image src={"/images/popup/gcc.png"} width={2000} height={100} />
            </div>
            <div className="flex items-center justify-center w-full z-[2] relative">
              <div className="bg-white w-full rounded-xl grid xl:grid-cols-5">
                <div className="p-10 xl:p-14 h-full flex flex-col items-center justify-start text-center xl:col-span-3">
                  <div
                    className={cn(
                      "font-[600] text-[#222121] text-xl",
                      montserratfont
                    )}
                  >
                    Remaining Time
                  </div>
                  <div
                    className={cn(
                      "mt-6 offer-modal-text-gradient font-black text-4xl",
                      montserratfont
                    )}
                  >
                    <OfferTimer timerRef={timerRef} />
                  </div>
                  <div className={cn("text-[#667394] mt-6", dmsansfont)}>
                    Get{" "}
                    <span className="text-[#2D6EE2] font-[600]">70% off</span>{" "}
                    on Web Hosting for limited time only. Free SSL and other
                    benefits await.
                  </div>
                  <div className="flex flex-col w-full items-start justify-start gap-4 mt-8">
                    <button
                      onClick={() => {
                        setIsModalOpen(false);
                        clearInterval(timerRef.current);
                        router.push("/web-hosting");
                      }}
                      className={
                        "border-2 border-[#4969FF] text-[#4969FF] lg:text-nowrap font-medium text-[14.5px] py-2.5 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap w-full flex items-center justify-center gap-2 " +
                        dmsansfont
                      }
                    >
                      Explore Now
                      <ArrowUpRight size={16} />
                    </button>
                    <Link
                      href="tel:+977-9815111199"
                      className={
                        "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap w-full flex items-center justify-center gap-2 " +
                        dmsansfont
                      }
                    >
                      <Phone size={16} />
                      Contact Us
                    </Link>
                  </div>
                </div>
                <div className="relative hidden xl:block xl:col-span-2">
                  <div className="absolute bottom-0 -right-2 h-full z-[1] flex items-end justify-end">
                    <Image
                      src={"/images/popup/girl.png"}
                      width={4000}
                      height={4000}
                      alt="girl"
                    />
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

export default OfferModal;
