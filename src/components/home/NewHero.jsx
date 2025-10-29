"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
// import Image from "../CloudflareImage";
import { Suspense, useState } from "react";
import Button from "../reusables/Button";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";

const Modal = dynamic(() => import("@/components/reusables/Modal"), {
  ssr: false,
});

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
      <div className="bg-white py-3 relative">
        <div className="hidden xl:block absolute bottom-[150px] invert">
          <Image
            width={88}
            height={35}
            src="/images/optimized/home/arrow.png"
            alt="arrow"
          />
        </div>
        <div className="container grid xl:grid-cols-10">
          <div className="xl:col-span-4 flex flex-col justify-center">
            <div>
              <p
                className={
                  "mb-5 font-[600] leading-4 text-xs text-[#1E56D9] " +
                  poppinsfont
                }
              >
                <span className="bg-[#E5EEFF] px-3 py-2 leading-4 rounded-md">
                  Web Hosting
                </span>
              </p>
              <h1
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] sm:leading-[44px] md:leading-[120%] lg:max-w-[600px] " +
                  montserratfont
                }
              >
                Faster, Secure & Powerful Web Hosting Services
              </h1>

              <p
                className={
                  "leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] text-[#393939] max-w-lg " +
                  dmsansfont
                }
              >
                Experience lightning-fast page load times, rock-solid security,
                and round-the-clock friendly support. Join 10,000+ satisfied
                customers with Best Web Hosting in Nepal, Nest Nepal.
              </p>
              <div className="py-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                  <div className="flex items-start sm:items-center gap-4 sm:gap-4">
                    <div className="relative flex flex-col items-start sm:items-center justify-center">
                      <p
                        className={
                          "text-sm sm:text-base lg:text-lg leading-5 sm:leading-6 tracking-wide font-[500] " +
                          dmsansfont
                        }
                      >
                        Starting At
                      </p>
                      <p
                        className={
                          "text-xs sm:text-sm line-through leading-5 sm:leading-6 tracking-wide font-[500] " +
                          dmsansfont
                        }
                      >
                        Rs. 250/mo
                      </p>
                    </div>

                    <div className="relative flex items-baseline gap-1 sm:gap-2">
                      <div
                        className={
                          "absolute -top-2 sm:-top-3 right-8 sm:right-11 text-white bg-[#1E56D9] font-[700] text-[10px] sm:text-xs px-1.5 sm:px-2.5 py-0.5 sm:py-1.5 rounded-full motion-safe:animate-pulse shadow-lg z-[1] " +
                          montserratfont
                        }
                      >
                        70% OFF
                      </div>
                      <p className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                        Rs 150
                      </p>
                      <div className={"flex items-end " + dmsansfont}>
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
                  "flex flex-col sm:flex-row text-center gap-3 sm:gap-6 font-[600] text-base mt-3 " +
                  dmsansfont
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
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Get a service quotation"
                  variant="outline"
                  className=""
                >
                  Get a quotation
                </Button>
              </div>
              <div
                role="group"
                aria-label="Company statistics"
                className={
                  "flex items-center mt-6 md:mt-12 divide-x-2 divide-black pt-4 md:pt-8 rounded-md" +
                  dmsansfont
                }
              >
                <div className={"text-center pe-6 " + dmsansfont}>
                  <p className="text-2xl md:text-4xl font-bold">15k+</p>
                  <span className="text-xs md:text-sm">Clients Served</span>
                </div>
                <div className={"text-center px-6 " + dmsansfont}>
                  <p className="text-2xl md:text-4xl font-bold">10k+</p>
                  <span className="text-xs md:text-sm">Websites Hosted</span>
                </div>
                <div className={"text-center ps-6 " + dmsansfont}>
                  <p className="text-2xl md:text-4xl font-bold">24/7</p>
                  <span className="text-xs md:text-sm">Expert Support</span>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-6">
            <div className="xl:flex hidden items-center h-full w-full">
              <Image
                width={900}
                height={900}
                src="/images/optimized/home/newwhero.png"
                alt="Illustration of a woman showcasing web hosting services"
                className="object-cover"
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
