"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
// import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { useState } from "react";
import Button from "../reusables/Button";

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
        <div className="hidden xl:block absolute bottom-[170px] invert">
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
                  "mb-5 font-[600] leading-4 text-xs text-[#2267ee] " +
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
              {/* <ul
                className={
                  "text-black leading-6 sm:leading-7 text-sm sm:text-base py-2 lg:max-w-xl space-y-2 " +
                  dmsansfont
                }
              >
                <li className="flex items-center gap-2">
                  <span className="">
                    <Check size={16} />
                  </span>
                  <div>
                    <span className="block sm:hidden">
                      All-in-One Web Services
                    </span>
                    <span className="hidden sm:inline">
                      Reliable web hosting in Nepal to launch your business digitally.
                    </span>
                  </div>
                </li>
                <li className="flex items-center gap-2">
                  <span className="">
                    <Check size={16} />
                  </span>
                  <div>
                    <span className="block sm:hidden ">
                      Built to Help You Grow
                    </span>
                    <span className="hidden sm:inline">
                      Scalable cloud solutions built to grow with your business
                      demands.
                    </span>
                  </div>
                </li>
                <li className="flex items-center gap-2">
                  <span className="">
                    <Check size={16} />
                  </span>
                  <div>
                    <span className="block sm:hidden ">Made for Nepal</span>
                    <span className="hidden sm:inline">
                      Secure and reliable hosting services trusted by businesses
                      across Nepal.
                    </span>
                  </div>
                </li>
              </ul> */}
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
                          "absolute -top-2 sm:-top-3 right-8 sm:right-11 text-white bg-[#2267ee] font-[700] text-[10px] sm:text-xs px-1.5 sm:px-2.5 py-0.5 sm:py-1.5 rounded-full animate-pulse shadow-lg z-[1] " +
                          montserratfont
                        }
                      >
                        80% OFF
                      </div>
                      <p className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                        Rs 350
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
                {/* <Link
                  href="#plans"
                  title="See available plans"
                  aria-label="Check available service plans"
                  className="px-6 py-3 font-[600] text-[14.5px] bg-[#2267ee] text-white rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out"
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  aria-label="Check available service plans"
                  className="bg-[#2267ee] text-white"
                  variant="default"
                >
                  Check Plans
                </Button>
                {/* <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Get a service quotation"
                  className=" flex items-center gap-4 px-6 py-3 font-[500] text-[14.5px] justify-center rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out border"
                >
                  Get a quotation
                  <span aria-hidden="true">
                    <MoveUpRight size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Get a service quotation"
                  variant="outline"
                  className=""
                >
                  Get a quotation
                </Button>
              </div>
              {/* <div className="flex mt-6 sm:mt-12 md:mt-16 lg:mt-20  gap-6 ">
                <div className="flex flex-col gap-2">
                  <Image
                    width={180}
                    height={75}
                    src="/images/optimized/home/newtrustpilot.png"
                    alt="trustpilot"
                  />
                  <p className={"text-white font-[400] " + poppinsfont}>
                    TrustScore <span className="font-[700]">4.9 10,461</span>{" "}
                    reviews
                  </p>
                </div>
                <div className="flex items-center">
                  <div class="h-16 w-[2px] bg-white"></div>
                </div>
                <div className="text-white flex flex-col gap-4 justify-end ">
                  <div
                    className={"text-center flex flex-col gap-2 " + poppinsfont}
                  >
                    {" "}
                    <p className="font-[600] text-xl lg:text-2xl">15,000+</p>
                    <p className="font-[500] text-base">Happy Customers</p>
                  </div>
                </div>
              </div> */}
              <div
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
                src="/images/optimized/dashain/hero.png"
                alt="hero girl"
                className="object-cover"
                priority
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewHero;
