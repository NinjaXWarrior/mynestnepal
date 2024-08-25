"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import React, { useRef, useEffect, useContext } from "react";

import { poppinsfont } from "../font/poppins";
import { OfferContexts } from "@/context/OfferContext";
import Notice from "../reusables/Notice";

const OfferBar = () => {
  const [remainingTime, setRemainingTime] = React.useState(0);
  const { offerVisible, setOfferVisible } = useContext(OfferContexts);

  const timerRef = useRef(null);
  const useEffectRef = useRef(false);

  useEffect(() => {
    const endDate = new Date("Sat Apr 13 2024 23:59:59 GMT+0545 (Nepal Time)");
    const now = new Date();

    const timeLeft = endDate.getTime() - now.getTime();
    if (timeLeft < 0) return;

    setOfferVisible("hidden");
    setRemainingTime(Math.trunc(timeLeft / 1000));

    if (useEffectRef.current != true) {
      useEffectRef.current = true;

      timerRef.current = setInterval(() => {
        setRemainingTime((prevCounter) => {
          if (prevCounter <= 0) {
            clearInterval(timerRef.current);
            setOfferVisible("hidden");
            return 0;
          }
          return prevCounter - 1;
        });
      }, 1000);
    }
  }, []);

  const days = Math.floor(remainingTime / 86400);
  const hours = Math.floor((remainingTime % 86400) / 3600);
  const minutes = Math.floor((remainingTime % 3600) / 60);
  const seconds = remainingTime % 60;

  return (
    <div
      id="offer-bar"
      className={`w-full ${offerVisible} transition-all ease-in-out duration-500 offer-bar`}
    >
      {/* <div className=" container py-[10px] flex gap-3 md:gap-0 flex-row w-full items-center justify-between">
        <div className="flex flex-col items-center justify-center w-full gap-1 basis-[90%]">
          <div
            className={
              "text-[14px] text-white font-[400] w-full leading-6 " +
              poppinsfont
            }
          >
            <span className="font-[600]">Happy New Year 2081 :</span> <span className="hidden md:inline">Get upto
            80% off on Cloud Hosting, Web Hosting and more with promo code: Use promo:</span>{" "}
            <span className="font-[700] bg-white text-[#D10000] px-2 py-[2px] ms-1 tracking-wider">
              "NESTRAKSHA"{" "}
            </span>
          </div>
        </div>
        <div className="flex md:flex-row flex-col gap-3 md:gap-0 md:items-center items-end justify-between md:justify-end w-full md:w-max basis-[10%]">
          <div className="hidden md:flex items-center justify-center gap-2">
            <div className="bg-white text-[#D10000] px-2 py-1 text-[13px] font-[500] rounded-md">
              {days}
              <span className="text-[12px] ps-1 font-[600]">d</span>
            </div>
            <div className="text-white text-[20px]">:</div>
            <div className="bg-white text-[#D10000] px-2 py-1 text-[13px] font-[500] rounded-md">
              {hours}
              <span className="text-[12px] ps-1 font-[600]">h</span>
            </div>
            <div className="text-white text-[20px]">:</div>
            <div className="bg-white text-[#D10000] px-2 py-1 text-[13px] font-[500] rounded-md">
              {minutes}
              <span className="text-[12px] ps-1 font-[600]">m</span>
            </div>
            <div className="text-white text-[20px]">:</div>
            <div className="bg-white text-[#D10000] px-2 py-1 text-[13px] font-[500] rounded-md">
              {seconds}
              <span className="text-[12px] ps-1 font-[600]">s</span>
            </div>
          </div>
          <Link
            href="/web-hosting/?offer=nestraksha#plans"
            className={
              "md:ms-12 text-[12px] font-[400] text-white rounded-[8px] py-[6px] px-4 bg-primaryBlue hover:scale-105 transition-all ease-in-out duration-300 flex items-center justify-center whitespace-nowrap " +
              poppinsfont
            }
          >
            Shop Now
            <ArrowRight size={14} className="ms-[6px]" />
          </Link>
        </div>
      </div> */}
      <Notice/>
    </div>
  );
};

export default OfferBar;