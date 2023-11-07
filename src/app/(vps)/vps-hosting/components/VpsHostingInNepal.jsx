import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function VpsHostingInNepal() {
  return (
    <section class="px-4 lg:px-16 py-10 container mx-auto">
      <div class="grid lg:grid-cols-2 gap-16 md:gap-8 items-center">
        <div>
          <p class="mb-4 tracking-wider text-sm">VPS Hosting In Nepal</p>

          <p
            class={
              "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            What is VPS Hosting?
          </p>

          <p class="mb-8 md:text-xl leading-[26px] md:leading-[36px]">
            A Private Hosting Server Working in a virtualized environment where
            you're provided with Full Root Access, Flexibility, Increased
            Performance and Scalability.
          </p>

          <Link href="#plans">
            <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
              Get Started
            </button>
          </Link>
        </div>

        <div>
          <img
            src="/images/Nest/12.png"
            alt="Get the best VPS Hosting in Nepal from Nest Nepal"
            class="ml-auto 2xl:mx-auto"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default VpsHostingInNepal;
