import React from "react";
import { montserratfont } from "../font/montserrat";

const ModalCard = ({
  productKey,
  title,
  description,
  price,
  activeProduct,
  setActiveProduct,
}) => {
  return (
    <div className="px-5 h-full" onClick={() => setActiveProduct(productKey)}>
      <div
        className={
          productKey === activeProduct
            ? "flex flex-col items-start justify-center border-2 border-[#1D4191] bg-[#3066C2] rounded-3xl p-8"
            : "flex flex-col items-start justify-center border-2 border-[#1D4191] rounded-3xl p-8"
        }
      >
        <div
          className={
            productKey === activeProduct
              ? "font-[600] text-[20px] text-white " + montserratfont
              : "font-[600] text-[20px] text-[#142D57] " + montserratfont
          }
        >
          {title}
        </div>
        <div
          className={
            productKey === activeProduct
              ? "font-[400] mt-6 text-white " + montserratfont
              : "font-[400] mt-6 text-[#2A2A2A] " + montserratfont
          }
        >
          {description}
        </div>
        <div
          className={
            productKey === activeProduct
              ? "mt-6 text-white font-[500] text-[30px] "
              : "mt-6 text-[#142D57] font-[500] text-[30px] "
          }
        >
          रू.
          <span className={"font-[700] text-[48px] " + montserratfont}>
            {price}
          </span>
          <span className={"font-[400] text-[16px] " + montserratfont}>
            /mo
          </span>
        </div>
      </div>
    </div>
  );
};

export default ModalCard;
