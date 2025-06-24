"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import gsap from "gsap";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const NextHero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("about");

  const topImageRef = useRef(null);
  const bottomImageRef = useRef(null);
  const leftImageRef = useRef(null);
  const rightImageRef = useRef(null);

  useEffect(() => {
    gsap.to(topImageRef.current, {
      y: -20,
      rotation: -10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(bottomImageRef.current, {
      y: 20,
      rotation: 10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.5,
    });

    gsap.to(leftImageRef.current, {
      x: -20,
      y: 20,
      rotation: 10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.3,
    });

    gsap.to(rightImageRef.current, {
      x: 20,
      y: -20,
      rotation: -10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.7,
    });
  }, []);

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 container">
          <div className="flex items-end justify-center">
            <Image
              src="/images/optimized/about/hero.png"
              alt="hero"
              width={654}
              height={630}
              className="hidden lg:flex"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div>
              <p className={"pb-5 font-[600] leading-4 text-xs " + poppinsfont}>
                <span className="bg-[#EFF3FF] px-3 py-2 leading-4 rounded-md">
                  <span className="text-[#577DC5]">About us</span>
                </span>
              </p>
            </div>
            <h1
              className={
                "font-[700] text-[22px] sm:text-4xl lg:text-5xl sm:leading-[44px] md:leading-[120%] text-[#2F2F2F] pb-2 sm:pb-4 " +
                montserratfont
              }
            >
              Redefining Digital Standards, One Click at a Time
            </h1>
            <p
              className={
                "font-[500] text-sm sm:text-base lg:text-lg leading-6 sm:leading-[150%] text-[#2F2F2F] max-w-[630px] pb-6 " +
                dmsansfont
              }
            >
              Discover exciting career paths with Nest Nepal, where innovation
              meets excellence in the ever-evolving world of digital business
              solutions. From startups to enterprises, we empower growth with
              reliable, future-ready digital solutions.
            </p>
            <div className="flex flex-col sm:flex-row mt-3 gap-3 sm:gap-6">
              {/* <Link
                href="#values"
                className={
                  "bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-white text-center lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Learn More
              </Link> */}
              <Button
                href="#values"
                className="bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-white"
              >
                Learn More
              </Button>
              {/* <button
                onClick={() => setIsModalOpen(true)}
                className={
                  "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center justify-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap px-6 py-3 rounded-md border border-black " +
                  dmsansfont
                }
              >
                Get a quotation
                <span className="">
                  <MoveUpRight size={14} />
                </span>
              </button> */}
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="outline"
                className=""
              >
                Get a quotation
              </Button>
            </div>
          </div>
        </div>
        <div
          className="absolute -top-10 left-1/2 transform -translate-x-1/2"
          ref={topImageRef}
        >
          <Image
            src="/images/optimized/about/aboutt.png"
            width={93}
            height={93}
            alt=""
            className="hidden 2xl:block"
          />
        </div>
        <div
          className="absolute -bottom-24 right-36 transform -translate-x-1/2 -z-[1]"
          ref={bottomImageRef}
        >
          <Image
            src="/images/optimized/about/aboutb.png"
            width={150}
            height={93}
            alt=""
            className="hidden 2xl:block"
          />
        </div>
        <div className="absolute top-32 left-0 transform" ref={leftImageRef}>
          <Image
            src="/images/optimized/about/aboutl.png"
            width={93}
            height={93}
            alt=""
            className="hidden 2xl:block"
          />
        </div>
        <div className="absolute top-32 right-0 transform" ref={rightImageRef}>
          <Image
            src="/images/optimized/about/aboutr.png"
            width={93}
            height={93}
            alt=""
            className="hidden 2xl:block"
          />
        </div>
      </div>
    </>
  );
};

export default NextHero;
