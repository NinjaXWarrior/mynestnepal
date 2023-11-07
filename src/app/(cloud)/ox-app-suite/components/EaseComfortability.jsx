import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function EaseComfortability() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="mx-auto container">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28">
          <div class="mx-auto">
            <img
              src="/images/Nest/10.png"
              alt="ease and comfort"
              loading="lazy"
            />
          </div>

          <div class="flex flex-col justify-center">
            <p class="mb-4 uppercase tracking-widest">ease & comfortability</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Email on your Domain
            </p>

            <p class="mb-8 md:text-xl md:leading-relaxed">
              Take your email experience to new heights with Ox App Suite.
              Seamlessly manage your inbox, enhance collaboration, and enjoy
              advanced security features. Explore the power of Ox App Suite for
              effortless communication and productivity. Upgrade your email game
              now.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Set it Up
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EaseComfortability;
