import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="bg-[#9ee0f6]">
      <div class="container mx-auto px-4 lg:px-8 py-16 text-[#242424] lg:bg-[url('https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/be0ca760-ca0d-453d-000a-eda0f299e700/public')] bg-right bg-no-repeat bg-cover">
        <div class="grid lg:grid-cols-2 items-center">
          <div>
            <p
              class={
                "font-black text-3xl md:text-5xl leading-[36px] md:leading-[60px] " +
                sourceserifprofont
              }
            >
              Best Web Hosting Company in Nepal
            </p>

            <p class="mt-5 leading-relaxed">
              Nest Nepal has been the best web hosting company in Nepal for
              Developers & Webmasters. We at Nest Nepal provide hosting
              solutions from Shared Hosting to VPS & Dedicated Servers.
            </p>

            <div class="grid sm:grid-cols-2 gap-8 mb-10 mt-8 capitalize">
              <div>
                <p class="font-semibold text-lg mb-4">website hosting</p>
                <div class="text-sm font-medium">
                  <p>shared hosting</p>
                  <p>wordPress hosting</p>
                </div>
              </div>
              <div>
                <p class="font-semibold text-lg mb-4">unmanaged hosting</p>
                <div class="text-sm font-medium">
                  <p>VPS hosting</p>
                  <p>nepal based VPS hosting</p>
                </div>
              </div>
            </div>

            <Link
              href="#plans"
              class="sm:text-lg capitalize px-12 py-3 bg-[#242424] rounded text-white"
            >
              get started
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
