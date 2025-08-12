"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { poppinsfont } from "@/components/font/poppins";

const accordionData = [
  {
    title: "Local Expertise with Global Credentials",
    content:
      "Microsoft partners in Nepal provide region-specific solutions by fusing in-depth product knowledge with an awareness of regional business challenges.",
    image: "/images/optimized/microsoft-partner/imageone.png",
  },
  {
    title: "Genuine Microsoft Reseller in Nepal",
    content:
      "Avoid unauthorized sellers; certified partners ensure you receive licensed Microsoft software backed by Microsoft’s ecosystem.",
    image: "/images/optimized/microsoft-partner/image2.png",
  },
  {
    title: "Priority Access to Microsoft Resources",
    content:
      "Partners have direct connections to Microsoft, allowing faster resolution of technical issues, early access to features, and product roadmap insights.",
    image: "/images/optimized/microsoft-partner/image3.png",
  },
  {
    title: "Customized IT Consultation",
    content:
      "Unlike generic resellers, Microsoft Partners offer you strategic advice that is specific to the size, structure, and level of digital maturity of your company.",
    image: "/images/optimized/microsoft-partner/image4.png",
  },
  {
    title: "Recognition & Reliability You Can Trust",
    content:
      "Working with a Microsoft Partner in Nepal gives your business credibility, support, and assurance that you're backed by one of the world’s leading tech ecosystems.",
    image: "/images/optimized/microsoft-partner/image5.png",
  },
];

const Benifits = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const imageContainerRef = useRef(null);
  const prevIndexRef = useRef(0);

  const toggleAccordion = useCallback((index) => {
    setOpenIndex(index);
  }, []);

  useEffect(() => {
    if (prevIndexRef.current !== openIndex && prevIndexRef.current !== null) {
      gsap.fromTo(
        imageContainerRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
        }
      );
    }
    prevIndexRef.current = openIndex;
  }, [openIndex]);

  return (
    <div className="bg-[#005292] relative">
      <div className="container py-6 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          <div className="flex flex-col justify-center">
            <div>
              <h2
                className={
                  "font-[700] text-[22px] md:text-[40px] lg:text-[44px] leading-[130%] text-[#FFFFFF] mb-4 " +
                  montserratfont
                }
              >
                Benefits of Microsoft Partner in Nepal{" "}
              </h2>
              <p
                className={
                  "font-[500] text-[14px] md:text-base lg:text-lg leading-7 text-[#FFFFFF] max-w-2xl  mb-6 md:mb-12 " +
                  dmsansfont
                }
              >
                From localized support to trusted guidance, here’s why
                partnering with a certified Microsoft partner in Nepal brings
                lasting value to your business.
              </p>
              <div className="space-y-3 md:space-y-8">
                {accordionData.map((item, index) => (
                  <div
                    onClick={() => toggleAccordion(index)}
                    key={index}
                    className={`pb-3 md:pb-4 cursor-pointer border-b ${
                      openIndex === index
                        ? "border-[#B0D6F4]"
                        : "border-[#0364AD]"
                    }`}
                  >
                    <button
                      className="flex justify-between items-center w-full"
                      aria-expanded={openIndex === index}
                    >
                      <div className="flex items-center">
                        <span
                          className={
                            "inline-block mr-3 font-[500] text-white/80 text-2xl leading-[130%]" +
                            montserratfont
                          }
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3
                          className={
                            "font-[600] text-lg md:text-[28px] sm:leading-[42px] text-[#FFFFFF] text-left " +
                            montserratfont
                          }
                        >
                          {item.title}
                        </h3>
                      </div>
                      <span className="ml-4">
                        {openIndex === index ? (
                          <ChevronUp color="#FFFFFF" size={24} />
                        ) : (
                          <ChevronDown color="#0364AD" size={24} />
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
                          <p
                            className={
                              "font-[300] text-[14px] md:text-base leading-[140%] text-[#FFFFFF]/80 max-w-2xl pl-10 " +
                              dmsansfont
                            }
                          >
                            {item.content}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-center items-end h-full min-h-[300px] md:min-h-[500px]">
            <div
              ref={imageContainerRef}
              className="relative w-full h-[300px] md:h-full"
            >
              <Image
                src={accordionData[openIndex].image}
                alt={accordionData[openIndex].title}
                fill
                className="object-contain object-bottom"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className={
          "w-full bg-[#0067B8] text-white font-bold text-2xl leading-[100%] flex items-center py-1 md:py-1.5 overflow-hidden whitespace-nowrap absolute left-0 right-0 -bottom-9 z-10 " +
          poppinsfont
        }
      >
        <div className="animate-marquee flex items-center w-full">
          <span className="mx-6">Certified Microsoft Partner</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Microsoft 365 with Teams & Outlook</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">AI-Powered Copilot for Enterprises</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Microsoft Defender Security</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Office LTSC (Windows & macOS)</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Power BI Data Analytics</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Volume Licensing Solutions</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Local Technical Support</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Secure Deployment Assistance</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Real-Time Collaboration Tools</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Certified Microsoft Partner</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Microsoft 365 with Teams & Outlook</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">AI-Powered Copilot for Enterprises</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Microsoft Defender Security</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Office LTSC (Windows & macOS)</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Power BI Data Analytics</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Volume Licensing Solutions</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Local Technical Support</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Secure Deployment Assistance</span>
          <span className="mx-2 text-lg">◆</span>
          <span className="mx-6">Real-Time Collaboration Tools</span>
        </div>
      </div>
    </div>
  );
};

export default Benifits;
