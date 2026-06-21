import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ChevronDown, ChevronUp } from "lucide-react";

const GsapFaq = ({ setActiveIndex, activeIndex, contentRefs, data, py, pr , titleClassName="text-[#111111]"}) => {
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

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };
  return (
    <div className=" space-y-3 w-full">
      {data.map((faq, index) => (
        <div
          key={index}
          className={` overflow-hidden border-b-[1.5px] border-gray-300 pb-4.5 ${pr || "pr-5 md:pr-10 "} `}
        >
          <div
            onClick={() => toggleFAQ(index)}
            className={`w-full flex justify-between items-center  transition-colors cursor-pointer ${py || "py-1.5 sm:py-2"} `}
          >
            <span className={`text-start font-medium  text-lg md:text-[24px] leading-[125%] sm:leading-9 cursor-pointer tracking-[0px] ${titleClassName || ""}`}>
              {faq.question}
            </span>
            <ChevronUp
              className={` h-6 text-right  ml-auto transition-all duration-200 ease-out  ${activeIndex === index ? "" : "rotate-180"} ${titleClassName || ""}`}
            />
          </div>
          <div
            ref={(el) => (contentRefs.current[index] = el)}
            className="overflow-hidden "
            style={{ height: 0, opacity: 0 }}
          >
            <div className="  text-sm sm:text-[18px] leading-6  mt-4">
              {faq.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GsapFaq;
