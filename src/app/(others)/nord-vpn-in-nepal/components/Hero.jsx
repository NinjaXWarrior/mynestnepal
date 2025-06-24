"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("nord-vpn");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="my-3">
        <div className="xl:bg-[url(/images/optimized/nord-vpn/bg.png)] bg-cover bg-no-repeat bg-center xl:h-[130vh] flex items-center justify-center">
          <div className="container flex flex-col justify-evenly h-full">
            <div className="flex flex-col sm:items-center sm:justify-center">
              <div className="flex justify-center items-center">
                <Image
                  src={"/images/optimized/nord-vpn/hero.png"}
                  width={120}
                  height={120}
                  alt="hero image"
                />
              </div>
              <h1
                className={
                  "text-[22px] md:text-4xl lg:text-[50px] text-[#000000] py-4 font-[700] md:max-w-3xl text-center sm:leading-10 md:leading-[120%] " +
                  montserratfont
                }
              >
                Stream, Browse & Work{" "}
                <span className="bg-[linear-gradient(90deg,#394151_0%,#4580FF_61.37%);] text-transparent bg-clip-text">
                  Securely with NordVPN
                </span>
              </h1>
              <p
                className={
                  "text-[14px] sm:text-lg text-center md:max-w-[640px] font-[500] text-[#000000] leading-6 sm:leading-[44px] md:leading-[140%] pb-2 " +
                  dmsansfont
                }
              >
                Enjoy one of the fastest VPN experiences on the planet. NordVPN
                in Nepal is ideal for anyone looking to automatically block any
                type of cyber threats.
              </p>
              <div>
                <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
                  {/* <Link
                    href="#plans"
                    aria-label="Check available plans"
                    className={
                      "bg-[#4580FF] text-white lg:text-nowrap font-medium text-center text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap !w-full sm:w-fit  " +
                      dmsansfont
                    }
                  >
                    Buy Now
                  </Link> */}
                  <Button
                    href="#plans"
                    aria-label="Check available plans"
                    className="bg-[#4580FF] text-white"
                  >
                    Buy Now
                  </Button>
                  <div className="flex">
                    {/* <button
                      onClick={() => setIsModalOpen(true)}
                      aria-label="Get a quotation"
                      className={
                        "text-[14.5px] font-[500] text-[#4580FF] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md border border-[#4580FF] px-6 py-3 !w-full sm:w-fit " +
                        dmsansfont
                      }
                    >
                      Get a quotation
                      <span aria-hidden="true" className="">
                        <MoveUpRight size={14} />
                      </span>
                    </button> */}
                    <Button
                      onClick={() => setIsModalOpen(true)}
                      aria-label="Get a quotation"
                      variant="empty"
                      className="border border-[#4580FF] text-[#4580FF] w-full sm:w-fit"
                    >
                      Get a quotation
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex justify-center items-center">
              <Image
                src="/images/optimized/nord-vpn/newherob.png"
                alt="Hero background"
                width={987}
                height={987}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
