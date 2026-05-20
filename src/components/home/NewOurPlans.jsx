"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

const hostingServices = [
  {
    title: "Reseller Solutions",
    description:
      "Launch your hosting business with simple management & scalable resources.",
    anchor: "reseller-hosting",
    bgImage: "/images/optimized/newourplans/grid_image4.png",
    imageClassName:
      "w-full h-auto bottom-6 2xl:w-[510px] 2xl:mx-auto 2xl:bottom-[4rem]",
  },
  {
    title: "Cloud Solution",
    description:
      "Power your business with flexible and high-performance cloud infrastructure built to scale.",
    anchor: "cloud-solution",
    bgImage: "/images/optimized/newourplans/grid_image1.png",
    imageClassName:
      "w-full 2xl:w-[450px] h-auto bottom-11 2xl:bottom-[6.5rem] 2xl:mx-auto",
    dropdownLinks: [
      { label: "Google Workspace", href: "/g-suite" },
      { label: "Zoho", href: "/zoho" },
      { label: "Ms office 365", href: "/microsoft-office-365" },
    ],
  },
  {
    title: "Web Hosting",
    description:
      "Fast, secure, and affordable web hosting for personal websites, blogs, and businesses.",
    anchor: "web-hosting",
    bgImage: "/images/optimized/newourplans/grid_image2.png",
    imageClassName: "w-[304px] h-auto bottom-14 ml-auto",
  },
  {
    title: "Cloud Hosting",
    description:
      "Scalable cloud hosting with better uptime, speed, and resources for growing websites and apps.",
    anchor: "cloud-hosting",
    bgImage: "/images/optimized/newourplans/grid_image3.png",
    imageClassName: "w-[270px] h-auto bottom-8 right-0 ml-auto mr-8",
  },
  {
    title: "VPS Hosting",
    description:
      "Dedicated resources, full control, and powerful performance for advanced projects and businesses.",
    anchor: "vps-hosting",
    bgImage: "/images/optimized/newourplans/grid_image5.png",
    imageClassName: "w-[330px] h-auto ml-auto bottom-14 2xl:w-[335px]",
  },
  {
    title: "WordPress Hosting",
    description:
      "Optimized WordPress hosting with fast speed, strong security, and hassle-free management.",
    anchor: "wordpress-hosting-in-nepal",
    bgImage: "/images/optimized/newourplans/grid_image6.png",
    imageClassName: "w-full h-auto xl:bottom-2 md:mt-auto",
  },
];

const DropdownButton = ({ plan }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  const openDropdown = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const closeDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // Close on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative w-fit"
      // Hover for desktop
      onMouseEnter={openDropdown}
      onMouseLeave={closeDropdown}
    >
      <button
        // Toggle for mobile
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1.5 border px-4 py-3 border-white text-white text-[16px] font-medium rounded-md hover:bg-white hover:text-[#1e56d4] transition-all duration-200 ease-in-out cursor-pointer"
      >
        Check Plans
        <ChevronDown
          size={14}
          strokeWidth={2.5}
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {/* Dropdown — rendered in a portal-like fixed position to escape overflow:hidden */}
      {isOpen && (
        <div
          className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden z-[999] animate-in fade-in slide-in-from-top-1 duration-200"
          onMouseEnter={openDropdown}
          onMouseLeave={closeDropdown}
        >
          {plan.dropdownLinks.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-4 py-2.5 text-[14px] text-[#1e56d4] font-medium hover:bg-blue-50 transition-colors duration-150 border-b border-gray-100 last:border-none cursor-pointer"
            >
              {item.label}
              <ArrowRight size={13} strokeWidth={2} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const NewOurPlans = () => {
  return (
    <section className="container py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="font-[650] text-[28px] md:text-[32px] lg:text-[48px] max-w-3xl mx-auto leading-[120%] text-[#242424]">
          Nest Nepal: Quality services with affordable pricing
        </h2>
        <p className="font-normal text-base lg:text-xl text-center leading-[1.375] text-[#393939] pt-5 max-w-4xl mx-auto">
          Get fast, secure, and affordable solutions to launch &amp; grow your
          business digitally.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {hostingServices.map((plan, index) => (
          <div
            key={index}
            className="relative rounded-2xl max-h-[442px] overflow-hidden bg-linear-to-br from-[#084182] via-[#0A4D9B] to-[#1E83F8] flex flex-col gap-4 group transition-transform duration-300 hover:shadow-xl"
          >
            {/* Text content */}
            <div className="relative z-10 flex flex-col justify-start p-7">
              <h3 className="font-semibold text-white text-[18px] mb-3">
                {plan.title}
              </h3>
              <p className="text-white/80 text-[16px] font-[300] leading-[20px] mb-[18px]">
                {plan.description}
              </p>

              {plan.dropdownLinks ? (
                <DropdownButton plan={plan} />
              ) : (
                <Link
                  href={`/${plan.anchor}`}
                  aria-label={`Check plans for ${plan.title}`}
                >
                  <button className="flex items-center gap-1.5 border px-4 py-3 border-white text-white text-[16px] font-medium rounded-md w-fit hover:bg-white hover:text-[#1e56d4] transition-all duration-200 ease-in-out cursor-pointer">
                    Check Plans
                    <ArrowRight size={14} strokeWidth={2.5} />
                  </button>
                </Link>
              )}
            </div>

            {/* Background image */}
            <Image
              quality={90}
              src={plan.bgImage}
              alt={plan.title}
              height={396}
              width={352}
              className={`object-contain relative z-[2] ${plan.imageClassName}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewOurPlans;
