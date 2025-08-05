"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { cn } from "@/lib/utils";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Modal from "@/components/reusables/Modal";
import { useState } from "react";
import Button from "@/components/reusables/Button";

function NewHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("migration");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-12">
        <div className="relative">
          <div className="static md:absolute top-2 md:top-10 md:right-[50%] md:translate-x-[50%] md:bottom-[50%] md:translate-y-[50%] flex flex-col items-center justify-center gap-3 sm:gap-5 w-full xl:w-auto max-w-3xl p-5 xl:p-0 bg-white">
            <h1
              className={cn(
                "text-[22px] sm:text-[22px] md:text-4xl text-[#141415] font-[800] md:max-w-lg text-center sm:leading-10 md:leading-[52px]",
                montserratfont
              )}
            >
              Migrate to Nest: Your New Digital Home Awaits!
            </h1>
            <div
              className={cn(
                "text-[14px] sm:text-[16px] text-center md:max-w-lg font-[400] leading-6 md:leading-7",
                dmsansfont
              )}
            >
              Nest Nepal is here to make your website migration process smooth,
              hassle-free, and, best of all, completely free of charge.
            </div>
            <div>
              <div className="flex mt-3 gap-3 sm:gap-6">
                {/* <Link
                  href="tel:+977-9815-1111-99"
                  aria-label="Call us to get started"
                  className={
                    "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Get Started
                </Link> */}
                <Button
                  className="bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white"
                  href="tel:+977-9815-1111-99"
                  aria-label="Call us to get started"
                >
                  Get Started
                </Button>
                {/* <div className="flex">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    aria-label="Open quotation request modal"
                    className={
                      "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md border px-6 py-3 " +
                      dmsansfont
                    }
                  >
                    Get a quotation
                    <span className="">
                      <MoveUpRight size={14} />
                    </span>
                  </button>
                </div> */}
                <Button
                  onClick={() => setIsModalOpen(true)}
                  aria-label="Open quotation request modal"
                  className="border border-black"
                  variant="outline"
                >
                  Get a quotation
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-[50%] translate-y-[50%] left-0 hidden xl:block">
            <Image
              src="/images/optimized/migration/itemslhero.png"
              width={300}
              height={300}
              alt="Items Hero Image"
            />
          </div>
          <div className="absolute bottom-[50%] translate-y-[50%] right-0 hidden xl:block">
            <Image
              src="/images/optimized/migration/itemsrhero.png"
              width={300}
              height={300}
              alt="Items Hero Image Right"
            />
          </div>
          <Image
            src="/images/optimized/migration/gridbg.svg"
            width={2000}
            height={2000}
            className="hidden md:block"
            alt="Grid Background"
          />
        </div>
      </div>
    </>
  );
}

export default NewHero;
