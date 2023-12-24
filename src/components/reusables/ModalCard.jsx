import React from "react";
import { montserratfont } from "../font/montserrat";

const ModalCard = ({ active }) => {
  return (
    <div className="px-5">
      <div
        className={
          active
            ? "flex flex-col items-start justify-center border-2 border-[#1D4191] bg-[#3066C2] rounded-3xl p-8"
            : "flex flex-col items-start justify-center border-2 border-[#1D4191] rounded-3xl p-8"
        }
      >
        <div
          className={active ? "font-[600] text-[20px] text-white " + montserratfont : "font-[600] text-[20px] text-[#142D57] " + montserratfont}
        >
          Web Essential
        </div>
        <div className={active ? "font-[400] mt-6 text-white " + montserratfont : "font-[400] mt-6 text-[#2A2A2A] " + montserratfont}>
          Affordable Web Hosting for Individuals and Small Business.
        </div>
        <div className={active ? "mt-6 text-white font-[500] text-[30px] " : "mt-6 text-[#142D57] font-[500] text-[30px] "}>
          रू.
          <span className={"font-[700] text-[48px] " + montserratfont}>90</span>
          <span className={"font-[400] text-[16px] " + montserratfont}>
            /mo
          </span>
        </div>
      </div>
    </div>
  );
};

export default ModalCard;
