"use client";
import Modal from "@/components/reusables/Modal";
import HoverButton from "@/components/ui/HoverButton";
import { ImageData } from "@/images/cloudinary";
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
  {
    name: "Azure",
    icon: "/revamp/microsoft/badge6.png",
    link: "/microsfot-azure/",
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

      <div className="container pt-6 2xl:pb-0">
        <div className="grid grid-cols-1 2xl:grid-cols-10 relative gap-8 2xl:gap-4">
          
          <div className="flex flex-col space-y-6 md:space-y-8 2xl:space-y-6 lg:min-h-150 2xl:col-span-4">
            <div className="space-y-3 md:space-y-4">
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(0deg, rgba(255,255,255,0.48), rgba(255,255,255,0.48)), linear-gradient(90deg, rgba(33,123,254,0.304) -142.06%, rgba(7,142,251,0.304) -12.46%, rgba(172,135,235,0.304) 101%, rgba(238,77,93,0.304) 306.6%)",
                }}
                className="px-4 py-1 rounded-2xl inline-block text-xs md:text-sm font-medium tracking-wide"
              >
                Microsoft Partner
              </span>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px]! leading-[1.2] sm:leading-[44px] md:leading-[50px] lg:leading-[130%] max-w-xl text-[#0B0D0F]">
                Trusted Microsoft Partner in Nepal - Cloud & Business
                Transformation
              </h1>

              <p className="text-[#404040] leading-relaxed text-sm sm:text-base pt-1 pb-3 max-w-md xl:max-w-xl">
                Modernize your workspace using Microsoft's powerful ecosystem of
                business applications and cloud services, backed by 24/7 local
                support.
              </p>

              <div className="flex flex-row items-center gap-4 pt-2 w-full">
                <a
                  className="flex-1 sm:flex-initial"
                  rel="noopener noreferrer"
                >
                  <HoverButton className="bg-[#0067B8] hover:bg-[#0067B8]/90 text-white font-semibold rounded-lg transition text-center flex items-center justify-center text-[12px] md:text-base px-4 py-2.5 w-full whitespace-nowrap"
                  href="#microsoft-services"
                  >
                    View all our products
                  </HoverButton>
                </a>

                <HoverButton
                  variant="outline"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Get a quotation"
                  className="flex-1 sm:flex-initial text-[#0067B8] font-bold rounded-lg border border-[#0067B8] transition text-[12px] md:text-base flex items-center justify-center gap-2 px-4 py-2.5 whitespace-nowrap"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>Get a quotation</span>
                    <MoveUpRight className="w-4 h-4" />
                  </span>
                </HoverButton>
              </div>
            </div>

            <div className="pt-4 md:pt-6 space-y-3 w-full">
              <p className="uppercase font-bold tracking-wider text-gray-700 text-xs md:text-sm">
                All of our Microsoft Products
              </p>

              <div className="flex items-center -space-x-4 sm:-space-x-5">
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
            {/* MOBILE & TABLET VIEW */}
            <div className="block lg:hidden relative w-full max-w-[500px] aspect-[3/2] mx-auto mt-4 sm:mt-0">
              <Image
                src="/revamp/microsoft/mshero1.png"
                alt="Microsoft Partner Mobile Dashboard Mockup"
                fill
                priority
                className="object-contain object-bottom mix-blend-multiply"
              />
            </div>

            {/* DESKTOP VIEW */}
            <div className="hidden lg:grid 2xl:grid-cols-12 w-full h-full">
              <div className="col-span-9 hidden lg:flex">
                <div className="absolute bottom-0 left-[42%]">
                  <Image
                    src={ImageData.microsoft.partnerHero}
                    alt="Hero Image"
                    width={700}
                    height={600}
                    className="lg:max-w-125 xl:max-w-155 2xl:max-w-175"
                  />
                </div>
              </div>

              {/* Stats Block: Scaled down using lg: max bounds to protect workspace on medium screens */}
              <div className="absolute top-0 right-0 lg:top-20 lg:right-0 xl:top-5 xl:right-0  z-20 flex flex-col justify-start items-end max-w-[140px] lg:max-w-[160px] xl:max-w-none">
                <div>
                  <div className="relative w-11 h-11 lg:w-[55px] lg:h-[55px] xl:w-16 xl:h-16">
                    <Image
                      src={"/images/optimized/microsoft-partner/logo.png"}
                      alt="Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                  {/* <p className="text-[#0067B8] font-bold leading-6 sm:leading-7 lg:leading-[110%] text-sm sm:text-base lg:text-[20px] xl:text-2xl pt-[10px] sm:pt-[14px] xl:pt-[18px]">
                    TRUSTED BY
                  </p>
                  
                  <div className="flex flex-col pt-4 lg:pt-5 xl:pt-8 rounded-lg space-y-3 lg:space-y-4">
                    <div>
                      <p className="text-2xl md:text-3xl lg:text-[26px] xl:text-[40px] font-extrabold text-[#0067B8] leading-tight">
                        <CountUp
                          end={15}
                          duration={3}
                          enableScrollSpy={true}
                          scrollSpyOnce={true}
                        />
                        k+
                      </p>
                      <span className="text-xs lg:text-sm xl:text-base text-[#0067B8] block leading-normal">
                        Customers Satisfied
                      </span>
                    </div>

                    <div>
                      <p className="text-2xl md:text-3xl lg:text-[26px] xl:text-[40px] font-extrabold text-[#0067B8] leading-tight">
                        <CountUp
                          end={10}
                          duration={3}
                          enableScrollSpy={true}
                          scrollSpyOnce={true}
                        />
                        k+
                      </p>
                      <span className="text-xs lg:text-sm xl:text-base text-[#0067B8] block leading-normal">
                        Websites Hosted
                      </span>
                    </div>
                  </div> */}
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