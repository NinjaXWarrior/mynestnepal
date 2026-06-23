"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { CheckIcon } from "@/icons/CheckIcon";
import "./Hero.css";
import Image from "next/image";
import { useState } from "react";
import HoverButton from "@/components/ui/HoverButton";
import { MoveUpRight } from "lucide-react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("aws");

  return (
    <section className="relative flex flex-1 justify-center items-center">
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container mt-3">
        <div className=" bg-cover grid lg:grid-cols-2 relative rounded-md items-center ">
          <div className="grid w-full px-0 p-6">
            <div className="flex flex-col justify-center">
              <p className={"pb-5 font-medium text-xs leading-4 "}>
                <span className="text-white! aws-badge-gradient px-3 py-2 rounded-md text-[14px] font-medium">
                  Nord VPN Partner
                </span>
              </p>
              <h1
                className={
                  "font-bold sm:font-bold text-[22px] sm:text-3xl md:text-[40px]! sm:leading-[44px] lg:leading-[120%]! max-w-2xl text-white!"}
              >
                Authorized NordVPN Partner in Nepal - Secure and Private Internet Access
              </h1>

              <p
                className={
                  "text-white leading-6 sm:leading-7 text-sm md:text-lg pt-[10px] sm:pt-[18px] lg:max-w-xl "
                }
              >
                Private Internet Access
                Intro: Get secure, private internet access with NordVPN, now available in Nepal through Nest Nepal. Protect your data, bypass restrictions, and browse freely with local NPR payments, and 24/7 support.

              </p>

              <div className="flex flex-col sm:flex-row mt-7 gap-3 sm:gap-6">

                <HoverButton
                  href="/nord-vpn-in-nepal/#plans"
                  aria-label="View available web hosting plans"
                  className="rounded-lg bg-[#E02F1F] text-white"
                  variant="default">
                  View plans
                </HoverButton>


                <HoverButton
                  onClick={() => setIsModalOpen(true)}
                  aria-label="View available web hosting plans"
                  className="border border-white text-white hover:bg-transparent"
                  variant="outline">
                  <span className="flex items-center gap-2">
                    Get a Quotation
                    <MoveUpRight aria-hidden="true" size={14} />
                  </span>

                </HoverButton>

              </div>

              <div className="relative mt-10">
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

          <div className="relative pb-5">
            <div className="flex items-end  relative justify-evenly h-full w-full">
              <Image
                width={890}
                height={850}
                src="/revamp/nord-vpn/new-hero.webp"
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
