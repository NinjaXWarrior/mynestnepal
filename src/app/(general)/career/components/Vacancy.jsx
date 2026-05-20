"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const faqs = [
  {
    category: "Step 1",
    question: "Browse Open Positions",
    answer: `Explore our current job openings and internships - each listing includes job details, responsibilities, and requirements. `,
  },
  {
    category: "Step 2",
    question: "Submit Your Application",
    answer: `Apply online with your CV, portfolio (if applicable), and a brief note to express interest in your career at Nest Nepal.`,
  },
  {
    category: "Step 3",
    question: "Screening and Assessment",
    answer: `Our team carefully reviews applications to identify the best fit. Depending on the role, you may undergo a candidate screening call or skills assessment.`,
  },
  {
    category: "Step 4",
    question: "On-site interview",
    answer: `Shortlisted candidates are invited for a final job interview with HR and hiring managers to discuss the role, culture, and growth opportunities.`,
  },
  {
    category: "Step 5",
    question: "Reference Check & Offer",
    answer: `We may conduct reference checks before sharing your offer letter with compensation and onboarding details.`,
  },
  {
    category: "Step 6",
    question: "Onboarding and Growth",
    answer: `Once you accept, we ensure a smooth employee onboarding process and support your growth within our team.`,
  },
];

export default function Vacancy() {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);
  const indicatorRef = useRef(null);
  const itemRefs = useRef([]);

  // Animate accordion open/close
  useEffect(() => {
    contentRefs.current.forEach((content, index) => {
      if (content) {
        if (index === activeIndex) {
          gsap.to(content, {
            height: "auto",
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          });
        } else {
          gsap.to(content, {
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          });
        }
      }
    });
  }, [activeIndex]);

  // Animate the blue scroll indicator pill to the active item
  useEffect(() => {
    const activeItem = itemRefs.current[activeIndex];
    const indicator = indicatorRef.current;
    if (!activeItem || !indicator) return;

    const parent = activeItem.closest(".accordion-scroll-wrapper");
    if (!parent) return;

    const parentRect = parent.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();

    const offsetTop = itemRect.top - parentRect.top;
    const height = itemRect.height;

    gsap.to(indicator, {
      top: offsetTop,
      height: height,
      duration: 0.4,
      ease: "power2.out",
    });
  }, [activeIndex]);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <div className="container pt-5" id="openings">
      <h1 className="text-[40px] leading-[110%] md:text-[44px] lg:text-[48px] font-semibold! text-center">
        Our Hiring Process
      </h1>
      <p className="text-center text-[20px] mt-4">
        We’ve designed a clear and candidate-friendly recruitment process to help you join the Nest Nepal family.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mt-6 md:mt-12">
        <div className="">
          <Image
            src="/images/optimized/career/Hiring.png"
            height={702}
            width={756}
            alt="security"
            className="object-contain rounded-xl"
          />
        </div>

        <div className="mt-0 flex flex-col justify-center items-center 8 col-span-1">
          {/* Wrapper with relative positioning for scroll bar */}
          <div className="accordion-scroll-wrapper relative flex gap-4">
            {/* Right-side blue indicator bar */}
            <div className="absolute right-0 top-0 bottom-0 w-[3px] bg-gray-100 rounded-full">
              <div
                ref={indicatorRef}
                className="absolute right-0 w-[3px] bg-blue-500 rounded-full"
                style={{ top: 0, height: 0 }}
              />
            </div>

            {/* Accordion items */}
            <div className="flex-1 pr-5 md:pr-10">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  ref={(el) => (itemRefs.current[index] = el)}
                  className="overflow-hidden border-b-[1.5px] border-gray-200 py-3.5"
                >
                  {/* Only show category badge when active */}
                  {activeIndex === index && (
                    <button className="border border-neutral-800 text-black rounded-2xl py-1 px-3 font-medium text-sm transition-colors mb-2">
                      {faq.category}
                    </button>
                  )}

                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center text-left transition-colors"
                  >
                    <span className={`text-[22px] md:text-[24px] leading-9 tracking-normal   ${activeIndex === index ? "font-semibold" : "font-normal"}`}>
                      {faq.question}
                    </span>
                  </button>

                  <div
                    ref={(el) => (contentRefs.current[index] = el)}
                    className="overflow-hidden"
                    style={{ height: 0, opacity: 0 }}
                  >
                    <div className="text-[14px] md:text-[16px] mt-2 leading-6 tracking-normal text-gray-500">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}