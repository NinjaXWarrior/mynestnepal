"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useState } from "react";
import CountUp from "react-countup";
import Button from "../reusables/Button";
const Modal = dynamic(() => import("@/components/reusables/Modal"), { ssr: false});

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("web-hosting");

  return (
    <>
      <Suspense fallback={null}>
        <Modal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </Suspense>
      <div className="bg-white 2xl:py-3  mb-12 lg:mb-0">
        <div className="container grid lg:grid-cols-10 2xl:gap-10 xl:max-h-[550px] min-[1900px]:h-[560px]!">
          <div className="lg:col-span-5 h-fit flex flex-col pt-8  ">
            <div>
              <span className="bg-[#4385F3]/20   font-medium px-3 py-1 rounded-full flex w-fit mb-4">Web Hosting</span>
              <h1
                className={
                  "font-bold text-[36px]   sm:text-3xl md:text-4xl lg:text-[40px] 2xl:text-[48px] leading-tight sm:leading-[44px] md:leading-[120%]  "
                }
              >
                Fast, Secure & Powerful <br className="hidden lg:block"/>Web Hosting in Nepal
              </h1>
              <p className="leading-tight lg:max-w-[550px] sm:leading-relaxed text-sm sm:text-lg pt-[10px] sm:pt-[18px] text-[#393939] text-left">
                Fast, secure, and reliable web hosting in Nepal starting at just
                Rs. 1800/year (annually). Get unlimited bandwidth, unlimited nvme-SSD
                storage, free SSL, and 24/7 support. Join 12,000+ happy
                customers today.
              </p>
              <div className="py-5 2xl:my-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                  <div className="flex items-center gap-4 sm:gap-4">
                    <div className="relative flex flex-col items-center justify-center">
                      <p
                        className={
                          "text-sm sm:text-base lg:text-lg leading-5 sm:leading-6 tracking-wide  "
                        }
                      >
                        Starting At
                      </p>
                    </div>

                    <div className="relative flex items-baseline gap-1 sm:gap-2">
                      <div
                        className="shine-bg absolute -top-2 sm:-top-3 right-8 sm:right-9 text-white font-bold text-[10px] sm:text-xs px-1.5 sm:px-2.5 py-0.5 sm:py-1.5 rounded-full shadow-md z-[1]"
                      >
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
                            (tri-annually)
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={
                  "flex flex-row text-center gap-4 sm:gap-6 font-semibold text-base mt-3 items-center justify-start"
                }
              >
                <Button
                  href="#plans"
                  aria-label="View available web hosting plans"
                  className="bg-[#2267ee] text-white"
                  variant="default"
                >
                  Check Plans
                </Button>
                <Button
                  aria-label="Get a service quotation"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => setIsModalOpen(true)}
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5   lg:ps-5 overflow-hidden   relative">
            <div className="absolute hidden lg:flex top-34 left-1 xl:top-28 xl:left-10 2xl:top-16 2xl:left-7">
              <div className="flex gap-4">
                <div className="text-center pl-6 space-y-1 2xl:space-y-2">
                  <div className="flex items-baseline">
                    <span className="text-2xl lg:text-2xl 2xl:text-[42px] font-bold w-[2ch] text-right">
                      <CountUp
                        start={0}
                        end={15}
                        duration={1}
                        preserveValue
                        easingFn={(t, b, c, d) => {
                          return (c * t) / d + b;
                        }}
                      />
                    </span>

                    <span className="text-2xl lg:text-2xl 2xl:text-[42px] font-bold">
                      k+
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm 2xl:text-base leading-tight text-[#2A2A2A] font-medium">
                    <p>Clients</p>
                    <p>Served</p>
                  </span>
                </div>
                <div className="text-center pr-6 space-y-1 2xl:space-y-2">
                  <div className="flex items-baseline">
                      <span className="text-2xl lg:text-2xl 2xl:text-[42px] font-bold w-[2ch] text-right">
                      <CountUp
                        start={0}
                        end={10}
                        duration={1}
                        preserveValue
                        easingFn={(t, b, c, d) => {
                          return (c * t) / d + b;
                        }}
                      />
                    </span>

                    <span className="text-2xl lg:text-2xl 2xl:text-[42px] font-bold">
                      k+
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm 2xl:text-base leading-tight text-[#2A2A2A] font-medium">
                    <p>Websites</p>
                    <p>Hosted</p>
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:flex hidden  justify-center  h-full lg:h-[650px] min-[1900px]:h-[650px]! w-full">
              <Image
                width={1290}
                height={987}
                src="/revamp/home/hero.webp"
                alt="Illustration of a woman showcasing web hosting services"
                className="object-contain h-[85%] "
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
