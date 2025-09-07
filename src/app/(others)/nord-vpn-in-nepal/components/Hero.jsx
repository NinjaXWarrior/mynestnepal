"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("vps");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="my-3 relative">
        <div className="absolute -left-24 -z-10 hidden xl:block ">
          <Image
            src="/images/optimized/nord-vpn/newnordbg.png"
            width={1100}
            height={1055}
            alt="herobg"
            className="w-full h-full"
          />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 relative">
          <div className="flex flex-col justify-center container">
            <div className="">
              <div
                className={
                  "mb-5 font-[600] leading-4 text-xs bg-[#4580FF33] px-3 py-2 rounded-md w-fit " +
                  poppinsfont
                }
              >
                <span className="text-[#4580FF]">Nord VPN</span>
              </div>
              <h1
                className={
                  "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] lg:leading-[120%] md:leading-[50px] max-w-2xl  " +
                  montserratfont
                }
              >
                Stream, Browse & Work{" "}
                <span className="bg-gradient-to-r from-[#394151] to-[#4580FF] text-clip bg-clip-text text-transparent">
                  Securely with NordVPN
                </span>
              </h1>

              <p
                className={
                  "text-[#000000] leading-6 sm:leading-7 text-sm sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Enjoy one of the fastest VPN experiences on the planet. NordVPN
                in Nepal is ideal for anyone looking to automatically block any
                type of cyber threat.
              </p>
              <div className="flex flex-col sm:flex-row mt-6 gap-3 sm:gap-6">
                <Button
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className="bg-[#4580FF] text-white"
                >
                  Check Plans
                </Button>
                <Button
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open modal to get a quotation"
                  className=""
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div className="hidden xl:block relative">
            <div className="absolute top-[300px] right-52 bg-white border-[#4580FF] border-[2px] px-4 py-6 flex flex-col items-start gap-2 rounded-3xl shadow-2xl">
              <p className={"font-[500] text-base " + poppinsfont}>
                <span className="text-[#4580FF]">NordVPN</span> Now at the
                Hottest Price
              </p>
              <div className="flex flex-wrap items-center py-1 gap-2 sm:gap-0 sm:space-x-2">
                <span className="text-base md:text-2xl lg:text-[40px] font-[600] leading-none">
                  रु.
                </span>{" "}
                <p
                  className={
                    "font-[600] text-3xl sm:text-[44px] leading-5 " +
                    poppinsfont
                  }
                >
                  1050
                </p>
                <div>
                  <div className="flex items-center gap-1 sm:gap-3">
                    <p
                      className={
                        "font-[300] text-xs sm:text-sm leading-5 line-through " +
                        dmsansfont
                      }
                    >
                      रु. 1312
                    </p>
                    <span
                      className={
                        "font-[500] text-[10px] sm:text-xs leading-5 bg-[#FF5A43] text-white px-1.5 sm:px-2 py-0.5 rounded-full " +
                        dmsansfont
                      }
                    >
                      20% off
                    </span>
                  </div>
                  <p
                    className={
                      "font-[600] text-[#18181F99] text-sm sm:text-base leading-5 mt-1 " +
                      poppinsfont
                    }
                  >
                    /month
                  </p>
                </div>
                <span
                  className={
                    "font-[400] text-xs sm:text-sm leading-5 w-full sm:w-auto " +
                    dmsansfont
                  }
                >
                  * Billed annually
                </span>
              </div>
              <Link
                href="https://myaccount.nestwebhost.com/store/nordvpn/nordvpn-standard"
                target="_blank"
                rel="noopener noreferrer"
                className={
                  "bg-gradient-to-r from-[#4798FE] to-[#2267EE] text-[#FFFFFF] border-[1.75px] border-[#4580FF] font-medium text-[14.5px] py-2 sm:py-3 rounded-md px-4 sm:px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap text-center mt-2 w-full " +
                  dmsansfont
                }
              >
                Get started
              </Link>
            </div>
            <Image
              src={"/images/optimized/nord-vpn/vpnhero.png"}
              height={600}
              width={1000}
              alt="nordhero"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
