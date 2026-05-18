"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import {
  User,
  EyeOff,
  Code2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: <User size={24} className="text-white" />,
    title: "Employee Owned",
    description:
      "Being employee-owned keeps us focused on the unique needs of our users, and we wouldn't have it any other way. We're committed to helping everyone find success online.",
  },
  {
    icon: <EyeOff size={24} className="text-white" />,
    title: "Passion for Privacy",
    description:
      "We believe in everyone's right to privacy, and we back that with a strong anti-spam policy and free Domain Privacy Protection.",
  },
  {
    icon: <Code2 size={24} className="text-white" />,
    title: "Embrace Open Source",
    description:
      "We strongly believe in providing open source solutions to our customers whenever possible.",
  },
  {
    icon: <ShieldCheck size={24} className="text-white" />,
    title: "Commitment to Security",
    description:
      "Our many security features include Multi Factor Authentication, enabled sFTP and free secure hosting with Let's Encrypt.",
  },
  {
    icon: <ShieldCheck size={24} className="text-white" />,
    title: "Commitment to Security",
    description:
      "Our many security features include Multi Factor Authentication, enabled sFTP and free secure hosting with Let's Encrypt.",
  },
];

export default function WhatMakesDifferent() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 2 },
      "(min-width: 1280px)": { slidesToScroll: 4 },
    },
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="relative w-full overflow-hidden bg-[#0a2a6e] py-[4.5rem] mb-[6rem]">
      {/* Decorative background curve */}
      <Image
        fill
        src="/images/home/blue_frame.png"
        alt="curve"
        className="object-cover"
      />
      <div className=" relative container z-[2]">
        {/* Header row */}
        <div className="relative z-10 mb-[58px] flex flex-col gap-14 md:flex-row md:items-end md:justify-between consistent">
          <div className=" ">
            <h2 className="text-3xl font-bold leading-[110%] text-white sm:text-4xl md:text-[56px] max-w-2xl">
              What Makes Nest Nepal So Different?
            </h2>
            <p className="mt-4 text-lg  text-white font-medium max-w-xl">
              With over 20 years of hosting experience, we focus on successful
              sites for web designers, developers, bloggers and online
              businesses.
            </p>
          </div>

          {/* Navigation buttons */}
          <div className="flex shrink-0 gap-3">
            <button
              onClick={scrollPrev}
              aria-label="Previous"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-white/40 text-white transition-all duration-200 hover:border-white hover:bg-white/10 active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-white/40 text-white transition-all duration-200 hover:border-white hover:bg-white/10 active:scale-95"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Embla Carousel */}
        <div className="relative z-10  consistent " ref={emblaRef}>
          <div className="flex gap-4">
            {features?.map((feature, idx) => (
              <div
                key={idx}
                className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_60%] md:flex-[0_0_45%] lg:flex-[0_0_28%] 2xl:flex-[0_0_28%]"
              >
                <div className="h-full rounded-2xl bg-white p-6 shadow-lg transition-transform duration-300 ">
                  {/* Icon */}
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0a2a6e]">
                    {feature.icon}
                  </div>

                  {/* Title */}
                  <h3 className="mb-5 text-2xl font-bold text-[#000000]">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lg leading-[24px] text-[#222]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
