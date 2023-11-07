import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function BestResellerHostingProvider() {
  return (
    <section class="px-4 lg:px-16 mb-10 py-20">
      <div class="container mx-auto md:4/4">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28">
          <div class="flex flex-col justify-center">
            <p class="tracking-wider mb-4 text-sm">
              The Best Reseller Hosting Provider
            </p>
            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[48px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Starting the Reselling business should be easy.
            </p>

            <p class="mb-8 md:text-xl leading-relaxed">
              Get all the premium tools from Nest Nepal and get your business
              online in a matter of no time. We can also help beginners to
              launch their first website without any burden.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>

          <div>
            <img
              src="/images/Nest/17.png"
              alt="The best reseller hosting provider in Nepal"
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default BestResellerHostingProvider;
