import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function ChooseAnyName() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#e3f6fe]">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-20 lg:gap-28 items-center">
          <div>
            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Choose any name, It's upon you...
            </p>

            <p class="mb-8 leading-relaxed md:text-xl">
              Choose any name, It's upon you... Our LiteSpeed Servers provides
              Proper caching to your WordPress site to maintain the Performance
              & Speed while maintaining resource usage low.
            </p>

            <Link href="/wordpress-hosting-in-nepal">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>

          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9adfface-5288-48e4-eb0c-29fdadf05a00/public"
              alt="site speed wordpress"
              loading="lazy"
              class="mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChooseAnyName;
