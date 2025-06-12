"use client";

import { Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import "./Data.css";
import Image from "next/image";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";

const Turn = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isModalOpen]);

  return (
    <div className="relative">
      <div className="container py-12">
        <div className="text-center">
          <p
            className={
              "font-[600] text-base sm:leading-7 text-[#FEBE3A] " + poppinsfont
            }
          >
            Data Visualization
          </p>
          <div
            className={
              "font-[700] text-[22px] sm:text-[40px] sm:leading-[130%] text-[#303030] " +
              montserratfont
            }
          >
            Turn Complex Data Into{" "}
            <span className="data-text-gradient">Simple Decisions</span>
          </div>
        </div>
        <div className="absolute top-0 left-0 z-[-1] hidden lg:block">
          <Image
            src={"/images/optimized/power-bi/snake.png"}
            alt="Snake"
            width={280}
            height={288}
          />
        </div>
        <div
          onClick={() => setIsModalOpen(true)}
          className="mt-8 relative group flex justify-center cursor-pointer"
        >
          <Image
            width={800}
            height={400}
            src="/images/optimized/power-bi/thumb.png"
            alt="Video thumbnail"
            className="rounded-2xl w-full xl:min-h-[649px]"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              className={
                "bg-gradient-to-r from-[#FFAF0F] to-[#FF7605] text-[#FFFFFF] font-medium text-[14.5px] py-3 rounded-md px-6 group-hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap text-center flex justify-center items-center gap-2 " +
                dmsansfont
              }
            >
              <Play size={18} />
              <span className="hidden sm:inline">Watch Now</span>{" "}
            </button>
          </div>
        </div>

        {isModalOpen && (
          <div
            onClick={() => setIsModalOpen(false)}
            className="bg-[rgba(0,0,0,0.75)] w-screen h-screen fixed top-0 left-0 z-[9999999999] flex items-center justify-center"
          >
            <div className="bg-transparent">
              <iframe
                src="https://www.youtube.com/embed/yKTSLffVGbk?autoplay=1"
                width="full"
                height="full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="md:min-w-[80vw] lg:min-w-[60vw] min-h-[60vh] min-w-[90vw]"
              ></iframe>
            </div>
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5"
            >
              <X className="text-white" size={32} />
            </button>
          </div>
        )}
      </div>{" "}
    </div>
  );
};

export default Turn;
