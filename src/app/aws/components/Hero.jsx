"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { CheckIcon } from "@/icons/CheckIcon";
import "./Hero.css";
import Image from "next/image";
import { useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("aws");
  return (
    <section className="relative ">

      <div className="absolute left-box -translate-x-[30%]"></div>

      <div className="absolute left-box right-0 translate-x-[30%]"></div>

      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-3">
        <div className=" bg-cover grid lg:grid-cols-2 relative rounded-md">
          <div className="grid w-full px-0 p-6">
            <div className="flex flex-col justify-center">
              <p className={"pb-5 font-medium text-xs leading-4 "}>
                <span className="aws-badge-gradient px-3 py-2 rounded-md text-[14px] font-medium">
                  Managed AWS Services in Nepal
                </span>
              </p>
              <h1
                className={
                  "font-bold sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-xl "}
              >
                Elevate Your Business With Expert{" "}
                <span className="text-[#F18C46]">AWS Solutions</span>
              </h1>

              <p
                className={
                  "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl "
                }
              >
                Tailored AWS solutions for unparalleled performance, security,
                and scalability your roadmap to digital transformation success.
              </p>
              <ul
                className={
                  "flex flex-col  gap-4 text-[16px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl "
                }
              >
                <>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    Effortless Website Operations
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    Blazing Fast Content Delivery
                  </li>
                </>
                <>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    Flexible Storage for Growth
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <CheckIcon />
                    Easy Website Scaling
                  </li>
                </>
              </ul>
              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">

                <Button
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className="bg-[#FA8432] text-white"
                >
                  Check Benefits
                </Button>

                <Button
                  onClick={() => setIsModalOpen(true)}
                  className=""
                  aria-label="Open quotation request modal"
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div className="relative lg:block hidden">
            <div className="flex items-end  relative justify-evenly h-full w-full">
              <div className="absolute bottom-5 bg-white shadow rounded-xl left-1/2 -translate-x-1/2 w-[182px] h-[77px] ">
                <div className="flex p-[14px]">
                  <div className="flex flex-1 flex-col h-full justify-between">
                    <p className="text-[12px]">Visits today</p>
                    <p className="flex gap-2 items-center"><span className="font-bold text-[29px] font-bold text-[#181818]">1,234</span>
                      <span className="flex gap-1 items-center text-[12px]"><svg width="7" height="11" viewBox="0 0 7 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.8254 0.138824C3.64029 -0.0462847 3.34017 -0.0462847 3.15507 0.138824L0.138548 3.15534C-0.0465603 3.34045 -0.0465603 3.64057 0.138548 3.82568C0.323657 4.01079 0.623777 4.01079 0.808885 3.82568L3.49023 1.14433L6.17158 3.82568C6.35669 4.01079 6.65681 4.01079 6.84192 3.82568C7.02703 3.64057 7.02703 3.34045 6.84192 3.15534L3.8254 0.138824ZM3.49023 10.902H3.96423L3.96423 0.473992H3.49023H3.01623L3.01623 10.902H3.49023Z" fill="#0CB600" />
                      </svg>
                        79%
                      </span>
                    </p>
                  </div>
                  <div className="">
                    <svg width="21" height="19" viewBox="0 0 21 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <foreignObject x="-9.53491" y="-12.6561" width="43.2065" height="44.2875">
                        <div
                          xmlns="http://www.w3.org/1999/xhtml"
                          style={{
                            backdropFilter: 'blur(6.34px)',
                            clipPath: 'url(#bgblur_0_6104_65940_clip_path)',
                            height: '100%',
                            width: '100%'
                          }}
                        />
                      </foreignObject>
                      <path data-figma-bg-blur-radius="12.6814" d="M12.0686 7.92684C12.3996 7.92684 12.7275 7.85619 13.0333 7.71892C13.3392 7.58165 13.6171 7.38046 13.8512 7.12682C14.0853 6.87319 14.271 6.57208 14.3977 6.24069C14.5244 5.9093 14.5896 5.55411 14.5896 5.19542C14.5896 4.83673 14.5244 4.48154 14.3977 4.15015C14.271 3.81876 14.0853 3.51765 13.8512 3.26402C13.6171 3.01038 13.3392 2.80919 13.0333 2.67192C12.7275 2.53465 12.3996 2.464 12.0686 2.464C11.3999 2.464 10.7587 2.75178 10.2859 3.26402C9.81315 3.77626 9.54754 4.471 9.54754 5.19542C9.54754 5.91984 9.81315 6.61458 10.2859 7.12682C10.7587 7.63906 11.3999 7.92684 12.0686 7.92684ZM5.58594 16.043V16.5113H18.5512V16.043C18.5512 14.2949 18.5512 13.4209 18.2371 12.7529C17.9609 12.1655 17.5202 11.688 16.9781 11.3887C16.3615 11.0485 15.5548 11.0485 13.9413 11.0485H10.1958C8.58235 11.0485 7.77562 11.0485 7.15905 11.3887C6.61695 11.688 6.17621 12.1655 5.89998 12.7529C5.58594 13.4209 5.58594 14.2949 5.58594 16.043Z" stroke="url(#paint0_linear_6104_65940)" stroke-opacity="0.3" stroke-width="4.87746" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M8.92208 7.90157C9.25315 7.90157 9.58097 7.83092 9.88683 7.69365C10.1927 7.55638 10.4706 7.35519 10.7047 7.10155C10.9388 6.84792 11.1245 6.54681 11.2512 6.21542C11.3779 5.88403 11.4431 5.52885 11.4431 5.17015C11.4431 4.81146 11.3779 4.45627 11.2512 4.12488C11.1245 3.79349 10.9388 3.49238 10.7047 3.23875C10.4706 2.98511 10.1927 2.78392 9.88683 2.64665C9.58097 2.50939 9.25315 2.43874 8.92208 2.43874C8.25346 2.43874 7.61223 2.72651 7.13945 3.23875C6.66667 3.75099 6.40106 4.44573 6.40106 5.17015C6.40106 5.89457 6.66667 6.58931 7.13945 7.10155C7.61223 7.61379 8.25346 7.90157 8.92208 7.90157ZM2.43945 16.0178V16.486H15.4047V16.0178C15.4047 14.2697 15.4047 13.3956 15.0907 12.7276C14.8144 12.1402 14.3737 11.6627 13.8316 11.3634C13.215 11.0232 12.4083 11.0232 10.7948 11.0232H7.04932C5.43587 11.0232 4.62914 11.0232 4.01257 11.3634C3.47047 11.6627 3.02972 12.1402 2.7535 12.7276C2.43945 13.3956 2.43945 14.2697 2.43945 16.0178Z" fill="url(#paint1_linear_6104_65940)" stroke="url(#paint2_linear_6104_65940)" stroke-width="4.87746" stroke-linecap="round" stroke-linejoin="round" />
                      <defs>
                        <clipPath id="bgblur_0_6104_65940_clip_path" transform="translate(9.53491 12.6561)"><path d="M12.0686 7.92684C12.3996 7.92684 12.7275 7.85619 13.0333 7.71892C13.3392 7.58165 13.6171 7.38046 13.8512 7.12682C14.0853 6.87319 14.271 6.57208 14.3977 6.24069C14.5244 5.9093 14.5896 5.55411 14.5896 5.19542C14.5896 4.83673 14.5244 4.48154 14.3977 4.15015C14.271 3.81876 14.0853 3.51765 13.8512 3.26402C13.6171 3.01038 13.3392 2.80919 13.0333 2.67192C12.7275 2.53465 12.3996 2.464 12.0686 2.464C11.3999 2.464 10.7587 2.75178 10.2859 3.26402C9.81315 3.77626 9.54754 4.471 9.54754 5.19542C9.54754 5.91984 9.81315 6.61458 10.2859 7.12682C10.7587 7.63906 11.3999 7.92684 12.0686 7.92684ZM5.58594 16.043V16.5113H18.5512V16.043C18.5512 14.2949 18.5512 13.4209 18.2371 12.7529C17.9609 12.1655 17.5202 11.688 16.9781 11.3887C16.3615 11.0485 15.5548 11.0485 13.9413 11.0485H10.1958C8.58235 11.0485 7.77562 11.0485 7.15905 11.3887C6.61695 11.688 6.17621 12.1655 5.89998 12.7529C5.58594 13.4209 5.58594 14.2949 5.58594 16.043Z" />
                        </clipPath><linearGradient id="paint0_linear_6104_65940" x1="8.53259" y1="3.10252" x2="19.6125" y2="16.9384" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#FFC107" />
                          <stop offset="1" stop-color="#FF9807" />
                        </linearGradient>
                        <linearGradient id="paint1_linear_6104_65940" x1="9.51141" y1="6.05697" x2="11.7596" y2="11.037" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#FFBA07" />
                          <stop offset="1" stop-color="#FFAA07" />
                        </linearGradient>
                        <linearGradient id="paint2_linear_6104_65940" x1="5.3861" y1="3.07725" x2="16.4661" y2="16.9131" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#FFC107" />
                          <stop offset="1" stop-color="#FF9807" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
              <Image
                width={890}
                height={850}
                src="/revamp/aws/aws-hero.webp"
                alt="hero girl"
                className="object-contain"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
