"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const accordionData = [
  {
    title: "Secures your internet activity",
    content:
      "NordVPN encrypts every connection, whether you’re in the office or working remotely. This protects sensitive data and ensures secure access to internal systems from anywhere.",
    image: "/images/optimized/nord-vpn/whyvpn1.png",
  },
  {
    title: "Unlocks global business tools and platforms",
    content:
      "With NordVPN, your team can access geo-restricted services, SaaS platforms, or client portals securely, no matter where they’re located.",
    image: "/images/optimized/nord-vpn/whyvpn2.png",
  },
  {
    title: "Boosts your online privacy",
    content:
      "NordVPN hides your IP address and browsing activity from trackers, ISPs, and potential threats. Stay anonymous and secure, wherever you are: at home, work, or on the go.",
    image: "/images/optimized/nord-vpn/whyvpn3.png",
  },
  //   {
  //     title: "Microsoft 365 & Teams Integration",
  //     content:
  //       "Collaborate on insights using Teams and Excel. Share reports and dashboards directly in your Microsoft ecosystem to keep everyone aligned and data-driven.",
  //     image: "/images/optimized/power-bi/newleft4.png",
  //   },
];

const WhyVPN = () => {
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
    <div className="container my-8 md:my-12">
      <div className="sm:pb-10">
        <h2
          className={
            "text-[22px] md:text-3xl lg:text-[40px] text-center text-[#242424] font-[700] sm:leading-10 md:leading-[52px] " +
            montserratfont
          }
        >
          Why You Should Use A VPN in Nepal?
        </h2>
        <p
          className={
            "text-[14px] sm:text-lg text-center font-[500] text-[#393939] sm:leading-[44px] md:leading-[140%] pt-5 max-w-5xl mx-auto " +
            dmsansfont
          }
        >
          Access the internet freely, securely, and without borders to stay
          connected to your favorite apps and sites. NordVPN protects your
          online activity from surveillance, data theft, and insecure networks,
          giving you true digital privacy and peace of mind in Nepal and beyond.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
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
        <div className="flex flex-col justify-center">
          <div>
            {/* <h2
                className={
                  "font-[700] text-[22px] md:text-[40px] leading-[130%] text-[#303030] mb-6 md:mb-8 " +
                  montserratfont
                }
              >
                Why You Should Use A VPN in Nepal?
              </h2> */}
            <div className="space-y-3 md:space-y-6">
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
                        "font-[600] text-lg md:text-[28px] sm:leading-[42px] text-[#303030] text-left " +
                        montserratfont
                      }
                    >
                      {item.title}
                    </h3>
                    <span className="ml-4">
                      {openIndex === index ? (
                        <ChevronUp color="#4580FF" size={24} />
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
                            "font-[500] text-[14px] md:text-base leading-[140%] text-[#565656] max-w-2xl " +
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

export default WhyVPN;
