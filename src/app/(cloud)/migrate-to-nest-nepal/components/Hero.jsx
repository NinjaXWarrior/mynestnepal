"use client";
import "@/components/home/Home.css";
import HoverButton from "@/components/ui/HoverButton";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Suspense, useState } from "react";
const Modal = dynamic(() => import("@/components/reusables/Modal"), { ssr: false });
const Migration = dynamic(() => import("./Migrate"), { ssr: false });

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("web-hosting");
  const [isMigrateOpen, setIsMigrateOpen] = useState(false);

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

      <Suspense fallback={null}>
        <Migration isOpen={isMigrateOpen} onClose={() => setIsMigrateOpen(false)} />
      </Suspense>

      <div className="relative   overflow-hidden lg:overflow-visible  mb-12 lg:mb-6 xl:pt-4">
        <div className="absolute hero-box left-[-10%] top-1/2 -translate-y-1/2"></div>

        <div className="container grid lg:grid-cols-2 xl:grid-cols-10 gap-10 2xl:gap-10 items-center ">
          <div className="xl:col-span-4 h-fit flex flex-col pt-4 sm:pt-8  ">
            <div className="lg:max-w-xl">
              <span className="home-badge  font-medium px-3 py-1 rounded-full flex w-fit mb-4">
               Migration
              </span>
              <h1>Migrate Your Website to Nest Nepal with Smoother Transition</h1>
              <p className="leading-tight lg:max-w-131.25 sm:leading-relaxed text-sm sm:text-lg pt-2.5 sm:pt-4.5 text-[#393939] text-left">
                Transfers your files, emails, and databases smoothly, and our technical team handles the entire migration process with zero downtime, optimal server tuning, and reliable 24/7 local support.
              </p>
                {/* Checkbox List Features */}
            <div className="mt-4 space-y-2 text-sm sm:text-base text-[#1a1a1a]">
              <div className="flex items-center gap-2">
                <span className="text-[#3160F0] font-bold">✓</span>
                <p>Free SSL certificate reconfiguration </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#3160F0] font-bold">✓</span>
                <p>Zero-Downtime Migration & Launch</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#3160F0] font-bold">✓</span>
                <p>Post-Migration Performance Tuning</p>

              </div>
            </div>
              
              <div
                className={
                  "flex flex-row gap-4 text-center  font-semibold text-base mt-3 items-center justify-start"
                }
              >
                <HoverButton
                  aria-label="Get started with migration"
                  className="rounded-lg bg-linear-to-br! from-[#1A326D] to-[#045DC3] text-white"
                  variant="default"
                  onClick={() => setIsMigrateOpen(true)}
                >
                Get Started
                </HoverButton>
                <HoverButton
                  aria-label="Get a service quotation"
                  variant="outline"
                  className=" bg-[#D4E1FF] rounded-md! text-[#1D1D1D]! border-0! sm:w-auto"
                  onClick={() => setIsModalOpen(true)}
                >
                  Get a Quotation
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 14L12 4M12 14V4H2" stroke="#1E1E1E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </HoverButton>
              </div>
              
            </div>
          </div>

          <div className=" xl:col-span-6 xl:min-h-110  relative flex justify-center items-center">
            <div className="flex relative justify-center items-center 2xl:items-start  h-fit w-full">


              <Image
                width={700}
                height={800}
                src="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462445/Group_1171275366_rhsrxn.webp"
                alt="Illustration of a woman showcasing web hosting services"
                className="object-contain drop-shadow-2xl h-[85%] xl:h-full xl:object-contain  relative z-15"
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