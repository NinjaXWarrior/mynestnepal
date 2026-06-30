"use client";
import "@/components/home/Home.css";
import HeroBadge from "@/components/reusables/HeroBadge";
import HeroBlurBg from "@/components/reusables/HeroBlurBg";
import HoverButton from "@/components/ui/HoverButton";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useState } from "react";
const Modal = dynamic(() => import("@/components/reusables/Modal"), {
  ssr: false,
});

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("web-hosting");

  const HeroData = {
    hero: {
      title: "Expand Global Reach with International VPS Hostingl",
      description:
        "Launch fully isolated virtual private servers placed across strategic global data centers, designed for peak international speeds and root control.",
    },
  };

  const checkItems = [
    "Strategic Global Data Center Locations",
    "Full Root SSH Access & Network Control",
    "High-Speed NVMe SSD Cloud Storage",
  ];

  return (
    <>
      <Suspense fallback={null}>
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </Suspense>

      <div className="relative overflow-hidden mb-10">
        <HeroBlurBg color="#045DC3" />
        <div className="container grid lg:grid-cols-2 xl:grid-cols-10 gap-10 2xl:gap-10 items-center ">
          <div className="xl:col-span-4 h-fit flex flex-col pt-4 sm:pt-8  ">
            <div className="lg:max-w-xl">
              <HeroBadge>
                <div className="flex">
                  <Image
                    src="/revamp/vps/Ellipse 46962.svg"
                    height={20}
                    width={16}
                    alt="Nepal VPS Hosting"
                  />
                  <Image
                    src="/revamp/vps/flag-round-250 2.svg"
                    className="-ml-2"
                    height={20}
                    width={16}
                    alt="Nepal VPS Hosting"
                  />
                  <Image
                    src="/revamp/vps/istockphoto-530750206-612x612_3_vg1jiq.svg"
                    className="-ml-2"
                    height={20}
                    width={16}
                    alt="Nepal VPS Hosting"
                  />
                </div>
                International VPS Hosting{" "}
              </HeroBadge>
              <h1>{HeroData.hero.title}</h1>
              <p className="leading-tight lg:max-w-131.25 sm:leading-relaxed text-sm sm:text-lg pt-2.5 sm:pt-4.5 text-[#393939] text-left">
                {HeroData.hero.description}
              </p>

              <ul className="list-disc mt-4 mb-2 space-y-1">
                {checkItems.map((item, index) => (
                  <li
                    key={index}
                    className="text-sm flex gap-2 items-center list-none sm:text-base lg:text-lg text-[#393939]"
                  >
                    <svg
                      width="16"
                      height="17"
                      viewBox="0 0 16 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 8.50529L6.00704 11.5L12 5.5"
                        stroke="#045DC3"
                        stroke-width="2.5"
                        stroke-linecap="square"
                      />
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
                        Starting At:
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
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 14L12 4M12 14V4H2"
                      stroke="#1E1E1E"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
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
                src="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782644491/Frame_2147233134_endkup.webp"
                alt="Illustration of a woman showcasing cloud hosting services"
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
