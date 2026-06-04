"use client";
import Image from "next/image";
import { useState } from "react";
import Modal from "@/components/reusables/Modal";
import Button from "@/components/reusables/Button";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("microsoft");

  return (
    <div className="relative mt-10">
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container mt-3">
        <div className="absolute top-0 -left-14 h-[129px] w-[129px] lg:min-h-[129px] lg:min-w-[129px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(199,_228,_251,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
        <div className="grid grid-cols-1 2xl:grid-cols-10 gap-4">

          <div className="flex flex-col sm:h-[600px] justify-between sm:justify-evenly 2xl:col-span-4">
            <div>
              <span style={{
                background:
                  "linear-gradient(90deg, rgba(33, 123, 254, 0.304) -142.06%, rgba(7, 142, 251, 0.304) -12.46%, rgba(172, 135, 235, 0.304) 101%, rgba(238, 77, 93, 0.304) 306.6%); "}}
                  className="px-4 py-1 rounded-2xl mb-2 inline-block"
                  >
                Partners
              </span>
            <h1
              className={
                "font-[800] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] sm:leading-[44px] md:leading-[50px] lg:leading-[130%] max-w-xl text-[#0B0D0F] "
              }
            >
              Microsoft Partner in Nepal – Empowering Nepali Businesses
            </h1>
            <p
              className={
                "text-[#404040] leading-6 sm:leading-7 text-sm sm:text-base py-[10px] sm:py-[18px] lg:max-w-lg "
              }
            >
              Nest Nepal is a certified Microsoft Partner based in Kathmandu,
              Nepal. We simplify the entire licensing and onboarding process
              so you can focus on growth along with genuine Microsoft
              products.
            </p>

            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              <Button
                className="bg-[#0067B8] text-white"
                aria-label="Check our available plans"
                href="/microsoft-office-365"
              >
                View all our products{" "}
              </Button>
              <Button
                className="border-[#0067B8] border text-[#0067B8]"
                aria-label="Get a quotation"
                onClick={() => setIsModalOpen(true)}
                variant="outline"
              >
                Get a quotation
              </Button>
            </div>
          </div>
          <div className="relative mt-4">
            <p
              className={
                "text-[#0067B8] font-semibold leading-6 sm:leading-7 lg:leading-[100%] text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl "
              }
            >
              All of our Microsoft Products
            </p>
            <Image
              src={"/images/optimized/microsoft-partner/teams.png"}
              alt="Hero Partner"
              width={271}
              height={70}
              className="py-4"
            />
            <div className="absolute -bottom-14 -left-8 h-[129px] w-[129px] lg:min-h-[129px] lg:min-w-[129px] -z-[1] hidden xl:block bg-[radial-gradient(circle,_rgba(199,_228,_251,_1)_0%,_rgba(255,_255,_255,_0.2)_70%,_rgba(255,_255,_255,_0.2)_100%)] rounded-full"></div>
          </div>
        </div>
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
              <p
                className={
                  "text-[#0067B8] font-bold leading-6 sm:leading-7 lg:leading-[50%] text-sm sm:text-base lg:text-2xl pt-[10px] sm:pt-[18px] lg:max-w-xl "

                }
              >
                TRUSTED BY
              </p>
              <div className={"flex flex-col pt-8 rounded-lg"}>
                <div className="">
                  <p className="text-2xl md:text-4xl lg:text-[40px] font-extrabold text-[#0067B8]">
                    15k+
                  </p>
                  <span className="text-xs md:text-sm lg:text-base text-[#0067B8]">
                    Customers Satisfied
                  </span>
                </div>
                <div className="pt-3">
                  <p className="text-2xl md:text-4xl lg:text-[40px] font-extrabold text-[#0067B8]">
                    10k+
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
    </div >
  );
}

export default Hero;
