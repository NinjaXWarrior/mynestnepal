"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import gsap from "gsap";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("google-partner");

    const topImageRef = useRef(null);
    const bottomImageRef = useRef(null);
    const leftImageRef = useRef(null);
    const rightImageRef = useRef(null);
    const toprightRef = useRef(null);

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

      gsap.to(toprightRef.current, {
        y: 20,
        // rotation: -10,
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
        // x: 20,
        y: -20,
        // rotation: -10,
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
      <div className="relative py-12">
        <div className="hidden 2xl:flex">
          <div className="absolute left-[25%] top-8" ref={topImageRef}>
            <Image
              src="/images/optimized/google-partner/circle.png"
              width={200}
              height={152}
              alt="circle"
            />
          </div>
          <div className="absolute left-0 top-8" ref={leftImageRef}>
            <Image
              src="/images/optimized/google-partner/zigzag.png"
              width={64}
              height={64}
              alt="b"
            />
          </div>
          <div className="absolute left-0 bottom-8" ref={rightImageRef}>
            <Image
              src="/images/optimized/google-partner/square.png"
              width={110}
              height={182}
              alt="c"
            />
          </div>
          <div className="absolute bottom-8 left-[25%]" ref={bottomImageRef}>
            <Image
              src="/images/optimized/google-partner/triangle.png"
              width={73}
              height={96}
              alt="d"
            />
          </div>
          <div className="absolute top-0 right-0" ref={toprightRef}>
            <Image
              src="/images/optimized/google-partner/green.png"
              width={200}
              height={150}
              alt="d"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 container z-[2] relative">
          <div className="flex flex-col justify-center">
            <div>
              <h1
                className={
                  "font-[800] text-[22px] sm:text-3xl md:text-4xl lg:text-[50px] lg:leading-[52px] text-[#0B0D0F] pb-3 sm:pb-6 " +
                  montserratfont
                }
              >
                Google Partner in Nepal- Migrate, Secure & Scale
              </h1>
              <p
                className={
                  "font-[400] text-sm sm:text-lg leading-6 sm:leading-7 text-[#404040] max-w-2xl pb-6 " +
                  dmsansfont
                }
              >
                We are your trusted Google Cloud Partner in Nepal, dedicated to
                helping businesses. Whether it’s setting up Google Workspace,
                managing cloud hosting, or guiding your GCP journey, we make it
                simple and reliable.
              </p>
            </div>
            <div
              className={
                "flex flex-col sm:flex-row text-center gap-4 font-[600] text-base " +
                dmsansfont
              }
            >
              {/* <Link
                href="#whynest"
                className="px-8 py-3 font-[500] text-[14.5px] bg-[#2C77F4] text-white rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out"
              >
                Learn More
              </Link> */}
              <Button href="#whynest" className="bg-[#2C77F4] text-white">
                Learn More
              </Button>
              {/* <button
                onClick={() => setIsModalOpen(true)}
                className=" flex items-center gap-4 px-8 py-3 font-[500] text-[14.5px] justify-center border border-[#EBEBEB] text-[#242424] rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out"
              >
                Get a quotation
                <span className="">
                  <MoveUpRight size={14} />
                </span>
              </button> */}
              <Button
                variant="outline"
                onClick={() => setIsModalOpen(true)}
                className=""
              >
                Get a quotation
              </Button>
            </div>
          </div>
          <div className="hidden lg:flex">
            <Image
              src="/images/optimized/google-partner/googleheronew.png"
              height={721}
              width={1003}
              alt="GPR"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
