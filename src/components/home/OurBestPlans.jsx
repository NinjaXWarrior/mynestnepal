"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import homeData from "@/data/home.json";

const DropdownButton = ({ card }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  const openDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setIsOpen(true);
  };

  const closeDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => setIsOpen(false), 180);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  if (!card.dropdownLinks) {
    return (
      <Link
        href={card.link || "#"}
        className="flex items-center gap-1 text-[#101828] font-medium text-base hover:scale-105 transition-transform duration-200"
      >
        View Plans <ArrowRight size={16} strokeWidth={2.5} />
      </Link>
    );
  }

  return (
    <div
      ref={dropdownRef}
      className="relative w-fit"
      onMouseEnter={openDropdown}
      onMouseLeave={closeDropdown}
    >
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1 text-[#101828] font-medium text-base hover:scale-105 transition-transform duration-200  cursor-pointer"
      >
        View Plans{" "}
        <ArrowRight
          size={16}
          strokeWidth={2.5}
          className={`transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
        />
      </button>

      {isOpen && (
       <div className="absolute top-8 -right-8 w-56 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-[999] animate-in fade-in slide-in-from-top-2 duration-200">
          {card.dropdownLinks.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 text-sm text-[#101828] font-medium hover:bg-[#F5F8FF] hover:text-[#1057DD] border-b border-gray-50 last:border-none group hover:scale-105 transition-transform duration-200 "
            >
              <div className="relative w-5 h-5 mr-2 shrink-0">
                <Image src={item.imgUrl} alt={item.label} fill className="object-contain" />
              </div>
              <span className="flex-1">{item.label}</span>
              <ArrowRight
                size={14}
                className="ml-auto opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200"
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const OurBestPlans = () => {
  const { title, subtitle, cards } = homeData.our_best_plans;

  return (
    <section className="container py-12">
      <div className="text-center mb-10">
        <h2 className="font-bold text-[21px] md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center">
          {title}
        </h2>
        <p className="font-normal text-sm sm:text-base lg:text-xl text-center leading-[22px] text-[#242424] pt-3 sm:pt-5 max-w-4xl mx-auto">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col justify-between border border-[#E8E8E8] rounded-2xl px-6 pt-6 pb-2 bg-white duration-200 shadow-md"
          >
            <div className="mb-4">
              <span
                className="text-white text-sm font-medium px-3 py-2 rounded-full"
                style={{
                  background: "linear-gradient(115.58deg, #1A326D 28.88%, #045DC3 98.12%)",
                }}
              >
                {card.discount}
              </span>
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-[#414141] text-xl mb-2">{card.title}</h3>
              <p className="text-[#726C6C] text-base leading-[26px]">{card.description}</p>
            </div>

            <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#F0F0F0]">
              <Image
                src={card.icons.src}
                alt={card.icons.alt}
                width={card.icons.width ?? 80}
                height={28}
                className="object-contain"
              />
              <DropdownButton card={card} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurBestPlans;