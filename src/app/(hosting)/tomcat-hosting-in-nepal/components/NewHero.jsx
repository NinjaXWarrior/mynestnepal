"use client";
import "@/components/home/Home.css";
import HeroBlurBg from "@/components/reusables/HeroBlurBg";
import HoverButton from "@/components/ui/HoverButton";
import HeroData from "@/data/home.json";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useState } from "react";
const Modal = dynamic(() => import("@/components/reusables/Modal"), { ssr: false });

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const checkItems = [
    "Unlimited Bandwidth",
    "Free SSL Certificate",
    "24/7 Customer Support",
  ]
  return (
    <>
      <Suspense fallback={null}>
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </Suspense>

      <div className="relative   overflow-hidden lg:overflow-visible  mb-12 ">
        <HeroBlurBg color="#F8DC75" leftOpacity={0.45} rightOpacity={0.5} />

        <div className="container relative z-20 grid lg:grid-cols-2 xl:grid-cols-10 gap-10 2xl:gap-10 items-center ">
          <div className="xl:col-span-4 h-fit flex flex-col pt-4 sm:pt-4  ">
            <div className="lg:max-w-xl">
              <span className="bg-[linear-gradient(94deg,#FFF1BF_-17.68%,#FFFBED_23.64%,#FFFBED_50.32%,#FFF1BF_92.15%)]  font-medium px-3 py-1 rounded-md flex w-fit mb-4">
                <Image
                  src="/revamp/tomcat/icon.svg"
                  alt="Tomcat Hosting Icon"
                  width={25}
                  height={25}
                  className="mr-2"
                />
                Managed Tomcat Hosting
              </span>
              <h1> <span className="text-[#D9AC20]"> Tomcat Hosting </span> in Nepal - Grow Your Web Projects</h1>
              <p className="leading-tight lg:max-w-131.25 sm:leading-relaxed text-sm sm:text-lg pt-2.5 sm:pt-4.5 text-[#393939] text-left">
                {HeroData.hero.description}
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
                  Get a Quote
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 14L12 4M12 14V4H2" stroke="#1E1E1E" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </HoverButton>
              </div>

            </div>
          </div>

          <div className=" xl:col-span-6 xl:min-h-120  relative flex justify-center items-center">
            <div className="flex relative justify-center items-center 2xl:items-start  h-fit w-full">
              <div className="absolute top-0 left-10 z-20 px-1 py-1 pr-3 bg-[#F8DC75] text-[#161616] flex gap-2 items-center rounded-full animate-float-diagonal-right">
                <div className="relative flex gap-2 items-center">
                  <svg width="14" className="absolute size-6 -right-12.5 -bottom-7.5" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="#F7F9FF" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="white" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="#266027" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="url(#paint0_linear_59600_16955)" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="url(#paint1_linear_59600_16955)" />
                    <defs>
                      <linearGradient id="paint0_linear_59600_16955" x1="4.71691" y1="3.26543" x2="11.8993" y2="12.6798" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#1A326D" />
                        <stop offset="1" stop-color="#045DC3" />
                      </linearGradient>
                      <linearGradient id="paint1_linear_59600_16955" x1="-14.8516" y1="49.3672" x2="12.1906" y2="-0.895356" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#F8DC75" />
                        <stop offset="0.810713" stop-color="#D2A41F" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="flex relative size-6 overflow-hidden justify-center items-center rounded-full bg-black">
                    <Image
                      src="/revamp/tomcat/basant.png"
                      alt="Samir"
                      fill
                      className="size-10 object-cover h-full w-full scale-110"
                    />

                  </span>
                  <span>Samir</span>
                </div>
              </div>
              <div className="absolute bottom-20 -right-25 z-20 px-1 py-1 pr-3 bg-[#F8DC75] text-[#161616] flex gap-2 items-center rounded-full animate-float-diagonal-reverse">
                <div className="relative flex gap-2 items-center">
                  <svg width="14" className="absolute size-6 -left-12.5 rotate-180 -top-7.5" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="#F7F9FF" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="white" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="#266027" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="url(#paint0_linear_59600_16955)" />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.66662 0.809071C6.77374 -0.116808 8.0356 -0.307119 8.41102 0.546001L12.9981 10.9712C13.3017 11.6611 12.6865 12.4013 11.9527 12.2289L0.706208 9.58775C-0.198881 9.37517 -0.245445 8.10431 0.641544 7.82607L5.48538 6.30642C5.82967 6.1984 6.07817 5.89787 6.11963 5.53939L6.66662 0.809071Z" fill="url(#paint1_linear_59600_16955)" />
                    <defs>
                      <linearGradient id="paint0_linear_59600_16955" x1="4.71691" y1="3.26543" x2="11.8993" y2="12.6798" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#1A326D" />
                        <stop offset="1" stop-color="#045DC3" />
                      </linearGradient>
                      <linearGradient id="paint1_linear_59600_16955" x1="-14.8516" y1="49.3672" x2="12.1906" y2="-0.895356" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#F8DC75" />
                        <stop offset="0.810713" stop-color="#D2A41F" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="flex relative size-6 overflow-hidden justify-center items-center rounded-full bg-black">
                    <Image
                      src="/revamp/tomcat/raj.png"
                      alt="Samir"
                      fill
                      className="size-10 object-cover h-full w-full scale-110"
                    />

                  </span>
                  <span>Raj</span>
                </div>
              </div>
              <Image
                width={1290}
                height={987}
                src="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782461712/Frame-2147233136.png_kuxuxj.webp"
                alt="Illustration of a woman showcasing web hosting services"
                className="object-contain h-[85%] xl:h-full xl:object-cover relative drop-shadow-2xl"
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