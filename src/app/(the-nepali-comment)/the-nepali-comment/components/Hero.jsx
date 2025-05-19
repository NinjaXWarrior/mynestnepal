"use client"
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";
import Modal from "@/components/reusables/Modal";
import { useEffect, useRef, useState } from "react";
import { dmsansfont } from "@/components/font/dmsans";
import { MoveUpRight } from "lucide-react";
import gsap from "gsap";

const Hero = () => {
     const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("cloud-hosting");

   const topImageRef = useRef(null);
      const bottomImageRef = useRef(null);
      const leftImageRef = useRef(null);
      const rightImageRef = useRef(null);

       useEffect(() => {
            gsap.to(topImageRef.current, {
              x: -20,
              // rotation: -10,
              duration: 2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
      
            gsap.to(bottomImageRef.current, {
              x: 20,
              duration: 2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 0.5,
            });
      
      
            gsap.to(leftImageRef.current, {
              x: -20,
              duration: 2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 0.5,
            });
      
            gsap.to(rightImageRef.current, {
              x: 20,
              duration: 2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 0.5,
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
      <section className="relative">
        <div className="absolute top-16" ref={topImageRef}>
          <Image
            src="/images/optimized/nepali-comments/leftcloud.png"
            alt="cloud"
            height={53}
            width={180}
            className=""
          />
        </div>
        <div className="absolute right-0 top-24" ref={bottomImageRef}>
          <Image
            src="/images/optimized/nepali-comments/rightcloud.png"
            alt="cloud"
            height={87}
            width={292}
            className=""
          />
        </div>
        <div className="absolute top-96 z-[-1]" ref={leftImageRef}>
          <Image
            src="/images/optimized/nepali-comments/bottomleft.png"
            alt="cloud"
            height={87}
            width={202}
            className=""
          />
        </div>
        <div className="absolute top-64 right-0 z-[-1]" ref={rightImageRef}>
          <Image
            src="/images/optimized/nepali-comments/bottomright.png"
            alt="cloud"
            height={30}
            width={230}
            className=""
          />
        </div>
        <div className="container">
          <div className="relative text-center pt-16">
            <div>
              <h1
                className={
                  "text-4xl lg:text-[40px] md:leading-[50px] font-[700] mb-4 text-[#303030] max-w-2xl mx-auto " +
                  montserratfont
                }
              >
                Glide Effortlessly With Nest Nepal's Business Solutions
              </h1>
              <p
                className={
                  "text-base my-6 text-[#222222] font-[400] max-w-3xl mx-auto " +
                  poppinsfont
                }
              >
                Grow your enterprise with our scalable hosting plans and
                software solutions, hand-crafted to uplift your business to the
                next level.
              </p>
              <div className="mt-3 gap-6 text-center flex items-center justify-center">
                <Link
                  href="#plans"
                  className={
                    "bg-[#303030] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Check Plans
                </Link>
                <div className="flex">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className={
                      "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
        </div>
        <div className="w-full bg-cover hidden xl:block">
          <Image
            src="/images/optimized/nepali-comments/herobg.png"
            alt="Hero Background"
            height={20000}
            width={20000}
            className="overflow-hidden"
          />
        </div>
        <div></div>
      </section>

    </>
  );
};

export default Hero;
