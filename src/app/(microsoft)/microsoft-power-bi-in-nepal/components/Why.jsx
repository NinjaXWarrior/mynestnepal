"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";

const accordionData = [
  {
    title: "Real-Time Interactive Dashboards",
    content:
      "Track your business performance as it happens—with no delays. Build dynamic, visually-rich dashboards that update automatically in real time. Whether you're monitoring sales, operations or customer behavior, you'll always have the most current data at your fingertips.",
    image: "/images/optimized/power-bi/left1.png",
  },
  {
    title: "Seamless Data Integration",
    content:
      "Easily connect to hundreds of data sources—on-premise or cloud-based—and unify them to gain comprehensive insights from all your business data in one place.",
    image: "/images/optimized/power-bi/left.png",
  },
  {
    title: "Advanced Analytics with DAX & AI",
    content:
      "Use Data Analysis Expressions (DAX) for powerful custom calculations. Enhance insights using AI capabilities like natural language queries, anomaly detection, and predictive analytics.",
    image: "/images/optimized/power-bi/left3.png",
  },
  {
    title: "Microsoft 365 & Teams Integration",
    content:
      "Collaborate on insights using Teams and Excel. Share reports and dashboards directly in your Microsoft ecosystem to keep everyone aligned and data-driven.",
    image: "/images/optimized/power-bi/newleft4.png",
  },
];

const Why = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const imagecontainerRef = useRef(null);
  const prevIndexRef = useRef(0);

  const toggleAccordion = useCallback((index) => {
    setOpenIndex(index);
  }, []);

  useEffect(() => {

    if (prevIndexRef.current !== openIndex && prevIndexRef.current !== null) {
      gsap.fromTo(
        imagecontainerRef.current,
        { x: -50, opacity: 0 },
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
    <div className="container my-8 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <div className="flex justify-center items-end h-full min-h-[300px] md:min-h-[500px]">
          <div
            ref={imagecontainerRef}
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
        <div className="flex flex-col justify-center">
          <div>
            <h2
              className={
                "font-bold text-[22px] md:text-[40px] leading-[130%] text-[#303030] mb-6 md:mb-8 " +
                montserratfont
              }
            >
              Why Power BI
            </h2>
            <div className="space-y-3 md:space-y-4">
              {accordionData.map((item, index) => (
                <div
                  onClick={() => toggleAccordion(index)}
                  key={index}
                  className="border-b border-gray-300 pb-3 md:pb-4 cursor-pointer"
                >
                  <button
                    className="flex justify-between items-center w-full"
                    aria-expanded={openIndex === index}
                  >
                    <h3
                      className={
                        "font-semibold text-lg md:text-[28px] sm:leading-[42px] text-[#303030] text-left " +
                        montserratfont
                      }
                    >
                      {item.title}
                    </h3>
                    <span className="ml-4">
                      {openIndex === index ? (
                        <ChevronUp color="#FFC842" size={24} />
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
                        <p
                          className={
                            "font-medium text-[14px] md:text-base leading-[140%] text-[#565656] max-w-2xl " +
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
      </div>
    </div>
  );
};

export default Why;
