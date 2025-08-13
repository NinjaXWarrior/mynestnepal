"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { ChevronRight, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { useState } from "react";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("crm-in-nepal");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="xl:bg-[url('/images/optimized/nepal-crm/herobg.png')] lg:h-[800px] bg-cover container rounded-lg">
        <div className="h-full w-full ">
          <div className="grid grid-cols-1 xl:grid-cols-2 h-full w-full justify-center">
            <div className="flex flex-col justify-evenly">
              <div className="flex flex-col gap-6 max-w-2xl py-12 xl:pt-0 ">
                <h1
                  className={
                    "font-[700] lg:text-[45px] md:text-[50px] sm:text-[45px] text-[22px] lg:leading-[48px] text-[#0B0D0F] " +
                    montserratfont
                  }
                >
                  CRM In Nepal - Automate Your Business Operations Easily
                </h1>
                <p
                  className={
                    "text-sm leading-6 sm:text-lg text-[#404040] font-[400] " +
                    dmsansfont
                  }
                >
                  Transform the way your business operates with Nest Nepal.
                  Convert more leads, build lasting customer relationships, and
                  simplify your sales using the best CRMs here in Nepal.
                </p>
                <div
                  className={
                    "flex flex-col sm:flex-row text-center gap-3 sm:gap-6 font-[600] text-base " +
                    dmsansfont
                  }
                >
                  {/* <Link
                    href="#plans"
                    className=" px-8 py-3 font-[500] text-[14.5px] bg-[#EC0318] text-white rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out"
                  >
                    View Benefits
                  </Link> */}
                  <Button href="#plans" className="bg-[#EC0318] text-white">
                    View Benefits
                  </Button>
                  {/* <button
                    onClick={() => setIsModalOpen(true)}
                    className=" flex items-center gap-4  px-8 py-3 font-[500] text-[14.5px] justify-center border border-[#EBEBEB] text-[#242424] rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out"
                  >
                    Get a quotation
                    <span className="">
                      <MoveUpRight size={14} />
                    </span>
                  </button> */}
                  <Button
                    className=""
                    variant="outline"
                    onClick={() => setIsModalOpen(true)}
                  >
                    Get a quotation
                  </Button>
                </div>
              </div>
              <div></div>
              <div></div>
            </div>
            <div className="flex items-center justify-start xl:justify-center  ">
              <div className=" w-full md:w-1/2  ">
                <div className="lg:p-4 bg-white rounded-lg">
                  <h2
                    className={
                      "text-xl md:text-2xl text-[#242424] font-[500] mb-4  " +
                      dmsansfont
                    }
                  >
                    Featured Apps
                  </h2>
                  <Link href="/zoho-crm">
                    <div className="bg-[#226DB40D] p-4 rounded-lg mb-4 flex justify-between hover:scale-[1.03] transition-all duration-300 ease-in-out ">
                      <div className="flex flex-col   ">
                        <Image
                          src="/images/optimized/nepal-crm/zoho.png"
                          alt="Zoho CRM Logo"
                          width={140}
                          height={140}
                        />
                        <p
                          className={
                            "text-xs leading-5 text-[#404040] pt-2 max-w-52 " +
                            poppinsfont
                          }
                        >
                          Manage customers, automate workflows, and more with a
                          360 view.
                        </p>
                      </div>
                      <div className="flex items-center text-[#707070]">
                        <ChevronRight size={34} strokeWidth={2.5} />
                      </div>
                    </div>
                  </Link>
                  <Link href="/zoho-bigin">
                    <div className="bg-[#226DB40D] p-4 rounded-lg  flex justify-between hover:scale-[1.03] transition-all duration-300 ease-in-out  ">
                      <div className="flex flex-col ">
                        <Image
                          src="/images/optimized/nepal-crm/bigin.png"
                          alt="bigin logo"
                          width={140}
                          height={140}
                        />
                        <p
                          className={
                            "text-xs leading-5 text-[#404040] pt-2 max-w-52 " +
                            poppinsfont
                          }
                        >
                          Simplify your sales, track your leads & customize your
                          approach with ease.
                        </p>
                      </div>
                      <div className="flex items-center text-[#707070]">
                        <ChevronRight size={34} strokeWidth={2.5} />
                      </div>
                    </div>
                  </Link>
                  {/* <div
                    className={
                      "mt-6 border-[#EBEBEB] border-t-[1px] flex items-center justify-between w-full p-4 hover:scale-[1.03] transition-all duration-300 ease-in-out  " +
                      dmsansfont
                    }
                  >
                    <p className="text-[#147ADB] font-medium text-lg">
                      Explore all products
                    </p>
                    <div className=" text-[#5A85AE] ">
                      <ChevronRight size={34} strokeWidth={2.5} />
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
