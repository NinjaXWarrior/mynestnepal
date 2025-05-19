import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { Check } from "lucide-react";
import Image from "next/image";
import React from "react";

const features = [
  "Automatic Data Protection",
  "Blazing Fast Performance",
  "Optimized for High Traffic",
  "Fast and Reliable Service",
];

const Explore = () => {
  return (
    <section className="bg-[#3F3F3F] my-12">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
          <div className="lg:col-span-6 flex flex-col justify-center items-start space-y-6">
            <h2
              className={
                "font-bold text-[40px] md:text-[50px] leading-[130%] text-white " +
                montserratfont
              }
            >
              Explore hosting plans which best fits your business.
            </h2>

            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="h-5 w-5 bg-white rounded-full flex justify-center items-center">
                    <Check strokeWidth={2} size={12} />
                  </div>
                  <span
                    className={
                      "text-white text-lg md:text-xl leading-5 " + dmsansfont
                    }
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <form className="w-full max-w-[600px] min-w-[280px] md:min-w-[450px] bg-white px-3 py-1 rounded-full flex items-center justify-between shadow-[0px_5px_10px_rgba(0,0,0,0.05)]">
              <input
                type="text"
                placeholder="Enter your email address"
                className={
                  "flex-1 px-3 py-2 md:py-3 lg:py-4 text-sm md:text-base border-none outline-none rounded-full font-[300] leading-5 text-[#3F3F3F] " +
                  dmsansfont
                }
              />
              <button
                type="submit"
                className={
                  "bg-[#3F3F3F] text-white px-4 py-2 md:px-6 md:py-3 rounded-full font-[600] text-xs md:text-sm lg:text-base hover:scale-105 transition-transform duration-300 ease-in-out whitespace-nowrap " +
                  dmsansfont
                }
              >
                Sign Up
              </button>
            </form>
          </div>

          <div className="lg:col-span-4 flex justify-center items-center">
            <Image
              src="/images/optimized/nepali-comments/man.png"
              alt="Man exploring hosting options"
              width={500}
              height={500}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Explore;
