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
    "Advanced DDoS Attack Protection",
    "High-Speed NVMe SSD Storage",
    "99.9% Reliable Uptime Guarantee ",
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
        <HeroBlurBg color="#3858E9" />
        <div className="container grid lg:grid-cols-2 xl:grid-cols-10 gap-10 2xl:gap-10 items-center ">
          <div className="xl:col-span-4 h-fit flex flex-col pt-4 sm:pt-8  ">
            <div className="lg:max-w-xl">
              <HeroBadge icon={
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.25 7.5V14.25C2.25 14.6478 2.40804 15.0294 2.68934 15.3107C2.97064 15.592 3.35218 15.75 3.75 15.75H14.25C14.6478 15.75 15.0294 15.592 15.3107 15.3107C15.592 15.0294 15.75 14.6478 15.75 14.25V7.5" stroke="#0951AC" strokeWidth="1.5" />
                  <path d="M11.125 15.75V11.25C11.125 10.8522 10.967 10.4706 10.6857 10.1893C10.4044 9.90804 10.0228 9.75 9.625 9.75H8.125C7.72718 9.75 7.34564 9.90804 7.06434 10.1893C6.78303 10.4706 6.625 10.8522 6.625 11.25V15.75" stroke="#0951AC" strokeWidth="1.5" strokeMiterlimit="16" />
                  <path d="M16.3635 7.023L15.093 2.57625C15.0661 2.48224 15.0093 2.39954 14.9312 2.34067C14.8532 2.28181 14.758 2.24998 14.6603 2.25H11.625L11.9813 6.528C11.9868 6.59676 12.0085 6.66322 12.0448 6.7219C12.081 6.78058 12.1307 6.8298 12.1898 6.8655C12.4823 7.04025 13.0538 7.36275 13.5 7.5C14.262 7.73475 15.375 7.65 16.0095 7.572C16.0712 7.56403 16.1304 7.54269 16.183 7.50947C16.2356 7.47626 16.2803 7.43197 16.314 7.3797C16.3477 7.32742 16.3696 7.26843 16.3781 7.20682C16.3867 7.14521 16.3817 7.08248 16.3635 7.023Z" stroke="#0951AC" strokeWidth="1.5" />
                  <path d="M10.5027 7.5C10.9287 7.36875 11.4687 7.0695 11.7702 6.891C11.8404 6.84903 11.8973 6.78815 11.9344 6.71532C11.9716 6.6425 11.9874 6.56068 11.9802 6.47925L11.6277 2.25H6.3777L6.0252 6.47925C6.01783 6.5608 6.03363 6.64278 6.07078 6.71575C6.10793 6.78872 6.16492 6.84973 6.2352 6.89175C6.5367 7.0695 7.0767 7.36875 7.5027 7.5C8.62245 7.845 9.38295 7.845 10.5027 7.5Z" stroke="#0951AC" strokeWidth="1.5" />
                  <path d="M2.90594 2.57625L1.63544 7.02375C1.61751 7.08314 1.61271 7.14571 1.62139 7.20714C1.63007 7.26856 1.65201 7.32736 1.68569 7.37945C1.71937 7.43155 1.76399 7.47568 1.81644 7.5088C1.86889 7.54193 1.92793 7.56323 1.98944 7.57125C2.62319 7.65 3.73694 7.734 4.49894 7.5C4.94519 7.36275 5.51744 7.04025 5.80919 6.86625C5.86831 6.83048 5.91806 6.78114 5.95432 6.72232C5.99058 6.6635 6.0123 6.59689 6.01769 6.528L6.37394 2.25H3.33869C3.24091 2.24998 3.14578 2.28181 3.06769 2.34067C2.98961 2.39954 2.93283 2.48224 2.90594 2.57625Z" stroke="#0951AC" strokeWidth="1.5" />
                </svg>
              }>
                Managed Cloud Hosting
              </HeroBadge>
              <h1>Power Your Online Store with <span className="text-[#0951AC]"> eCommerce Hosting</span>  in Nepal </h1>
              <p className="leading-tight lg:max-w-131.25 sm:leading-relaxed text-sm sm:text-lg pt-2.5 sm:pt-4.5 text-[#393939] text-left">
                Grow your online shop easily with powerful hosting tools built specifically for online businesses in Nepal, backed by 24/7 local support from Nest Nepal.</p>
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
                  Get a Quote
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 14L12 4M12 14V4H2" stroke="#1E1E1E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </HoverButton>
              </div>

            </div>
          </div>

          <div className=" xl:col-span-6 xl:min-h-130  relative flex justify-center items-center">
            <div className="flex relative justify-center items-center 2xl:items-start  h-fit w-full">


              <Image
                width={1290}
                height={987}
                src="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782461711/Frame-2147233105.png_hfunch.webp"
                alt="Illustration of a woman showcasing web hosting services"
                className="object-contain h-[85%] xl:h-full xl:object-cover relative z-15 drop-shadow-2xl"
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