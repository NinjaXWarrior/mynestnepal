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
    "Automatic Updates and Security",
    "99.9% Reliable Uptime Guarantee",
    "Daily Backups & Free SSL Certificates",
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
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#clip0_59994_22362)">
                    <path d="M1.20312 8.50078C1.20312 11.387 2.88051 13.8813 5.31285 15.0633L1.83445 5.5332C1.42985 6.44007 1.20312 7.44364 1.20312 8.50078Z" fill="#3858E9" />
                    <path d="M13.4216 8.13258C13.4216 7.23141 13.0979 6.60731 12.8202 6.12155C12.4506 5.5209 12.1041 5.01225 12.1041 4.4116C12.1041 3.7413 12.6125 3.11734 13.3286 3.11734C13.3609 3.11734 13.3916 3.12137 13.4231 3.12317C12.1257 1.93464 10.3973 1.20898 8.49889 1.20898C5.95139 1.20898 3.71011 2.516 2.40625 4.49568C2.57733 4.50082 2.73856 4.50442 2.87551 4.50442C3.63824 4.50442 4.81889 4.41188 4.81889 4.41188C5.21197 4.38871 5.25832 4.96604 4.86564 5.01252C4.86564 5.01252 4.47062 5.059 4.03105 5.08204L6.6865 12.9803L8.28229 8.19447L7.14619 5.08176C6.75352 5.05873 6.38152 5.01225 6.38152 5.01225C5.98857 4.98921 6.03464 4.38843 6.42759 4.4116C6.42759 4.4116 7.63182 4.50415 8.34834 4.50415C9.11093 4.50415 10.2917 4.4116 10.2917 4.4116C10.6851 4.38843 10.7313 4.96576 10.3385 5.01225C10.3385 5.01225 9.94261 5.05873 9.50388 5.08176L12.1391 12.9203L12.8664 10.4898C13.1817 9.48123 13.4216 8.75682 13.4216 8.13258Z" fill="#3858E9" />
                    <path d="M8.62535 9.13672L6.4375 15.4941C7.09075 15.6861 7.7816 15.7911 8.49743 15.7911C9.34659 15.7911 10.1609 15.6443 10.9189 15.3778C10.8994 15.3466 10.8816 15.3134 10.867 15.2774L8.62535 9.13672Z" fill="#3858E9" />
                    <path d="M14.8968 5.00195C14.9282 5.23422 14.9459 5.48355 14.9459 5.75176C14.9459 6.49171 14.8077 7.32351 14.3915 8.36357L12.1641 14.8034C14.3319 13.5392 15.7901 11.1906 15.7901 8.50052C15.7902 7.23277 15.4664 6.04063 14.8968 5.00195Z" fill="#3858E9" />
                    <path d="M8.50028 0C3.81334 0 0 3.81297 0 8.49979C0 13.1872 3.81334 17 8.50028 17C13.1871 17 17.001 13.1872 17.001 8.49979C17.0008 3.81297 13.1871 0 8.50028 0ZM8.50028 16.6104C4.02827 16.6104 0.389757 12.972 0.389757 8.49979C0.389757 4.0279 4.02813 0.389747 8.50028 0.389747C12.9721 0.389747 16.6104 4.0279 16.6104 8.49979C16.6104 12.972 12.9721 16.6104 8.50028 16.6104Z" fill="#3858E9" />
                  </g>
                  <defs>
                    <clipPath id="clip0_59994_22362">
                      <rect width="17" height="17" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              }>
                Managed Wordpress Hosting
              </HeroBadge>
              <h1>WordPress Hosting in Nepal - Optimized for Performance</h1>
              <p className="leading-tight lg:max-w-131.25 sm:leading-relaxed text-sm sm:text-lg pt-2.5 sm:pt-4.5 text-[#393939] text-left">
                Grow your online presence with WordPress hosting in Nepal, featuring high-speed NVMe SSD performance, automatic updates, and 24/7 local support.
              </p>
              <ul className="list-disc mt-4 mb-2 space-y-1">
                {checkItems.map((item, index) => (
                  <li key={index} className="text-sm flex gap-2 items-center list-none sm:text-base lg:text-lg text-[#393939]">
                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 8.50529L6.00704 11.5L12 5.5" stroke="#3858E9" stroke-width="2.5" stroke-linecap="square" />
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
                  className="rounded-lg bg-linear-to-br! from-[#1A326D] to-[#3858E9] text-white"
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
                width={900}
                height={800}
                src="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782642003/Group_1171275367_diawcf.webp"
                alt="Illustration of a woman showcasing web hosting services"
                className=" relative z-15 drop-shadow-2xl object-contain"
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