"use client";
import Modal from "@/components/reusables/Modal";
import HoverButton from "@/components/ui/HoverButton";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CountUp from "react-countup";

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

      {/* Added responsive vertical padding across breakpoints */}
      <div className="container pt-6  2xl:pb-0">
        <div className="grid grid-cols-1 2xl:grid-cols-10 gap-8 2xl:gap-4">
          {/* LEFT COLUMN REFACTOR:
            Removed fixed sm:h-[600px]. Added fluid space-y classes for uniform text & button breathing room.
            Re-enabled the full height calculation only on 2xl desktops to preserve original layout requirements.
          */}
          <div className="flex flex-col space-y-6 md:space-y-8 2xl:space-y-0 2xl:h-[600px] 2xl:justify-between 2xl:col-span-4">
            <div className="space-y-3 md:space-y-4">
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(0deg, rgba(255,255,255,0.48), rgba(255,255,255,0.48)), linear-gradient(90deg, rgba(33,123,254,0.304) -142.06%, rgba(7,142,251,0.304) -12.46%, rgba(172,135,235,0.304) 101%, rgba(238,77,93,0.304) 306.6%)",
                }}
                className="px-4 py-1 rounded-2xl inline-block text-xs md:text-sm font-medium tracking-wide"
              >
                Partners
              </span>

              <h1 className="font-[800] text-2xl sm:text-3xl md:text-4xl lg:text-[50px] leading-[1.2] sm:leading-[44px] md:leading-[50px] lg:leading-[130%] max-w-xl text-[#0B0D0F]">
                Microsoft Partner in Nepal – Empowering Nepali Businesses
              </h1>

              <p className="text-[#404040] leading-relaxed text-sm sm:text-base pt-1 pb-3 max-w-xl lg:max-w-lg">
                Nest Nepal is a certified Microsoft Partner based in Kathmandu,
                Nepal. We simplify the entire licensing and onboarding process
                so you can focus on growth along with genuine Microsoft
                products.
              </p>

              {/* Action Buttons Row: Stacks on mobile, scales cleanly to row structure from 'sm' upwards */}
              <div className="flex flex-row items-center gap-4 pt-2 w-full">
                <a
                  href="#services"
                  className="flex-1 sm:flex-initial"
                  rel="noopener noreferrer"
                >
                  <HoverButton className="bg-[#0067B8] hover:bg-[#0067B8]/90 text-white font-semibold rounded-lg transition text-center text-sm px-4 py-2.5 w-full whitespace-nowrap">
                    View all our products
                  </HoverButton>
                </a>

                <HoverButton
                  variant="outline"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Get a quotation"
                  className="flex-1 sm:flex-initial text-[#0067B8] font-semibold rounded-lg border border-[#0067B8] transition text-sm flex items-center justify-center gap-2 px-4 py-2.5 whitespace-nowrap"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>Get a quotation</span>
                    <MoveUpRight className="w-4 h-4" />
                  </span>
                </HoverButton>
              </div>
            </div>

            {/* Bottom Products Row: Padding top scales responsively up to desktop */}
            <div className="pt-4 md:pt-6 space-y-3 w-full">
              <p className="uppercase font-bold tracking-wider text-gray-700 text-xs md:text-sm">
                All of our Microsoft Products
              </p>

              <div className="flex items-center -space-x-4 sm:-space-x-5 isolation">
                {MICROSOFT_PRODUCTS.map((product, idx) => (
                  <Link
                    href={product.link}
                    key={idx}
                    className="relative hover:z-10 transition-all duration-200"
                  >
                    <div className="size-12 sm:size-14 md:size-16 overflow-hidden rounded-full bg-white flex items-center justify-center hover:scale-110 transition shadow-md border-2 border-white">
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

          {/* Right Column Layout Wrapper */}
          <div className="2xl:col-span-6 w-full">
            {/* MOBILE & TABLET VIEW: Displays only the mobile mockup illustration */}
            <div className="block lg:hidden relative w-full max-w-[500px] aspect-[3/2] mx-auto mt-4 sm:mt-0">
              <Image
                src="/revamp/microsoft/mshero1.png"
                alt="Microsoft Partner Mobile Dashboard Mockup"
                fill
                priority
                className="object-contain object-bottom mix-blend-multiply"
              />
            </div>

            {/* DESKTOP VIEW: Retains your original code syntax, components, and absolute alignments */}
            <div className="hidden lg:grid 2xl:grid-cols-12 w-full h-full">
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
    </div>
  );
}

export default Hero;
