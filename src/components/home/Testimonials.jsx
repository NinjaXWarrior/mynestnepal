"use client";

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import { dmsansfont } from "../font/dmsans";
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { useRef } from "react";

const TestimonialsData = [
  {
    quote:
      "Building our website with Nest Nepal cPanel was user-friendly and as easy as delivering food to our customers.",
    name: "Sunil Yadav",
    designation: "Founder of Bhojmandu",
    image: "/images/hero/home-main.png",
  },
  {
    quote:
      "Building our website with Nest Nepal cPanel was user-friendly and as easy as delivering food to our customers.",
    name: "Sunil Yadav",
    designation: "Founder of Bhojmandu",
    image: "/images/hero/tst1.png",
  },
];

const Testimonials = () => {
  const testimonialsSlider = useRef(null);
  var settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    adaptiveHeight: true,
    arrows: false,
  };
  return (
    <div className="container flex items-center justify-center my-14">
      <div className="w-full relative">
        <Slider {...settings} ref={testimonialsSlider}>
          {TestimonialsData.map((item, index) => (
            <div key={index}>
              <div className="grid md:grid-cols-7 gap-8 w-full min-h-[500px] max-h-[500px]">
                <div className="min-h-[500px] max-h-[500px] relative col-span-2 w-full rounded-2xl overflow-hidden hidden md:block">
                  <Image
                    src={item.image}
                    alt="testimonials"
                    fill
                    objectFit="cover"
                  />
                </div>
                <div className="md:col-span-5 flex flex-col items-start justify-end p-10 relative">
                  <div className="mb-10">
                    <Image
                      src={"/images/hero/tstqt.png"}
                      alt="quote"
                      width={60}
                      height={60}
                    />
                  </div>
                  <div
                    className={`${dmsansfont} text-[28px] font-[500] md:max-w-[800px] w-full`}
                  >
                    {item.quote}
                  </div>
                  <div className="my-10 w-full relative h-[1px]">
                    <Image
                      src={"/images/hero/tstln.png"}
                      alt="testimonials"
                      fill
                    />
                  </div>
                  <div className="relative w-full">
                    <div className={`${dmsansfont} text-[19px] font-[700]`}>
                      {item.name}
                    </div>
                    <div className={`${dmsansfont} text-[18px] font-[500]`}>
                      {item.designation}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
        <div className="absolute bottom-10 right-10 flex items-center justify-center gap-4">
          <button
            onClick={() => {
              testimonialsSlider.current?.slickPrev();
            }}
            className="bg-[#F5F8FF] rounded-[50%] h-[45px] w-[45px] flex items-center justify-center"
          >
            <ChevronLeft size={24} color="#1818B3" />
          </button>
          <button
            onClick={() => {
              testimonialsSlider.current?.slickNext();
            }}
            className="bg-[#F5F8FF] rounded-[50%] h-[45px] w-[45px] flex items-center justify-center"
          >
            <ChevronRight size={24} color="#1818B3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
