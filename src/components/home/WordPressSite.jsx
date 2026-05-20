"use client";
import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, Plus, Minus } from "lucide-react";
import Image from "next/image";
import { gsap } from "gsap";
import { useRouter } from "next/navigation";
import Link from "next/link";
import CustomButton from "../reusables/CustomButton";

const WordPressSite = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRefs = useRef([]);

  const faqs = [
    {
      title: "For Bloggers",
      content:
        "Empower your blogging journey with easy site management, SEO tools, fast loading, and reliable backups. Build and scale your content smoothly while keeping your site secure, stable, and ready for growth with our wordpress hosting.",
    },
    {
      title: " For Developers",
      content:
        "Streamline your workflow with powerful tools, staging environments, Git-friendly setups, and flexible deployment options with our most reliable wordpress hosting. Test safely, ship confidently, and move from development to production with speed, control, and fewer blockers.",
    },
    {
      title: "For Businesses",
      content:
        "We make going online simple with affordable wordpress hosting in Nepal - 24/7 support, strong uptime, and scalable performance. Keep your website running smoothly, build trust with your customers, and focus on growing your business without technical worries.",
    },
    {
      title: "Website Migration",
      content:
        "Transition your website smoothly with secure migration, careful planning, minimal downtime, and full support throughout the process. We handle files, databases, and settings with precision to ensure a safe, stable, and hassle-free move to your new hosting environment.",
    },
  ];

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
    <div className="bg-[#141414]">
      <div className="container py-16 sm:py-20 lg:py-24">
        <h2 className="font-semibold text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px]  lg:leading-13.75 md:-tracking-[1.5px] mb-6  capitalize max-w-176.25 text-white w-full lg:w-[60%] 2xl:w-[40%] leading-tight">
          Build your WordPress site effortlessly and quickly for online success
        </h2>
        <section className="grid grid-cols-1 lg:flex justify-between gap-10 xl:gap-14">
          <div className=" space-y-10 md:space-y-6 lg:flex-1">
            <p className="leading-[130%] paragraph text-white">
              Empower your blogging journey with intuitive site management,
              powerful SEO tools, and reliable performance, all backed by the
              best wordpress hosting in Nepal for small businesses, so you can focus
              on creating content that truly shines
            </p>
            <div className="flex items-center gap-8 mt-8">
              <CustomButton
                py={"py-2.5 md:py-3"}
                rounded={"rounded-lg"}
                onClick={() => {
                  window.location.href = "/wordpress-hosting-in-nepal/";
                }}
              >
                Get Started
              </CustomButton>
              <Link href="/wordpress-hosting-in-nepal/#plans">
                <button className="text-white flex gap-1.5 items-center cursor-pointer transition-transform hover:scale-101">
                  Check Plans
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M2 13v-2h16.172l-3.95-3.95l1.414-1.414L22 12l-6.364 6.364l-1.414-1.414l3.95-3.95z"></path></svg>
                </button>
              </Link>
            </div>
            <Image
              className="rounded-xl w-full md:w-fit lg:w-full block lg:hidden h-auto sm:h-87.5 object-contain md:mr-auto lg:mr-0"
              src="/images/optimized/home/blog_cover.png"
              alt="wordpress_site"
              height={610}
              width={375}
            />

            {/* FAQs */}
            <div className="mt-9.5 space-y-4 w-full lg:w-[85%]">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className=" overflow-hidden border-b-[1.5px] border-gray-200 pb-4.5 pr-5 md:pr-10 "
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center   text-left text-white cursor-pointer transition-colors"
                  >
                    <span className="font-medium sm:font-bold text-[24px] leading-9 tracking-normal ">
                      {faq.title}
                    </span>
                  </button>
                  <div
                    ref={(el) => (contentRefs.current[index] = el)}
                    className="overflow-hidden"
                    style={{ height: 0, opacity: 0 }}
                  >
                    <div className="text-white text-[14px] sm:text-[18px] mt-4 leading-6 tracking-normal font-normal">
                      {faq.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Image
            quality={100}
            className="rounded-xl h-auto sm:h-105  xl:h-155 w-full lg:w-[50%] xl:w-179 hidden lg:block "
            src="/images/optimized/home/wp.png"
            alt="wordpress_site"
            height={620}
            width={716}
          />
        </section>
      </div>
    </div>
  );
};

export default WordPressSite;
