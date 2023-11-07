import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="px-4 pt-8 lg:px-16 pb-8 items-center bg-[#3166C2] text-[#ffffff] relative">
      <div class="container mx-auto">
        <div class="grid md:grid-cols-3 gap-10">
          <div>
            <h1 class="uppercase font-bold text-[15] tracking-wider">
              Reseller Hosting
            </h1>
            <p
              class={
                "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                sourceserifprofont
              }
            >
              Your Brand, Your Margin!
            </p>
            <p class="font-bold text-2xl font-['source_serif_pro']">
              As Low as <br />
              <span class="text-4xl">Rs. 1,499/</span>mo
            </p>
            <Link href="#plans">
              <button class="px-8 py-4 text-lg capitalize font-medium g-[#63C9FA] bg-[#63C9FA] hover:bg-[#ffffff] text-[#2F59AF] transition ease-in-out duration-300 my-5">
                Check Plans
              </button>
            </Link>
            <ul class="list-disc pl-4">
              <li>Additional Revenue Stream</li>
              <li>Cost-Effective Solution</li>
              <li>Technical Support and Maintenance</li>
              <li>Scalability and Flexibility</li>
              <li>Low initial investment</li>
              <li>Easy setup and management</li>
              <li>Expand service offerings</li>
            </ul>
          </div>
          <div class="hidden lg:block mb-auto">
            <img
              src="/images/hero/4.png"
              alt="hero"
              width="400px"
              class="absolute bottom-0 hero-img"
            />
          </div>
          <div class="text-black my-auto">
            <div class="hidden lg:block"></div>
            <div class="bg-white rounded px-3 py-3">
              <p class="text-lg font-medium">
                Pros of Reseller Hosting from Nest Nepal:
              </p>
              <ul class="list-disc pl-8 mt-4 space-y-3">
                <li>
                  <span class="underline">Branding opportunities</span>:
                  Establish and promote your own hosting brand identity.
                </li>
                <li>
                  <span class="underline">Control over resources</span>:
                  Allocate and manage server resources for clients.
                </li>
                <li>
                  <span class="underline">White-label option</span>: Resell
                  hosting services under your own brand name.
                </li>
                <li>
                  <span class="underline">Customer support</span>: Access
                  reliable technical support from the hosting provider.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
