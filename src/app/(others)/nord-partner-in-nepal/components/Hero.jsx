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
    <section className="relative bg-[#F0F7FF]">
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-3">
        <div className=" bg-cover grid lg:grid-cols-2 relative rounded-md items-center ">
          <div className="grid w-full px-0 p-6">
            <div className="flex flex-col justify-center">
              <p className={"pb-5 font-medium text-xs leading-4 "}>
                <span className="aws-badge-gradient px-3 py-2 rounded-md text-[14px] font-medium">
                  Partners
                </span>
              </p>
              <h1
                className={
                  "font-bold sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-2xl "}
              >
                Nord VPN Partner in Nepal for Business Communication & Collaboration
              </h1>

              <p
                className={
                  "text-[#242424] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl "
                }
              >
                Nest Nepal is a certified Microsoft Partner based in Kathmandu, Nepal. We simplify the entire licensing and onboarding process so you can focus on growth along with genuine Microsoft products.
              </p>

              <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                <Button
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className="bg-[#E02F1F] text-white"
                >
                  Check Plans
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

              <div className="relative mt-8">
                <div className="flex items-center relative justify-start h-full w-full">
                  <Image
                    width={200}
                    height={200}
                    src="/revamp/nord-vpn/hero2.png"
                    alt="hero girl"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:block hidden">
            <div className="flex items-end  relative justify-evenly h-full w-full">
              <Image
                width={890}
                height={850}
                src="/revamp/nord-vpn/hero.webp"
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
