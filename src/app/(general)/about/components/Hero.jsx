"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { poppinsfont } from "@/components/font/poppins";

const Hero = () => {
  return (
    <>
      <section class="text-[#424B57] bg-gradient-to-r from-[#F0F0F0] to-[#F0F0F0] relative overflow-hidden">
        <div className="py-6">
          <div className="md:container grid grid-cols-1 xl:grid-cols-2 w-full items-center">
            <div className="flex flex-col items-start justify-center px-8 py-10">
              <h1
                class={
                  "uppercase text-[15] tracking-wider lg:text-left font-[500] " +
                  poppinsfont
                }
              >
                About Us
              </h1>
              <h2
                class={
                  "w-full mt-3 mb-3 font-[600] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic text-[#242424] max-w-[500px] " +
                  sourceserifprofont
                }
              >
                Shaping the Future of{" "}
                <span className="text-primaryBlue">Web Hosting</span> Solutions.
              </h2>
              <p
                class={
                  "mt-2 text-sm w-full lg:w-4/5 lg:text-left md:text-left leading-6 text-[#393939] " +
                  poppinsfont
                }
              >
                We aim to exceed expectations and ensure that our customers stay
                ahead in the digital landscape with cutting-edge hosting
                services.
              </p>

              <div className="flex mt-8">
                <Link
                  href="#about"
                  className={
                    "bg-transparent rounded-lg py-[12px] px-[16px] md:px-[24px] text-[#424B57] border-2 border-[#424B57] transition-all duration-200 ease-in-out hover:bg-[#424B57] hover:text-white font-[500] flex items-center justify-center " +
                    poppinsfont
                  }
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="xl:flex items-end justify-center hidden relative h-full">
              <Image
                src="/images/about/main.png"
                width={2000}
                height={2000}
                className="z-[1] absolute -bottom-10"
                alt="guy showing best hosting"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
