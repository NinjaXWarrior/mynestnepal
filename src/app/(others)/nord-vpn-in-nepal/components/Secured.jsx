"use client"
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Secured() {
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
      <div className="">
        <div className="container flex flex-col items-center justify-center py-8 sm:py-12">
          <div className="pb-4">
            <Image
              src={"/images/optimized/nord-vpn/himal.png"}
              alt="Tmountain"
              width={100}
              height={100}
            />
          </div>
          <h2
            className={
              "font-[700] text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] text-center max-w-[750px] mx-auto " +
              montserratfont
            }
          >
            Get Next-Level Online Security{" "}
          </h2>
          <p
            className={
              "font-[500] text-[14px] md:text-lg leading- sm:leading-[140%] text-[#202020] max-w-3xl mx-auto py-4 text-center " +
              dmsansfont
            }
          >
            Stay safe from hackers, trackers, and cyber threats whether you're
            at home, in the office, or on the go. Try NordVPN today and access
            the internet without restrictions.
          </p>
          <div className="flex mt-3 gap-3 sm:gap-6">
            {/* <Link
              href="#plans"
              className={
                "bg-[#4580FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-md px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                dmsansfont
              }
              role="link"
              aria-label="Start now by exploring our plans"
            >
              Start Now
            </Link> */}
            <Button
              href="#plans"
              role="link"
              aria-label="Start now by exploring our plans"
              className="bg-[#4580FF] text-white"
            >
              Start Now
            </Button>
            <div className="flex">
              {/* <button
                onClick={() => setIsModalOpen(true)}
                className={
                  "text-[14.5px] text-[#4580FF] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap rounded-md border border-[#4580FF] px-6 py-3 " +
                  dmsansfont
                }
                aria-label="Request a custom pricing quote"
              >
                Request Pricing
                <span aria-hidden="true" className="">
                  <MoveUpRight size={14} />
                </span>
              </button> */}
              <Button
                onClick={() => setIsModalOpen(true)}
                aria-label="Request a custom pricing quote"
                variant="outline"
                className="text-[#4580FF] !border-[#4580FF]"
              >
                Request Pricing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
