"use client";
import "@/components/home/Home.css";
import HeroBadge from "@/components/reusables/HeroBadge";
import HeroBlurBg from "@/components/reusables/HeroBlurBg";
import HoverButton from "@/components/ui/HoverButton";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useState } from "react";
const Modal = dynamic(() => import("@/components/reusables/Modal"), { ssr: false });

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const checkItems = [
    "Optimized for Django, Flask, and Python apps",
    "NVMe SSD storage for fast performance",
    "24/7 local Nepali support ",
  ]
  return (
    <>
      <Suspense fallback={null}>
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </Suspense>

      <div className="relative overflow-hidden lg:overflow-visible  mb-12 lg:mb-10">
        <div className="container grid lg:grid-cols-2 xl:grid-cols-10 gap-10 2xl:gap-10 items-center">
          <div className="xl:col-span-4 h-fit flex flex-col pt-4 sm:pt-8  ">
            <div className="lg:max-w-xl">
              <p className="flex w-fit px-2 mb-4 py-1 gap-2 rounded-md bg-white items-center font-medium" >
                <Image
                  src="/revamp/business/bag.png"
                  alt="Python Hosting Icon"
                  width={20}
                  height={20}
                />
                Managed Python Hosting
              </p>

              <h1 className="text-white!">Python Hosting in Nepal - Grow Your Web Projects</h1>
              <p className="leading-tight lg:max-w-131.25 sm:leading-relaxed text-sm sm:text-lg pt-2.5 sm:pt-4.5 text-white text-left">
                Launch and manage your Python projects with reliable hosting in Nepal, built for speed, security, and stability with dedicated local support and easy NPR payments.
              </p>
              <ul className="list-disc mt-4 mb-2 space-y-1">
                {checkItems.map((item, index) => (
                  <li key={index} className="text-sm flex gap-2 items-center list-none sm:text-base lg:text-lg text-white">
                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 8.50529L6.00704 11.5L12 5.5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="square" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
           
              <div className="flex flex-row gap-4 text-center  font-semibold text-base mt-5 items-center justify-start">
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
                    <path d="M2 14L12 4M12 14V4H2" stroke="#1E1E1E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </HoverButton>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default NewHero;