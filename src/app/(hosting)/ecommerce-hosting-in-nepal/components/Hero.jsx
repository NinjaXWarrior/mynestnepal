import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="px-4 lg:px-16 pt-16 lg:pb-0 flex flex-col grow-0 justify-center items-center bg-[#3166C2] text-[#ffffff]">
      <div class="container mx-auto">
        <div class="grid md:grid-cols-3 lg:grid-cols-3 gap-20 relative pb-9">
          <div>
            <h1 class="uppercase font-bold text-[15] tracking-wider">
              eCommerce Hosting in Nepal
            </h1>
            <p
              class={
                "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                sourceserifprofont
              }
            >
              Managed & Optimized For Your Online Store
            </p>
            <p class="font-bold text-2xl font-['source_serif_pro']">
              As Low as <br />
              <span class="text-4xl">Rs. 1,099/</span>mo
            </p>
            <Link href="#plans">
              <button class=" py-3 text-lg capitalize font-medium g-[#63C9FA] bg-[#63C9FA] hover:bg-[#ffffff] text-[#2F59AF] transition ease-in-out duration-300 my-5 px-2">
                host your site
              </button>
            </Link>
            <ul class="list-disc pl-4">
              <li>Peace of mind</li>
              <li>Increased security</li>
              <li>Improved performance</li>
              <li>Reduced costs</li>
            </ul>
          </div>
          <div class="hidden lg:block mb-auto">
            <img
              src="/images/other/ecom-hero-bg.png"
              alt="Buy eCommerce hosting with nest nepal for your online ecommerce store"
              width="350px"
              class="absolute bottom-0"
            />
          </div>
          <div class="text-black">
            <div class="hidden lg:block"></div>
            <div class="bg-white rounded p-4 md:p-8">
              <p class="text-lg font-medium">
                Pros of Manage eCommerce Hosting from Nest Nepal:
              </p>
              <ul class="list-disc pl-8 mt-4 space-y-3">
                <li>
                  <span class="underline">Peace of mind</span>: Nest Nepal take
                  care of all the technical aspects of running your website, so
                  you can focus on your business.
                </li>
                <li>
                  <span class="underline">Increased security</span>: Nest Nepal
                  have a team of security experts who are constantly monitoring
                  your website for threats.
                </li>
                <li>
                  <span class="underline">Improved performance</span>: Nest
                  Nepal use high-performance servers to ensure that your website
                  loads quickly and smoothly.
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
