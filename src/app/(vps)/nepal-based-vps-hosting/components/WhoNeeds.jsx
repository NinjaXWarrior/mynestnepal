import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function WhoNeeds() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <p
          class={
            "md:text-center font-black text-4xl md:text-6xl text-[#242424] leading-[42px] md:leading-[72px] mb-16 " +
            sourceserifprofont
          }
        >
          Who Needs Best VPS Hosting in Nepal ?
        </p>

        <div class="grid lg:grid-cols-2 gap-16 md:gap-28">
          <div>
            <img
              src="/images/Nest/9.png"
              alt="Speed your eCommerce Stores with us"
              class="mx-auto"
              loading="lazy"
            />
          </div>

          <div class="h-full flex flex-col justify-center">
            <p class="mb-4 tracking-wider text-sm">
              Speed Your eCommerce Stores with us
            </p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Big or Small, We understand it's your Passion.
            </p>

            <p class="mb-8 md:text-xl leading-[26px] md:leading-[36px] text-[#1d2a3b]">
              For ecommerce stores, this flexibility & Speed is a must, as it
              allows you to cope with traffic spikes and increased pressure
              caused by payment processing and other sensitive actions.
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

export default WhoNeeds;
