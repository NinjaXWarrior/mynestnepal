import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function InOurHands() {
  return (
    <section class="px-4 lg:px-16 py-20 container mx-auto">
      <div class="flex flex-wrap container md:4/4 mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-4 text-sm tracking-wider">PERFORMACE IS KEY</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Now, Tomcat Hosting that's better and faster.
            </p>

            <p class="mb-8 md:text-xl">
              Experience faster Tomcat hosting with us. Our hosting plans offer
              options for every need. From shared hosting to dedicated servers,
              we have the solution. Enjoy exceptional performance, reliability,
              and scalability for your Tomcat applications.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/cfc746ad-231b-406e-394f-d004e9638400/public"
              alt="best nepali hosting"
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default InOurHands;
