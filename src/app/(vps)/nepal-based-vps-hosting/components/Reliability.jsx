import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Reliability() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 md:gap-8 items-center">
          <div>
            <p class="mb-4 tracking-wider text-sm">Reliability</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Why Nepal Based VPS Hosting ?
            </p>

            <p class="mb-8 md:text-xl leading-[26px] md:leading-[36px]">
              With this VPS Hosting, You get to host your Data near your home.
              With it, You get the Lowest Latency, Highest Speed and a Better
              SEO. You get all the Scalability, Reliability and Security with
              Nest Nepal's Nepal Based VPS Hosting.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>

          <div>
            <img
              src="/images/Nest/16.png"
              alt="VPS Hosting in Nepal"
              class="ml-auto 2xl:mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Reliability;
