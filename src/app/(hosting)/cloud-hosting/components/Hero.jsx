"use client";
import "@/components/home/Home.css";
import HeroBadge from "@/components/reusables/HeroBadge";
import HeroBlurBg from "@/components/reusables/HeroBlurBg";
import HoverButton from "@/components/ui/HoverButton";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useState } from "react";
const Modal = dynamic(() => import("@/components/reusables/Modal"), { ssr: false });

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const checkItems = [
    "Designed for scalability and high-traffic workloads",
    "Powered by high-speed  cloud infrastructure",
    "Backed by 24/7 local technical support",
  ]

  return (
    <>
      <Suspense fallback={null}>
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </Suspense>

      <div className="relative   overflow-hidden lg:overflow-visible  mb-12 lg:mb-10">
        <HeroBlurBg color="#045DC3" />

        <div className="container grid lg:grid-cols-2 xl:grid-cols-10 gap-10 2xl:gap-10 items-center ">
          <div className="xl:col-span-4 h-fit flex flex-col pt-4 sm:pt-8  ">
            <div className="lg:max-w-xl">
              <HeroBadge icon={
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4.60677 14.1673C3.53247 14.1673 2.6147 13.7954 1.85348 13.0517C1.09226 12.3079 0.71141 11.3989 0.710938 10.3246C0.710938 9.40378 0.988368 8.58329 1.54323 7.86315C2.09809 7.14301 2.82413 6.6826 3.72135 6.4819C4.01649 5.39579 4.60677 4.51628 5.49219 3.84336C6.3776 3.17044 7.38108 2.83398 8.5026 2.83398C9.88385 2.83398 11.0557 3.31518 12.0181 4.27757C12.9805 5.23996 13.4614 6.41154 13.4609 7.79232C14.2755 7.88676 14.9515 8.2381 15.4889 8.84632C16.0263 9.45454 16.2947 10.1657 16.2943 10.9798C16.2943 11.8652 15.9845 12.618 15.3649 13.238C14.7454 13.858 13.9927 14.1678 13.1068 14.1673H4.60677ZM4.60677 12.7507H13.1068C13.6026 12.7507 14.0217 12.5795 14.3641 12.2371C14.7064 11.8947 14.8776 11.4757 14.8776 10.9798C14.8776 10.484 14.7064 10.0649 14.3641 9.72253C14.0217 9.38017 13.6026 9.20898 13.1068 9.20898H12.0443V7.79232C12.0443 6.81246 11.6988 5.9771 11.008 5.28623C10.3171 4.59537 9.48199 4.25018 8.5026 4.25065C7.52322 4.25112 6.68809 4.59655 5.99723 5.28694C5.30637 5.97733 4.96094 6.81246 4.96094 7.79232H4.60677C3.92205 7.79232 3.33767 8.03433 2.85365 8.51836C2.36962 9.00239 2.1276 9.58676 2.1276 10.2715C2.1276 10.9562 2.36962 11.5406 2.85365 12.0246C3.33767 12.5086 3.92205 12.7507 4.60677 12.7507Z" fill="#114490" />
                </svg>
              }>
                Managed Cloud Hosting
              </HeroBadge>
              <h1> <span className="text-[#114490]" > Cloud Hosting </span> in Nepal for Scalable Digital Growth</h1>
              <p className="leading-tight lg:max-w-131.25 sm:leading-relaxed text-sm sm:text-lg pt-2.5 sm:pt-4.5 text-[#393939] text-left">
                Manage your websites and applications with high-performance cloud hosting in Nepal. Enjoy flexible resources, fast infrastructure, and reliable uptime built for modern businesses.
              </p>

              <ul className="list-disc mt-4 mb-2 space-y-1">
                {checkItems.map((item, index) => (
                  <li key={index} className="text-sm flex gap-2 items-center list-none sm:text-base lg:text-lg text-[#393939]">
                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 8.50529L6.00704 11.5L12 5.5" stroke="#045DC3" stroke-width="2.5" stroke-linecap="square" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="py-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                  <div className="space-y-2 w-fit">
                    <div className="relative ">
                      <p
                        className={
                          "text-sm sm:text-base lg:text-lg leading-5 sm:leading-6 tracking-wide  "
                        }
                      >
                        Starting At
                      </p>
                    </div>

                    <div className="relative flex items-baseline gap-1 sm:gap-2">
                      <div className="shine-bg absolute -top-2 sm:-top-3 right-8 sm:right-9 text-white font-bold text-[10px] sm:text-xs px-1.5 sm:px-2.5 py-0.5 sm:py-1.5 rounded-full shadow-md z-[1]">
                        70% OFF
                      </div>
                      <p className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                        Rs 90
                      </p>
                      <div className={"flex items-end "}>
                        <span className="text-sm sm:text-lg">
                          /mo{" "}
                          <span className="text-[10px] sm:text-xs">
                            {" "}
                            (Triennially)
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={
                  "flex flex-row gap-4 text-center  font-semibold text-base mt-3 items-center justify-start"
                }
              >
                <HoverButton
                  href="#plans"
                  aria-label="View available web hosting plans"
                  className="rounded-lg bg-linear-to-br! from-[#1A326D] to-[#045DC3] text-white"
                  variant="default"
                >
                  View Plans
                </HoverButton>
                <HoverButton
                  aria-label="Get a service quotation"
                  variant="outline"
                  className=" bg-[#D4E1FF] rounded-md! text-[#1D1D1D]! border-0! sm:w-auto"
                  onClick={() => setIsModalOpen(true)}
                >
                  Get a Quotation
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 14L12 4M12 14V4H2" stroke="#1E1E1E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </HoverButton>
              </div>

            </div>
          </div>

          <div className="overflow-hidden xl:col-span-6 xl:min-h-130  relative flex justify-center items-center">
            <div className="flex relative justify-center items-center 2xl:items-start  h-fit w-full">


              <Image
                width={1290}
                height={987}
                src="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782461711/Frame-2147233106.png_zm7l0h.webp"
                alt="Illustration of a woman showcasing cloud hosting services"
                className="object-contain h-[85%] xl:h-full xl:object-cover relative z-15"
                priority
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;