"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";

const accordionData = [
  {
    title: "Scalable Cloud Infrastructure",
    content:
      "Scale your applications and IT resources on demand. Perfect for startups, SMEs, and enterprises in Nepal looking to grow without heavy upfront costs.",
  },
  {
    title: "Enterprise-Grade Security & Compliance",
    content:
      "Protect sensitive business and customer data with Azure’s built-in encryption, threat detection, and compliance certifications (ISO, GDPR, HIPAA).",
  },
  {
    title: "Smarter AI, Analytics & Data Services",
    content:
      "Turn data into decisions with Azure AI, Cognitive Services, and Synapse Analytics, empowering Nepali businesses to innovate and stay competitive.",
  },
  {
    title: "Hybrid & Multi-Cloud Flexibility",
    content:
      "Adopt cloud at your own pace. Azure Arc and hybrid solutions let you manage on-premises, multi-cloud, and edge environments seamlessly.",
  }
];

const Complete = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = useCallback((index) => {
    setOpenIndex(index);
  }, []);

  return (
    <div className="container my-12">
      <p className="bg-[#0078D436] inline-block px-2 py-1 rounded-full">Solutions</p>
      <h2
        className=
        "font-bold text-[22px] md:text-[40px] text-left leading-[130%] text-[#303030] mb-6 md:mb-8 "

      >
        Find solutions for putting your ideas into action      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <div className="flex flex-col">
          <div>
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
                        "font-semibold text-lg md:text-[28px] sm:leading-[42px] text-[#303030] text-left "
                      }
                    >
                      {item.title}
                    </h3>
                    <span className="ml-4">
                      {openIndex === index ? (
                        <ChevronUp color="#2A71F2" size={24} />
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
                            "font-medium text-[14px] md:text-base leading-[140%] text-[#565656] max-w-2xl "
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
            className="relative w-full h-[300px] md:h-full"
          >
            <Image
              src="/images/optimized/microsoft-azure/left1.png"
              alt="Microsodft azure"
              fill
              className="object-contain object-bottom"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Complete;
