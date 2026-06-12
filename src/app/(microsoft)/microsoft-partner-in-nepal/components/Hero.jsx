"use client";
import Modal from "@/components/reusables/Modal";
import HoverButton from "@/components/ui/HoverButton";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CountUp from "react-countup";

// Clean up: Inline paths directly into the data array
const MICROSOFT_PRODUCTS = [
  {
    name: "Copilot",
    icon: "/revamp/microsoft/badge1.png",
    link: "/microsoft-copilot-in-nepal/",
  },
  {
    name: "Defender",
    icon: "/revamp/microsoft/badge2.png",
    link: "/microsoft-defender-in-nepal/",
  },
  {
    name: "Office365",
    icon: "/revamp/microsoft/badge3.png",
    link: "/microsoft-office-365/",
  },
  {
    name: "PowerBi",
    icon: "/revamp/microsoft/badge4.png",
    link: "/microsoft-power-bi-in-nepal/",
  },
  {
    name: "LTSC",
    icon: "/revamp/microsoft/badge5.png",
    link: "/microsoft-office-ltsc/",
  },
];

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("microsoft");

  return (
    <div className="relative">
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="container pt-6">
        <div className="grid grid-cols-1 2xl:grid-cols-10 gap-4">
          <div className="flex flex-col sm:h-[600px] justify-between sm:justify-evenly 2xl:col-span-4">
            <div>
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(0deg, rgba(255,255,255,0.48), rgba(255,255,255,0.48)), linear-gradient(90deg, rgba(33,123,254,0.304) -142.06%, rgba(7,142,251,0.304) -12.46%, rgba(172,135,235,0.304) 101%, rgba(238,77,93,0.304) 306.6%)",
                }}
                className="px-4 py-1 rounded-2xl mb-2 inline-block"
              >
                Partners
              </span>
              <h1 className="font-[800] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] sm:leading-[44px] md:leading-[50px] lg:leading-[130%] max-w-xl text-[#0B0D0F]">
                Microsoft Partner in Nepal – Empowering Nepali Businesses
              </h1>
              <p className="text-[#404040] leading-6 sm:leading-7 text-sm sm:text-base py-[10px] sm:py-[18px] lg:max-w-lg">
                Nest Nepal is a certified Microsoft Partner based in Kathmandu,
                Nepal. We simplify the entire licensing and onboarding process
                so you can focus on growth along with genuine Microsoft
                products.
              </p>

              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                <a
                  href="#services"
                  className="w-full sm:w-auto"
                  rel="noopener noreferrer"
                >
                  <HoverButton
                    className="bg-[#0067B8] text-white"
                    aria-label="Check our available plans"
                  >
                    View all our products
                  </HoverButton>
                </a>
                <HoverButton
                  className="border-[#0067B8] border text-[#0067B8]"
                  aria-label="Get a quotation"
                  onClick={() => setIsModalOpen(true)}
                  variant="outline"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>Get a quotation</span>
                    <MoveUpRight className="w-4 h-4" />
                  </span>
                </HoverButton>
              </div>
            </div>

            {/* Bottom Products Row */}
            <div className="pt-6 space-y-3 w-full">
              <p className="uppercase font-bold tracking-wider text-gray-700 text-sm">
                All of our Google Products
              </p>

              {/* THE FIX: Using Tailwind's negative tracking stack */}
              <div className="flex items-center -space-x-5">
                {MICROSOFT_PRODUCTS.map((product, idx) => (
                  <Link
                    href={product.link}
                    key={idx}
                    className="relative hover:z-10 transition"
                  >
                    <div className="size-14 md:size-16 overflow-hidden rounded-full bg-white flex items-center justify-center hover:scale-110 transition shadow-md border-2 border-white">
                      <Image
                        src={product.icon}
                        alt={product.name}
                        width={61}
                        height={61}
                        className="object-contain"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column Layout */}
          <div className="hidden 2xl:grid 2xl:grid-cols-12 2xl:col-span-6">
            <div className="col-span-9 hidden 2xl:flex">
              <div className="absolute bottom-0 left-[42%]">
                <Image
                  src={"/images/optimized/microsoft-partner/hero.png"}
                  alt="Hero Image"
                  width={700}
                  height={600}
                />
              </div>
            </div>
            <div className="2xl:col-span-3 hidden 2xl:flex flex-col justify-start items-end w-full">
              <div>
                <Image
                  src={"/images/optimized/microsoft-partner/logo.png"}
                  alt="Logo"
                  width={64}
                  height={64}
                />
                <p className="text-[#0067B8] font-bold leading-6 sm:leading-7 lg:leading-[50%] text-sm sm:text-base lg:text-2xl pt-[10px] sm:pt-[18px] lg:max-w-xl">
                  TRUSTED BY
                </p>
                <div className="flex flex-col pt-8 rounded-lg">
                  <div>
                    <p className="text-2xl md:text-4xl lg:text-[40px] font-extrabold text-[#0067B8]">
                      {/* 15k+ Count Up */}
                      <CountUp
                        end={15}
                        duration={3}
                        enableScrollSpy={true}
                        scrollSpyOnce={true}
                      />
                      k+
                    </p>
                    <span className="text-xs md:text-sm lg:text-base text-[#0067B8]">
                      Customers Satisfied
                    </span>
                  </div>

                  <div className="pt-3">
                    <p className="text-2xl md:text-4xl lg:text-[40px] font-extrabold text-[#0067B8]">
                      {/* 10k+ Count Up */}
                      <CountUp
                        end={10}
                        duration={3}
                        enableScrollSpy={true}
                        scrollSpyOnce={true}
                      />
                      k+
                    </p>
                    <span className="text-xs md:text-sm lg:text-base text-[#0067B8]">
                      Websites Hosted
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
