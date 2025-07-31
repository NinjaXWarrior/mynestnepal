"use client";
import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { Check, X, ArrowLeft, ArrowRight } from "lucide-react";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import { poppinsfont } from "@/components/font/poppins";

const DefenderComparison = () => {
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => setVisibleIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () => setVisibleIndex((prev) => Math.min(1, prev + 1));

  const visibleColumns = useMemo(() => {
    if (!isMobile) return [true, true];
    return [visibleIndex === 0, visibleIndex === 1];
  }, [isMobile, visibleIndex]);

  const XIcon = (
    <X
      className="text-white bg-[#F44336] rounded-full p-0.5 mx-auto"
      size={24}
      strokeWidth={2.5}
    />
  );
  const CheckIcon = (
    <Check
      className="text-white p-0.5 rounded-full bg-[#0DCA5C] mx-auto"
      size={24}
      strokeWidth={2.5}
    />
  );

  return (
    <div className="bg-[#C7CEE0] my-12 py-4 sm:py-12 container">
      <div className="sm:px-4 border-[5px] sm:border-[10px] border-[#FFFFFF] bg-gradient-to-b from-[#D4E5FF] via-[#F1F7FF] to-[#FFFFFF] rounded-2xl ">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-4 sm:py-8">
            <h2
              className={
                "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:!leading-[130%] text-[#0370C8] " +
                montserratfont
              }
            >
              Microsoft Defender vs. Other Antivirus Solutions: Which One Is
              Right for You?
            </h2>
            <p
              className={
                "font-[300] text-sm sm:text-base lg:text-lg sm:!leading-[150%] text-[#03406B] max-w-full sm:max-w-[630px] mt-3 sm:mt-4 " +
                dmsansfont
              }
            >
              Traditional antivirus tools almost always miss advanced threats,
              whereas Microsoft Defender offers next-gen protection with EDR,
              automated remediation, and built-in vulnerability management.
            </p>
            <div className="mt-6 sm:mt-8 flex">
              <Button
                className="bg-[#0370C8] text-white"
                aria-label="Get Started"
                href="/microsoft-defender-in-nepal"
              >
                Get Started Today
              </Button>
            </div>
          </div>
          <div className="hidden md:flex justify-center items-center p-4">
            <Image
              src={"/images/optimized/microsoft-partner/defender.png"}
              alt="Defender Compare"
              width={300}
              height={230}
              className="w-[220px] h-auto sm:w-[300px] md:w-[380px] lg:w-[458px] lg:h-[350px]"
              priority
            />
          </div>
        </div>

        <div className="my-6 sm:my-8 px-4">
          <div className="grid grid-cols-12">
            <div className="col-span-6 flex justify-center items-center">
              {isMobile && (
                <div className="flex justify-center gap-4 my-4">
                  <button
                    onClick={handlePrev}
                    disabled={visibleIndex === 0}
                    className="px-2 py-2 border-[#242424] disabled:border-[#888888] border-[2.5px] disabled:border-2 rounded-md"
                    aria-label="Show Other Antivirus"
                  >
                    <ArrowLeft
                      size={24}
                      strokeWidth={visibleIndex === 0 ? 2 : 2.5}
                      color={visibleIndex === 0 ? "#888888" : "#242424"}
                    />
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={visibleIndex === 1}
                    className="px-2 py-2 border-[#242424] disabled:border-[#888888] border-[2.5px] disabled:border-2 rounded-md"
                    aria-label="Show Microsoft Defender"
                  >
                    <ArrowRight
                      size={24}
                      strokeWidth={visibleIndex === 1 ? 2 : 2.5}
                      color={visibleIndex === 1 ? "#888888" : "#242424"}
                    />
                  </button>
                </div>
              )}
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "h-full md:h-auto col-span-6 md:col-span-3 md:mt-6 py-3 sm:py-5 px-1 sm:px-3 text-center font-bold text-base md:text-lg sm:text-2xl leading-[100%] text-[#0370C8] border-t border-l border-[#A8D8FF] rounded-tl-2xl rounded-tr-2xl md:rounded-tr-none flex justify-center items-center " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                Other <br className="block md:hidden" /> Antivirus
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "bg-[#0370C8] rounded-t-2xl col-span-6 md:col-span-3" +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                <div
                  className={
                    "h-full md:h-auto md:mx-3 md:mt-4 py-5 sm:py-7 md:px-3 text-center font-bold text-base md:text-lg sm:text-2xl leading-[100%] text-[#0370C8] bg-[#D6EDFF] rounded-t-2xl relative " +
                    poppinsfont
                  }
                >
                  Microsoft <br className="block md:hidden" /> Defender
                  <div className="absolute top-0 left-0">
                    <Image
                      src={"/images/optimized/microsoft-partner/left.png"}
                      alt="Left Rectangle"
                      width={36}
                      height={36}
                      className="rounded-tl-2xl"
                    />
                  </div>
                  <div className="absolute right-0 -bottom-[1px]">
                    <Image
                      src={"/images/optimized/microsoft-partner/right.png"}
                      alt="Right Rectangle"
                      width={75}
                      height={50}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Table Rows */}
          {/* Repeat for each row */}
          {/* Each data cell: visibleColumns[0] for Other Antivirus, visibleColumns[1] for Defender */}
          <div className="grid grid-cols-12">
            <div
              className={
                "col-span-6 py-3 sm:py-5 px-2 sm:px-3 text-sm sm:text-base md:text-lg leading-[110%] font-medium text-[#0370C8] border-t border-l border-[#A8D8FF] rounded-tl-2xl flex items-center " +
                poppinsfont
              }
            >
              Included with Windows
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-[#A8D8FF] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                {XIcon}
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-r border-[#A8D8FF] bg-[#0370C8] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                {CheckIcon}
              </div>
            )}
          </div>

          <div className="grid grid-cols-12">
            <div
              className={
                "col-span-6 py-3 sm:py-5 px-2 sm:px-3 text-sm sm:text-base md:text-lg leading-[110%] font-medium text-[#0370C8] border-t border-l border-[#A8D8FF] flex items-center " +
                poppinsfont
              }
            >
              Real-Time Protection
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-[#A8D8FF] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                {CheckIcon}
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-r border-[#A8D8FF] bg-[#0370C8] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                {CheckIcon}
              </div>
            )}
          </div>

          <div className="grid grid-cols-12">
            <div
              className={
                "col-span-6 py-3 sm:py-5 px-2 sm:px-3 text-sm sm:text-base md:text-lg leading-[110%] font-medium text-[#0370C8] border-t border-l border-[#A8D8FF] flex items-center " +
                poppinsfont
              }
            >
              Firewall & Ransomware Protection
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-[#A8D8FF] flex justify-center items-center " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                {CheckIcon}
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-r border-[#A8D8FF] bg-[#0370C8] flex justify-center items-center " +
                  poppinsfont +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                {CheckIcon}
              </div>
            )}
          </div>

          <div className="grid grid-cols-12">
            <div
              className={
                "col-span-6 py-3 sm:py-5 px-2 sm:px-3 text-sm sm:text-base md:text-lg leading-[110%] font-medium text-[#0370C8] border-t border-l border-[#A8D8FF] flex items-center " +
                poppinsfont
              }
            >
              Cloud-Based Threat Detection
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-[#A8D8FF] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                {CheckIcon}
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-r border-[#A8D8FF] bg-[#0370C8] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                {CheckIcon}
              </div>
            )}
          </div>

          <div className="grid grid-cols-12">
            <div
              className={
                "col-span-6 py-3 sm:py-5 px-2 sm:px-3 text-sm sm:text-base md:text-lg leading-[110%] font-medium text-[#0370C8] border-t border-l border-[#A8D8FF] flex items-center " +
                poppinsfont
              }
            >
              Performance Impact
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-[#A8D8FF] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                <span className="flex items-center justify-center gap-1 text-[#0370C8] text-xs sm:text-base">
                  <Image
                    src="/images/optimized/microsoft-partner/def1.png"
                    alt="Alert"
                    width={20}
                    height={20}
                  />
                  Can slow older systems
                </span>
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-r border-[#A8D8FF] bg-[#0370C8] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                <span className="flex items-center justify-center gap-1 text-white text-xs sm:text-base">
                  <Image
                    src="/images/optimized/microsoft-partner/def2.png"
                    alt="Light Weight"
                    width={20}
                    height={20}
                  />
                  Lightweight
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-12">
            <div
              className={
                "col-span-6 py-3 sm:py-5 px-2 sm:px-3 text-sm sm:text-base md:text-lg leading-[110%] font-medium text-[#0370C8] border-t border-l border-[#A8D8FF] flex items-center " +
                poppinsfont
              }
            >
              Ease of Use
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-[#A8D8FF] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                <span className="flex items-center justify-center gap-1 text-[#0370C8] text-xs sm:text-base">
                  <Image
                    src="/images/optimized/microsoft-partner/def3.png"
                    alt="Seperate Dashboard"
                    width={20}
                    height={20}
                  />
                  Needs a separate dashboard
                </span>
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-r border-[#A8D8FF] bg-[#0370C8] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                <span className="flex items-center justify-center gap-1 text-white text-xs sm:text-base">
                  <Image
                    src="/images/optimized/microsoft-partner/def4.png"
                    alt="Seamless"
                    width={20}
                    height={20}
                  />
                  Seamless for Windows users
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-12">
            <div
              className={
                "col-span-6 py-3 sm:py-5 px-2 sm:px-3 text-sm sm:text-base md:text-lg leading-[110%] font-medium text-[#0370C8] border-t border-l border-[#A8D8FF] flex items-center " +
                poppinsfont
              }
            >
              Integration with Microsoft 365
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-[#A8D8FF] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                {XIcon}
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-r border-[#A8D8FF] bg-[#0370C8] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                {CheckIcon}
              </div>
            )}
          </div>

          <div className="grid grid-cols-12">
            <div
              className={
                "col-span-6 py-3 sm:py-5 px-2 sm:px-3 text-sm sm:text-base md:text-lg leading-[110%] font-medium text-[#0370C8] border-t border-l border-[#A8D8FF] flex items-center " +
                poppinsfont
              }
            >
              Best For
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-[#A8D8FF] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                <span className="flex items-center justify-center text-[#0370C8] text-xs sm:text-base">
                  Personal/home use
                </span>
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-r border-[#A8D8FF] bg-[#0370C8] " +
                  poppinsfont +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                <span className="flex items-center justify-center text-white text-xs sm:text-base">
                  Small to large businesses
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-12">
            <div
              className={
                "col-span-6 py-3 sm:py-5 px-2 sm:px-3 text-sm sm:text-base md:text-lg leading-[110%] font-medium text-[#0370C8] border-t border-b border-l border-[#A8D8FF] rounded-bl-2xl flex items-center " +
                poppinsfont
              }
            >
              Price in Nepal
            </div>
            {visibleColumns[0] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-b border-l border-[#A8D8FF] rounded-br-2xl md:rounded-br-none " +
                  poppinsfont +
                  (isMobile && visibleIndex === 0 ? " border-r" : "")
                }
              >
                <span className="flex items-center justify-center gap-1 text-[#0370C8] text-xs sm:text-base">
                  <Image
                    src="/images/optimized/microsoft-partner/def5.png"
                    alt="Paid"
                    width={20}
                    height={20}
                  />
                  Paid
                </span>
              </div>
            )}
            {visibleColumns[1] && (
              <div
                className={
                  "col-span-6 md:col-span-3 py-3 sm:py-5 px-2 sm:px-3 text-center border-t border-l border-r border-[#A8D8FF] bg-[#0370C8] rounded-br-2xl " +
                  poppinsfont +
                  (isMobile && visibleIndex === 1 ? " border-r" : "")
                }
              >
                <span className="flex items-center justify-center gap-1 text-white text-xs sm:text-base">
                  <Image
                    src="/images/optimized/microsoft-partner/def6.png"
                    alt="Windows"
                    width={20}
                    height={20}
                  />
                  Free with Windows
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DefenderComparison;
