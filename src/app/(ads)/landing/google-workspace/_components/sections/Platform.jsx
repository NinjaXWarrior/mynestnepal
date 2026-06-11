"use client";

import Image from "next/image";
import ContactButton from "../ui/Button";
import { FEATURES } from "../constants/index";
import { useState } from "react";
import Modal from "../modals/quotemodal";
import { ArrowUpRight } from "lucide-react";

export default function Platform() {
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  return (
    <section className="bg-white px-4 sm:px-5 py-10 sm:py-12 md:py-16 text-center sm:mb-3">
      <div className="mb-10 sm:mb-12 max-w-2xl space-y-4 mx-auto">
        <p
          className="
          font-helvetica-display font-semibold sm:font-medium
          text-xl sm:text-2xl md:text-3xl lg:text-4xl
          leading-tight tracking-[-0.015em]
          text-gray-900 
        "
        >
          <span> के </span>
          <span className="text-blue-500">Google Workspace</span> तपाईंको
          <br className="hidden sm:block" />
          business growth <span className="text-blue-500">को लागि</span> best
          fit <span className="text-blue-500"> हो?</span>
        </p>
        <p className="text-gray-800">
          Professional email, shared drives र real-time collaboration ले team
          performance improve गर्छ, errors घटाउँछ, र growth smooth बनाउँछ।
        </p>
      </div>

      {/* Workspace icon */}
      <Image
        src="/ads/icon.png"
        alt="Google Workspace Icon"
        width={246}
        height={36}
        className="mx-auto w-[180px] md:w-[246px]"
      />

      {/* Quote button */}
      <div className="max-w-xs mx-auto">
        <div className="">
          <ContactButton
            variant="default"
            size="big"
            href="#contact"

            iconSrc={null}
          text={
              <div className="flex items-center gap-1 group">
                Get a quotation{" "}
                <span className="inline-block text-sm sm:text-base md:text-lg font-light  leading-none">
                  <svg xmlns="http://www.w3.org/2000/svg" width={56} height={56} className="size-4 md:size-5 group-hover:rotate-45 transition-all " viewBox="0 0 56 56"><path fill="currentColor" d="M44.02 36.215V14.207c0-1.336-.844-2.227-2.227-2.227l-22.008.047c-1.289 0-2.156.961-2.156 2.063c0 1.101.984 2.039 2.062 2.039h6.985l11.156-.422l-4.266 3.75l-20.93 20.977c-.421.422-.655.937-.655 1.43c0 1.1.984 2.156 2.132 2.156c.54 0 1.032-.211 1.453-.633L36.543 22.41l3.75-4.242l-.422 10.664v7.477c0 1.078.938 2.062 2.063 2.062c1.101 0 2.086-.914 2.086-2.156"></path></svg>
                </span>
              </div>
            }
            className="mx-auto mt-10 px-5 py-2 text-sm sm:text-base md:text-lg min-w-[150px] sm:min-w-[170px] shadow-sm flex items-center justify-center gap-1.5 sm:gap-2"
            onClick={() => void 0}
          />

        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
        {FEATURES.map((feat, idx) => (
          <div
            key={idx}
            className="border rounded-lg p-6"
            style={{ borderColor: "#E6E6E6" }}
          >
            <h3 className="text-[20px]  font-semibold text-[#202124] mb-2 text-center">
              {feat.title}
            </h3>
            <p className="text-[18px]  font-medium text-[#4D4D4D] mb-1 text-center">
              {feat.highlight}
            </p>
            <p className="text-[16px] text-[#4D4D4D]  text-center">
              {feat.description}
            </p>
          </div>
        ))}
      </div>

      {showQuoteModal && <Modal isModalOpen={showQuoteModal} setIsModalOpen={() => setShowQuoteModal(false)} />}
    </section>
  );
}
