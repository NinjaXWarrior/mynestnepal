"use client";
import Modal from "@/components/reusables/Modal";
import Link from "next/link";
import { useState } from "react";
import HoverButton from "../ui/HoverButton";

export default function HeroContentLeft({
  badge,
  h1 = [],
  h1Color = "text-gray-900",
  h1Size = "text-3xl sm:text-4xl md:text-5xl lg:text-[44px] xl:text-[48px]",
  description,
  descColor = "text-gray-500",
  descSize = "text-sm sm:text-base md:text-lg",
  features = [],
  pricing,
  primaryBtn,
  secondaryBtn,
  featureIconColor,
  stackedAvatars,
  featureTextColor = "text-gray-800",
}) {
  // 2. Define the modal states directly inside this component
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("default");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="flex flex-col my-2 sm:my-3 md:my-4 lg:my-6 xl:my-4">
        {badge?.show && (
          <span
            className={`inline-flex items-center w-fit px-3 py-0.5 sm:px-4 sm:py-1 rounded-full text-xs sm:text-xs font-normal tracking-wide mb-2 md:mb-3 lg:mb-4 ${badge.className}`}
          >
            {badge.text}
          </span>
        )}

        {/* Customizable heading tag */}
        <h1 className={`font-semibold! mb-3 md:mb-4 ${h1Color} ${h1Size}`}>
          {Array.isArray(h1)
            ? h1.map((segment, index) => (
              <span key={index} className={segment.className || ""}>
                {segment.text}
                {segment.br}
              </span>
            ))
            : h1}
        </h1>

        <p
          className={`leading-normal mb-3 md:mb-4 lg:max-w-xl ${descColor} ${descSize}`}
        >
          {description}
        </p>

        {features.length > 0 && (
          <ul className="flex flex-col gap-2 md:gap-2 my-4">
            {features.map((feature, i) => (
              <li
                key={i}
                className="flex items-center gap-1.5 md:gap-2 text-sm md:text-base text-gray-800"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 shrink-0"
                  style={{ color: featureIconColor || "#262626" }}
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 21a9 9 0 1 0 0-18a9 9 0 0 0 0 18m-.232-5.36l5-6l-1.536-1.28l-4.3 5.159l-2.225-2.226l-1.414 1.414l3 3l.774.774z"
                  />
                </svg>
                <span className={featureTextColor}>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {pricing?.show && (
          <div className="flex items-center gap-3 md:gap-4 flex-wrap mb-4 md:mb-6">
            <span
              className={`text-sm md:text-base font-medium ${pricing.labelColor}`}
            >
              {pricing.label}
            </span>
            <div className="relative flex items-baseline gap-1 md:gap-1.5">
              {pricing.discount?.show && (
                <span
                  className={`absolute -top-3 sm:-top-3.5 right-10 md:right-12 text-[10px] sm:text-[12px] font-bold px-1.5 py-0.5 rounded-full z-10 whitespace-nowrap ${pricing.discount.className}`}
                >
                  {pricing.discount.text}
                </span>
              )}
              <span
                className={`text-3xl sm:text-4xl md:text-5xl font-extrabold leading-none ${pricing.priceColor}`}
              >
                {pricing.price}
              </span>
              <span
                className={`flex items-center gap-1 md:gap-2 text-xs md:text-sm leading-tight ${pricing.labelColor}`}
              >
                <span>/{pricing.cycle}</span>
                <span>{pricing.duration}</span>
              </span>
            </div>
          </div>
        )}
        {/* <HoverButton
                  onClick={() => setIsModalOpen(true)}
                  aria-label="View available web hosting plans"
                  className="rounded-lg bg-[#E02F1F] text-white"
                  variant="default">
                  Talk to an Expert
                </HoverButton>

                <HoverButton
                  href="#plans"
                  aria-label="View available web hosting plans"
                  className="rounded-lg border border-white text-white"
                  variant="default">
                  <span className="flex items-center gap-2">
                    View plans
                    <MoveUpRight aria-hidden="true" size={14} />
                  </span>
                </HoverButton> */}
        <div className="flex flex-wrap gap-3 md:gap-4 items-center mb-5 mt-4 md:mb-6 lg:mb-8">
          {primaryBtn?.show && (
            <HoverButton
              href={primaryBtn.href}
              className={`inline-flex items-center justify-center font-semibold text-xs sm:text-sm md:text-base px-4 py-2 md:px-5 md:py-1 rounded-md ${primaryBtn.className}`}
            >
              {primaryBtn.text}
            </HoverButton>
          )}

          {/* 3. Button triggers the local state directly */}
          {secondaryBtn?.show && (
            <HoverButton
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(true)}
              className={`inline-flex items-center justify-center font-semibold text-xs sm:text-sm md:text-base gap-1.5 md:gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-md ${secondaryBtn.className}`}
            >
             <span className="flex items-center gap-2">
               {secondaryBtn.text}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-move-up-right w-3.5 h-3.5 md:w-4 md:h-4"
              >
                <path d="M13 5H19V11" />
                <path d="M19 5L5 19" />
              </svg>
             </span>
            </HoverButton>
          )}

        </div>
        {/* 2. Generic Stacked Avatars/Icons Section */}
        {stackedAvatars?.show &&
          stackedAvatars.items &&
          stackedAvatars.items.length > 0 && (
            <div className="flex flex-col gap-3 mt-2">
              {stackedAvatars.label && (
                <span className="text-sm md:text-base font-bold text-gray-800">
                  {stackedAvatars.label}
                </span>
              )}
              <div className="flex items-center -space-x-4 overflow-hidden">
                {stackedAvatars.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="inline-block h-9 w-9 md:h-10 md:w-10 rounded-full bg-cover bg-center flex-shrink-0"
                    style={{
                      backgroundImage: item?.imageSrc
                        ? `url(${item.imageSrc})`
                        : "none",
                    }}
                    title={item?.alt || ""}
                  />
                ))}
              </div>
            </div>
          )}
      </div>
    </>
  );
}
