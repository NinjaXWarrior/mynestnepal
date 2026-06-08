"use client";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const ZohoAccordian = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  const faqs = [
    {
      title: "Cross-Device Accessibility",
      content:
        "Empower your blogging journey with easy site management, SEO tools, fast loading, and reliable backups. Build and scale your content smoothly while keeping your site secure, stable, and ready for growth.",
    },
    {
      title: "Seamless Team Collaboration",
      content:
        "Streamline your workflow with powerful tools, staging environments, Git-friendly setups, and flexible deployment options.",
    },
    {
      title: "Online Document Collaboration",
      content:
        "We make going online simple with reliable hosting in Nepal, 24/7 support, strong uptime, and scalable performance.",
    },
    {
      title: "Cloud Storage & Management",
      content:
        "Transition your website smoothly with secure migration, careful planning, minimal downtime, and full support throughout the process.",
    },
    {
      title: "Integrated Communication",
      content:
        "Secure business email with Zoho Mail, plus chat and video calls via Zoho Cliq & Zoho Meeting.",
    },
  ];

  useEffect(() => {
    contentRefs.current.forEach((content, index) => {
      if (!content) return;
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
    });
  }, [activeIndex]);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <div className="bg-white">
      <div className="container py-[2rem] pb-[4rem]">
        {/* MAIN GRID CONTAINER */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-stretch">
          {/* LEFT COLUMN: CONTENT */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <span className="inline-block bg-gradient-to-r from-[rgba(255,105,2,0.2)] to-[rgba(255,31,143,0.2)] rounded-full py-2 px-4 text-black text-sm font-medium w-fit">
                Zoho Workplace
              </span>
              <h2 className="font-semibold text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] leading-tight text-[#1D1E20]">
                What’s So Great about our Zoho Workplace plans?
              </h2>
              <p className="text-[#1D1E20] opacity-80 text-lg">
                Explore these features with every Zoho Mail plan.
              </p>
            </div>

            {/* MOBILE IMAGE (Hidden on LG) */}
            <div className="block lg:hidden relative w-full h-[300px] sm:h-[400px]">
              <Image
                fill
                className="rounded-xl object-cover"
                src="/images/optimized/zoho/zoho_accordian.webp"
                alt="zoho image mobile"
              />
            </div>

            {/* ACCORDION LIST */}
            <div className="space-y-2">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-4">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center py-3 text-left transition-colors hover:text-[#ffd6e1]"
                  >
                    <span className="font-bold text-xl sm:text-2xl text-[#1D1E20]">
                      {faq.title}
                    </span>
                    <ChevronDown
                      className={`w-6 h-6 transition-transform duration-300 ${
                        activeIndex === index
                          ? "rotate-180 text-[#ffd6e1]"
                          : "rotate-0"
                      }`}
                    />
                  </button>

                  <div
                    ref={(el) => (contentRefs.current[index] = el)}
                    className="overflow-hidden"
                    style={{ height: 0, opacity: 0 }}
                  >
                    <p className="text-[#4A4A4A] text-base sm:text-lg py-2 leading-relaxed">
                      {faq.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: DESKTOP IMAGE */}
          {/* The div uses h-full and the Image uses fill to match the height of the left column */}
          <div className="hidden lg:block relative w-full min-h-[500px] h-full">
            <Image
              src="/revamp/zoho/zohoaccordian.webp"
              alt="zoho_accordian"
              fill
              priority
              className="rounded-2xl object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default ZohoAccordian;
