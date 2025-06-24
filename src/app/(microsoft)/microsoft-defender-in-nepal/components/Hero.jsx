"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import {
  ChevronRight,
  LineChart,
  MoveUpRight,
  Phone,
  RefreshCw,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("vps");
  const [renewDate, setRenewDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const nextYear = today.getFullYear() + 1;
    const month = today.getMonth() + 1;
    const day = today.getDate();
    setRenewDate(`${month}/${day}/${nextYear}`);
  }, []);

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="my-3 container">
        <div className="grid grid-cols-1 xl:grid-cols-7 gap-6 relative">
          <div className="col-span-4 flex flex-col gap-6">
            <div className="bg-[#0883D9] rounded-2xl p-6">
              <h1
                className={
                  "font-[700] text-[22px] sm:text-3xl lg:text-[50px] sm:leading-6 md:leading-[110%] text-[#FFFFFF] max-w-[740px] " +
                  montserratfont
                }
              >
                Next-Gen Threat<br className="hidden lg:block"></br> Protection
                with Microsoft Defender in Nepal{" "}
              </h1>
              <p
                className={
                  "font-[400] text-sm sm:text-base sm:leading-[150%] text-[#FFFFFF] pt-[10px] sm:pt-[18px] max-w-[640px] " +
                  poppinsfont
                }
              >
                Protect your business, data, and devices with Microsoft Defender
                in Nepal. Get all-in-one security for email, cloud, and
                endpoints from Nest Nepal.
              </p>
              <div className="flex flex-col sm:flex-row mt-6 gap-3 sm:gap-6">
                {/* <Link
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className={
                    "bg-white text-[#0883D9] text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link> */}
                <Button
                  href="#plans"
                  aria-label="Navigate to plans section"
                  className="bg-white text-[#0883D9]"
                >
                  Check Plans
                </Button>
                {/* <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open modal to get a quotation"
                  aria-haspopup="dialog"
                  className={
                    "text-[14.5px] text-[#FFFFFF] tracking-wider md:text-nowrap flex items-center justify-center gap-2 sm:gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap py-3 rounded-md px-6 border border-white " +
                    dmsansfont
                  }
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight aria-hidden="true" size={14} />
                  </span>
                </button> */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open modal to get a quotation"
                  className="text-white"
                  variant="whiteoutline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 grid-rows-2 md:grid-rows-1 gap-6">
              <div className="bg-[#0370C8] rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <Image
                    src={"/images/optimized/defender/globe.png"}
                    height={73}
                    width={73}
                    alt="globe"
                  />
                  <p
                    className={
                      "font-bold text-[20px] sm:text-[24px] md:text-[28px] lg:text-[30px] xl:text-[32px] leading-[100%] text-white pt-4 " +
                      poppinsfont
                    }
                  >
                    Privacy Protection
                  </p>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex space-x-2 items-center">
                    <Image
                      src={"/images/optimized/defender/on.png"}
                      height={30}
                      width={83}
                      alt="on"
                    />
                    <span
                      className={
                        "font-semibold text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] text-white " +
                        poppinsfont
                      }
                    >
                      On
                    </span>
                  </div>
                  <ChevronRight strokeWidth={3} color="#FFFFFF" />
                </div>
              </div>
              <div className="bg-[#0F5094] rounded-2xl p-6">
                <div>
                  <span
                    className={
                      "bg-[#A9D5FF33] px-3 py-1 rounded-full font-semibold text-sm sm:text-base text-white " +
                      poppinsfont
                    }
                  >
                    Best Offer
                  </span>
                </div>
                <p
                  className={
                    "font-semibold text-xl sm:text-2xl text-white pt-6 " +
                    poppinsfont
                  }
                >
                  Starting only at
                </p>
                <div className="py-2.5 flex items-end space-x-1">
                  <span
                    className={
                      "font-semibold text-xl sm:text-2xl text-white " +
                      dmsansfont
                    }
                  >
                    रु.
                  </span>
                  <span
                    className={
                      "font-extrabold text-[40px] leading-none sm:text-[50px] md:text-[60px] text-white " +
                      montserratfont
                    }
                  >
                    289
                  </span>
                  <span
                    className={
                      "font-bold text-xl sm:text-2xl text-white " +
                      montserratfont
                    }
                  >
                    /mo
                  </span>
                </div>
                <p
                  className={
                    "font-semibold text-lg sm:text-xl md:text-2xl leading-[140%] text-white " +
                    montserratfont
                  }
                >
                  You pay Rs.3,468 today.
                </p>
                <p
                  className={
                    "font-medium text-sm sm:text-base leading-[140%] text-white pt-2 " +
                    montserratfont
                  }
                >
                  Renews at same price on {renewDate}
                </p>
              </div>
            </div>
          </div>
          <div className="hidden xl:flex col-span-3 bg-gradient-to-br from-[#29C8FF] to-[#0579D6] justify-end items-end rounded-2xl">
            <Image
              src={"/images/optimized/defender/hero-hand.png"}
              height={500}
              width={470}
              alt="Power-BI-Hero"
              className="rounded-2xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
