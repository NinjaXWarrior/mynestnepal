"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import HoverButton from "@/components/ui/HoverButton";
import { MoveUpRight } from "lucide-react";
import Modal from "@/components/reusables/Modal";

/* ---------- Carousel card content ---------- */
const cards = [
  { title: "ZoomMate", image: "/revamp/zoom/zoom1.webp" },
  { title: "ZoomMate", image: "/revamp/zoom/zoom1.webp" },
  { title: "AI Productivity Suite", image: "/revamp/zoom/zoom2.webp" },
  { title: "AI Productivity Suite", image: "/revamp/zoom/zoom2.webp" },
  { title: "Phone", image: "/revamp/zoom/zoom3.webp" },
  { title: "Phone", image: "/revamp/zoom/zoom3.webp" },
  { title: "Webinars", image: "/revamp/zoom/zoom4.webp" },
  { title: "Webinars", image: "/revamp/zoom/zoom4.webp" },
  { title: "Bonsai", image: "/revamp/zoom/zoom5.webp" },
  { title: "Bonsai", image: "/revamp/zoom/zoom5.webp" },
];

/* ---------- Carousel ---------- */
function ZoomCardCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: false,
    },
    [Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const scrollTo = useCallback(
    (index) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative w-full pb-10">
      {/* Container wrapper set to full-screen width with hidden overflow */}
      <div className="w-full overflow-hidden px-4 md:px-8" ref={emblaRef}>
        <div className="flex pt-6 pb-4 -ml-4">
          {cards.map(({ title, image }, i) => (
            <div 
              key={`${title}-${i}`} 
              className="min-w-0 pl-4 flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.333333%] lg:flex-[0_0_25%] xl:flex-[0_0_20%]"
            >
              {/* Card sizing adjusts perfectly inside the 1/5 layout space */}
              <div className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-2xl transition-transform duration-300 ease-out will-change-transform hover:z-20 hover:-translate-y-3">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover"
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 33vw, 20vw"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot pagination */}
      <div className="mt-8 flex items-center justify-center gap-1.5">
        {scrollSnaps.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => scrollTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === selectedIndex ? "w-5 bg-[#202020]" : "w-1.5 bg-[#202020]/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function ZoomPartnerHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("microsoft");
  return (
    <div className="w-full">
      <div className="relative overflow-hidden">
        <Modal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div className="relative mx-auto max-w-5xl px-6 pb-10 pt-14 text-center">
          <h1 className="gap-3 text-white text-[30px] sm:text-[36px]! lg:text-[54px]! font-semibold tracking-tight">
            <span className="relative inline-block h-[1em] w-[1em] shrink-0 align-middle">
              <Image
                src="/revamp/zoom/gemini.svg"
                alt="Gemini logo"
                fill
                className="object-contain"
                priority
              />
            </span>
            <span>
              Zoom Partner in Nepal for Business
              <br />
              Communication &amp; Collaboration
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm text-white/90 sm:text-lg">
            Nest Nepal is a certified Microsoft Partner based in Kathmandu,
            Nepal. We simplify the entire licensing and onboarding process so
            you can focus on growth.
          </p>
          <div className="mt-7 flex items-center justify-center gap-3">
            <HoverButton
              href="#plans"
              className="bg-white text-slate-900 hover:bg-slate-100 rounded-lg"
            >
              Check Plans
            </HoverButton>

            <HoverButton
              variant="outline"
              onClick={() => setIsModalOpen(true)}
              aria-label="Get a quotation"
              className="text-white rounded-lg border border-white gap-2"
            >
              <span className="flex items-center justify-center gap-2">
                <span>Get a quotation</span>
                <MoveUpRight className="w-4 h-4" />
              </span>
            </HoverButton>
          </div>
        </div>

        <ZoomCardCarousel />
      </div>
    </div>
  );
}