import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="px-4 lg:px-16 pt-16 pb-16 lg:pb-0 bg-[#3166C2] text-[#ffffff]">
      <div class="container mx-auto md:4/4">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 md:gap-20 gap-10 relative md:pb-9">
          <div>
            <h1 class="uppercase font-bold text-[15] tracking-wider">
              Ox App Suite in Nepal
            </h1>
            <p
              class={
                "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                sourceserifprofont
              }
            >
              Unlock the limitless potential of productivity
            </p>
            <p class="font-bold text-2xl font-['source_serif_pro']">
              As Low as <br />
              <span class="text-4xl">Rs. 299/</span>mo
            </p>
            <Link href="/web-hosting">
              <button class="px-8 py-4 text-lg capitalize font-medium g-[#63C9FA] bg-[#63C9FA] hover:bg-[#ffffff] text-[#2F59AF] transition ease-in-out duration-300 my-5">
                Check Plans
              </button>
            </Link>
            <ul class="list-disc pl-4">
              <li>Get a Business Email</li>
              <li>Online Storage Space</li>
              <li>Improved Team Collaboration</li>
              <li>Enhanced Data Security</li>
            </ul>
          </div>
          <div class="hidden lg:flex mb-auto ml-[-17rem] xl:ml-[-13rem] items-center jusity-center">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/936ddcd7-be60-4b4b-b5d7-24bc8d270f00/public"
              alt="hero"
              width=""
              class="absolute bottom-0 lg:w-[700px] md:w-[500px]"
            />
          </div>
          <div class="text-black mt-auto mb-auto">
            <div class="hidden lg:block"></div>
            <div class="bg-white rounded p-4 md:p-8">
              <p class="text-lg font-medium">
                Pros of getting Ox App Suite from Nest Nepal:
              </p>
              <ul class="list-disc pl-8 mt-4 space-y-3">
                <li>
                  <span class="underline">Affordable</span>: Get at a Cheaper
                  Rate
                </li>
                <li>
                  <span class="underline">Local VAT Billing</span>: Get a VAT
                  Bill & Pay in Local Currency
                </li>
                <li>
                  <span class="underline">Data Migration</span>: Migrate to Ox
                  App Suite with Cloud Expert
                </li>
                <li>
                  <span class="underline">Support</span>: Get the advantage of
                  Local Support
                </li>
                <li>
                  <span class="underline">All-in-One Convenience:</span>
                  Ox App Suite provides a comprehensive collection of integrated
                  applications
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
