import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Scalability() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 md:gap-28">
          <div>
            <img
              src="/images/Nest/10.png"
              alt="scalability"
              class="mx-auto"
              loading="lazy"
            />
          </div>

          <div class="flex flex-col justify-center">
            <p class="mb-4 tracking-wider text-sm">Scalability</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Boost your Digital Business Potential With Nepal Based VPS Hosting
            </p>

            <p class="mb-8 md:text-xl leading-[26px] md:leading-[36px] text-[#1d2a3b]">
              As a client-first company, we strive to keep the prices affordable
              for all and help them achieve state of the art services and
              eventually level up their digital presence. Now unlock all the
              benefits of VPS Hosting in Nepal without paying hefty price tags.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Scalability;
