"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";

const accordionData = [
  {
    title: "All-in-One Threat Protection",
    content:
      "Get comprehensive protection against malware, ransomware, phishing, and zero-day attacks.",
  },
  {
    title: "Tailored Security for Growing Businesses",
    content:
      "Deploy scalable, business-ready security with cloud-integrated threat management tailored to your organization’s needs.",
  },
  {
    title: "AI-Powered Detection and Response",
    content:
      "Harness AI and automation to detect threats early, disrupt ransomware in progress, and get automated investigation and remediation.",
  },
  {
    title: "Seamless Cross-Device Coverage",
    content:
      "Protect every endpoint. Windows, macOS, iOS, and Android, with centralized control and simplified onboarding.",
  },
];

const Complete = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = useCallback((index) => {
    setOpenIndex(index);
  }, []);

  return (
    <div className="container py-12">
      <h2 className={"font-bold text-[22px] md:text-[40px] leading-[130%] text-[#303030] mb-6 " + montserratfont}>
        Complete Online Protection Package{" "}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <div className="flex items-center">
          <div className="space-y-3 md:space-y-4">
            {accordionData.map((item, index) => (
              <div
                key={index}
                className="border-b border-gray-300 pb-3 md:pb-4 cursor-pointer"
              >
                <button
                  className="flex justify-between items-center w-full"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`accordion-content-${index}`}
                >
                  <h3 className={"font-semibold text-lg md:text-[28px] leading-[1.3] md:leading-[42px] text-[#303030] text-left " + montserratfont}>
                    {item.title}
                  </h3>
                  <span className="ml-4">
                    {openIndex === index ? (
                      <ChevronUp color="#8BC9FF" size={24} />
                    ) : (
                      <ChevronDown color="#303030" size={24} />
                    )}
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      id={`accordion-content-${index}`}
                      className="mt-2 overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <p className={"font-medium text-[14px] md:text-base leading-[160%] text-[#565656] " + dmsansfont}>
                        {item.content}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden md:flex justify-center items-center">
          <div className="relative rounded-2xl overflow-hidden">
            <Image
              width={658}
              height={387}
              src="/images/optimized/defender/complete.gif"
              alt="Why Power BI"
              className="rounded-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Complete;
