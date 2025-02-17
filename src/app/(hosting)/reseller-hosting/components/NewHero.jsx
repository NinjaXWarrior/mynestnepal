"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import "./NewHero.css";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("reseller");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div>
        <div className="grid xl:grid-cols-11 grid-cols-1 gap-6 container my-3 w-full">
          <div className="bg-[#E7EAFF] w-full xl:col-span-4 rounded-lg h-full p-6">
            <div className="text-black flex flex-col justify-center">
              <div
                className={cn(
                  "bg-gradient-to-r from-[#2145ED1A] to-[#4767FE1A] px-3 py-2 rounded-md mb-4 text-xs font-medium w-fit",
                  poppinsfont
                )}
              >
                <span className="text-gradient">
                  BEST RESELLER HOSTING IN NEPAL
                </span>
              </div>
              <h1
                className={
                  "font-bold text-3xl md:text-4xl leading-[44px] md:leading-[50px] max-w-[300px] " +
                  montserratfont
                }
              >
                Your <span className="text-gradient">Brand, </span>
                Your <span className="text-gradient">Margin !</span>
              </h1>
              <p
                className={
                  "text-[#242424] leading-7 text-base pt-[18px] lg:max-w-2xl " +
                  dmsansfont
                }
              >
                Whether you're a designer, developer, agency owner or tech
                entrepreneur - our reseller packages give you everything you
                need to run your very own hosting biz from the ground up.
              </p>
              <ul
                className={
                  "flex flex-col md:flex-row gap-x-8 gap-y-6 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
                  dmsansfont
                }
              >
                <div className="flex flex-col gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/reseller-hosting/rhic1.svg"
                      alt="Email Archiving"
                    />
                    White Labeled Solutions
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/reseller-hosting/rhic2.svg"
                      alt="Effortless Migration"
                    />
                    100%Support Guarantee
                  </li>
                </div>
                <div className="flex flex-col gap-6">
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/reseller-hosting/rhic3.svg"
                      alt="Fortified"
                    />
                    Scalable Hosting Plans
                  </li>
                  <li className="flex gap-x-1.5 items-center">
                    <Image
                      width={24}
                      height={24}
                      src="/images/reseller-hosting/rhic4.svg"
                      alt="Branded Email"
                    />
                    Advanced Security
                  </li>
                </div>
              </ul>
              <div className="flex mt-3 gap-6 ">
                <Link
                  href="#plans"
                  className={
                    "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium  text-[14.5px] py-3 px-6 rounded-sm hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link>
                <div className="flex">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "text-black tracking-wider text-[14.5px] md:text-nowrap  flex items-center  gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                      dmsansfont
                    }
                  >
                    Get a quotation
                    <span className="">
                      <MoveUpRight size={14} />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:bg-[url('/images/reseller-hosting/cloudbg.png')] bg-cover bg-center overflow-hidden rounded-lg xl:col-span-7 h-full px-6 pt-6">
            <div className="xl:flex hidden justify-center items-end h-full">
              <Image
                width={2000}
                height={2000}
                src={"/images/reseller-hosting/herogirl.png"}
                alt="hero girl"
                className=""
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Page;
