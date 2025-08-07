"use client";

import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import Link from "next/link";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Button from "@/components/reusables/Button";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("adobe");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="mb-12">
        <div className='bg-[url("/images/optimized/adobe/adobebg.png")] bg-cover bg-center'>
          <div className="container grid grid-cols-1 lg:grid-cols-11 gap-6">
            <div className="text-white flex flex-col justify-center items-center w-full col-span-6">
              <div className="w-full flex flex-col py-12 text-left">
                <div
                  className={
                    "bg-[#FFD6D6B2] text-[#77362C] px-3 py-2 rounded-md mb-5 font-medium leading-4 text-xs w-fit " +
                    poppinsfont
                  }
                >
                  Adobe Creative Cloud
                </div>
                <h1
                  className={
                    "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl sm:leading-[44px] md:leading-[50px] max-w-2xl " +
                    montserratfont
                  }
                >
                  Explore the <span className="text-[#FFD6D6B2]">Power</span> of{" "}
                  <span className="text-[#FFD6D6B2]">Adobe</span>: Creative
                  Solutions for Every Need
                </h1>
                <p
                  className={
                    "leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-[600px] " +
                    dmsansfont
                  }
                >
                  Unleash creativity with Adobe's powerful tools: design,
                  streamline, and collaborate with ease. Edit like a pro with
                  Premiere & After Effects.
                </p>
                <ul
                  className={
                    "flex flex-col md:flex-row gap-x-8 gap-y-4 sm:gap-y-6 text-[15px] leading-5 tracking-wider text-white pt-6 pb-5 lg:max-w-2xl " +
                    dmsansfont
                  }
                >
                  <div className="flex flex-col gap-4 sm:gap-6">
                    <li className="flex gap-x-1.5 items-center">
                      <Image
                        width={24}
                        height={24}
                        src="/images/optimized/adobe/adic1.svg"
                        alt="Power Your Creativity"
                      />
                      Power Your Creativity
                    </li>
                    <li className="flex gap-x-1.5 items-center">
                      <Image
                        width={24}
                        height={24}
                        src="/images/optimized/adobe/adic2.svg"
                        alt="Smart PDF Management"
                      />
                      Smart PDF Management
                    </li>
                  </div>
                  <div className="flex flex-col gap-4 sm:gap-6">
                    <li className="flex gap-x-1.5 items-center">
                      <Image
                        width={24}
                        height={24}
                        src="/images/optimized/adobe/adic3.svg"
                        alt="Cinematographic Videography"
                      />
                      Cinematographic Videography
                    </li>
                    <li className="flex gap-x-1.5 items-center">
                      <Image
                        width={24}
                        height={24}
                        src="/images/optimized/adobe/adic4.svg"
                        alt="Professional Digital Designs"
                      />
                      Professional Digital Designs
                    </li>
                  </div>
                </ul>
                <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                  {/* <Link
                    href={"#plans"}
                    className={
                      "bg-white text-black lg:text-nowrap font-medium text-[14.5px] text-center py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                    aria-label="View hosting plans"
                  >
                    Check Plans
                  </Link> */}
                  <Button
                    href={"#plans"}
                    className=""
                    variant="whitebg"
                    aria-label="View hosting plans"
                  >
                    Check Plans
                  </Button>
                  {/* <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "text-[14.5px] text-white tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-white " +
                      dmsansfont
                    }
                    aria-label="Get a quotation"
                  >
                    Get a quotation
                    <span className="">
                      <MoveUpRight aria-hidden="true" size={14} />
                    </span>
                  </button> */}
                  <Button
                    onClick={() => setIsModalOpen(true)}
                    className="text-white "
                    aria-label="Get a quotation"
                    variant="whiteoutline"
                  >
                    Get a quotation
                  </Button>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex items-center justify-evenly py-12 col-span-5">
              <Image
                height={2000}
                width={2000}
                alt="photoshop"
                src="/images/optimized/adobe/hero.png"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
