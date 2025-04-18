"use client";

import Image from "next/image";
import React, { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const OtherServices = () => {
  const data = [
    {
      title: "Microsoft",
      description:
        "Your favorite Microsoft apps all in one, intuitive platform.",
      image: "/image_microsoft.png",
    },
    {
      title: "Zoom",
      description:
        "Seamless virtual meetings and collaboration for businesses of all sizes.",
      image: "/image_zoom.png",
    },
    {
      title: "Zoho Mail",
      description:
        "Reliable and efficient email communication for businesses of all sizes.",
      image: "/image_mail.png",
    },
    {
      title: "Microsoft",
      description:
        "Your favorite Microsoft apps all in one, intuitive platform.",
      image: "/image_microsoft.png",
    },
    {
      title: "Zoom",
      description:
        "Seamless virtual meetings and collaboration for businesses of all sizes.",
      image: "/image_zoom.png",
    },
    {
      title: "Zoho Mail",
      description:
        "Reliable and efficient email communication for businesses of all sizes.",
      image: "/image_mail.png",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);
  const cardWidth = 450;

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(newIndex);
    }
  };

  const handleIndicatorClick = (index) => {
    if (scrollRef.current) {
      const scrollAmount = index * cardWidth;
      scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  return (
    <div className="container mx-auto p-6 relative">
      <div className="text-center mb-6">
        <h1 className="font-poppins font-[700] text-4xl leading-[48px] text-[#323338]">
          Other Services We Provide
        </h1>
      </div>
      <div className="relative flex items-center">
        <button
          className="absolute left-[-50px] z-10 hidden md:block"
          onClick={scrollLeft}
        >
          <ChevronLeft size={32} />
        </button>
        <div
          ref={scrollRef}
          className="flex space-x-8 overflow-x-auto overflow-y-hidden scroll-smooth scrollbar-hide px-10 snap-x snap-always"
          onScroll={handleScroll}
        >
          {data.map((item, index) => (
            <div
              key={index}
              className="min-w-[300px] sm:min-w-[400px] transition-transform duration-300"
            >
              <div className="bg-white p-6">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={340}
                  height={450}
                />
                <div className="text-center mt-6">
                  <h2 className="font-poppins font-[600] text-xl leading-8 text-[#323338]">
                    {item.title}
                  </h2>
                  <p className="font-dmsans font-[300] text-sm leading-5 text-[#323338]">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          className="absolute right-[-50px] z-10 hidden md:block"
          onClick={scrollRight}
        >
          <ChevronRight size={32} />
        </button>
      </div>
      <div className="hidden md:flex justify-center mt-6">
        {data.slice(0, 4).map((_, index) => (
          <span
            key={index}
            className={`w-20 h-2.5 mx-2 rounded-full cursor-pointer transition-all ${
              index === currentIndex ? "bg-[#464843]" : "bg-[#D9D9D9]"
            }`}
            onClick={() => handleIndicatorClick(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default OtherServices;
