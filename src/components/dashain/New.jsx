import React from "react";
import { montserratfont } from "../font/montserrat";
import { poppinsfont } from "../font/poppins";
import Button from "../reusables/Button";

const New = () => {
  return (
    <div className="container my-12">
      {" "}
      <div className="bg-gradient-to-b from-[#0E153D] to-[#263A84] md:bg-[url('/images/optimized/dashain/bg.png')] bg-cover h-[446px] p-6 flex flex-col justify-center items-center rounded-2xl ">
        <h2
          className={
            "font-extrabold text-[22px] sm:text-2xl md:text-3xl lg:text-[40px] !leading-[130%] text-white max-w-[670px] mx-auto text-center " +
            montserratfont
          }
        >
          Celebrate Dashain & Tihar with Limited Festival Hosting Offers
        </h2>
        <p
          className={
            "font-normal text-sm md:text-base !leading-7 text-white max-w-[641px] mx-auto text-center my-2 " +
            poppinsfont
          }
        >
          Every business has unique needs, and we’re here to help! This festive
          season of blessings and growth, Nest Nepal brings you exclusive
          discounts on hosting, domains, and cloud solutions
        </p>
        <div className="flex flex-col md:flex-row gap-4 mt-4 justify-center items-center ">
          <Button
            href="#plans"
            variant="primary"
            className="text-[#111944] bg-white w-full"
          >
            Get Your Festive Discount
          </Button>
          <Button
            href="#bestplans"
            className="border-[2px] border-white text-white w-full"
          >
            Check Other Plans
          </Button>
        </div>
      </div>
    </div>
  );
};

export default New;
