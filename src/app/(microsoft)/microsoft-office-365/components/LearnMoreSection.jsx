"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
  FileText,
  Table2,
  Presentation,
  Cloud,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback } from "react";

const cards = [
  {
    icon: FileText,
    iconBg: "bg-blue-600",
    category: "Professional Business Email ",
    description:
      "Create a professional email address using your domain and manage communication efficiently. Use Microsoft Outlook with Office 365 for advanced security, spam protection, and seamless access across all devices.",
  },
  {
    icon: Table2,
    iconBg: "bg-green-600",
    category: "Collaborate with Your Team",
    description:
      "Work together in real time with powerful Office 365 collaboration tools. Edit documents, spreadsheets, and presentations simultaneously using Word, Excel, and PowerPoint, while staying connected via Teams.",
  },
  {
    icon: Presentation,
    iconBg: "bg-red-500",
    category: "Secure Cloud Storage",
    description:
      "Store, organize, and access your files safely from anywhere with OneDrive and SharePoint. Keep your data protected while easily sharing files with your team and controlling permissions.",
  },
  {
    icon: Cloud,
    iconBg: "bg-blue-400",
    category: "Video Meetings & Communication",
    description:
      "Connect with your team and clients through secure HD video meetings. Host virtual meetings, presentations, and webinars using Microsoft Teams with screen sharing, recording, and collaborative chat.",
  },
];

function ServiceCard({ icon: Icon, iconBg, category, description }) {
  return (
    <div className="flex-none w-[80%] sm:w-[45%] xl:w-[24%] bg-white rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[200px]">
      <div>
        <div
          className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center mb-4`}
        >
          <Icon className="w-5 h-5 text-white" strokeWidth={1.8} />
        </div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          {category}
        </p>
        <p className="text-gray-900 text-base font-medium leading-snug">
          {description}
        </p>
      </div>
      <Link
        href="https://nestnepal.com/blog/"
        className="mt-6 flex items-center gap-2"
        target="_blank"
        rel="noopener noreferrer"
      >
        <button className=" bg-gray-900 hover:bg-gray-700 transition-colors text-white text-sm font-medium p-2 rounded-lg">
          <ChevronRight className="w-4 h-4" />
        </button>
        Learn more
      </Link>
    </div>
  );
}

export default function LearnMoreSection({ tag, heading, cardData = cards }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="relative py-16  overflow-hidden min-h-[480px]">
      {/* Background image */}
      <Image
        fill
        src="/images/ltsc/learnmore_cover.jpg"
        alt="Microsoft 365 Cover"
        className="object-cover"
      />

      <div className="relative z-10 container">
        <section className=" flex flex-col sm:flex-row gap-4 items-end justify-between mb-6 sm:mb-8">
          {/* Header */}
          <div className="">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
              {tag || " More Microsoft 365"}
            </p>
            <h2 className="text-[28px] sm:text-[32px] lg:text-4xl 2xl:text-5xl font-normal text-gray-900 leading-[110%] sm:max-w-lg">
              {heading ||
                " Powerful microsoft office 365 Tools for Your Business"}
            </h2>
          </div>

          {/* Nav buttons */}
          <div className="flex gap-3 ml-auto">
            <button
              onClick={scrollPrev}
              className="w-10 h-10 rounded-full border border-black bg-transparent hover:bg-white flex items-center justify-center transition-colors"
              aria-label="Previous"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={scrollNext}
              className="w-10 h-10 rounded-full border border-black bg-transparent hover:bg-white flex items-center justify-center transition-colors"
              aria-label="Next"
            >
              <ArrowRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </section>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {cardData.map((card, i) => (
              <ServiceCard key={i} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
