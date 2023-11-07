import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Gamers() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 md:gap-28">
          <div>
            <img
              src="/images/Nest/11.png"
              alt="gamers"
              class="mx-auto"
              loading="lazy"
            />
          </div>

          <div class="h-full flex justify-center flex-col">
            <p class="mb-4 tracking-wider text-sm">Gamers</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Game Server with Lowest Latency isn't a Dream.
            </p>

            <p class="mb-8 md:text-xl leading-[26px] md:leading-[36px] text-[#1d2a3b]">
              If you're a Gamer Planning to Game in your Own Server then Nepal
              Based Server would be the Perfect Choice. We guarantee you the
              average latency of 5ms.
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

export default Gamers;
