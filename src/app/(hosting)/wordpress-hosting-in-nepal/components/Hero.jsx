import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="px-4 lg:px-16 pt-16 pb-16 lg:pb-0 bg-[#3166C2] text-[#ffffff]">
      <div class="container mx-auto md:4/4">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-20 relative pb-9">
          <div>
            <span>
              <p class="uppercase font-bold text-[15] tracking-wider">
                Premium{" "}
              </p>
              <h1 class="uppercase font-bold text-[15] tracking-wider">
                WordPress Hosting In Nepal
              </h1>
            </span>
            <p
              class={
                "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                sourceserifprofont
              }
            >
              WordPress Hosting in Nepal is Simple & Easy.
            </p>
            <p class="font-bold text-2xl font-['source_serif_pro']">
              As Low as <br />
              <span class="text-4xl">Rs. 2,499/</span>yr
            </p>
            <Link href="#plans">
              <button class="py-3 text-lg capitalize font-medium g-[#63C9FA] bg-[#63C9FA] hover:bg-[#ffffff] text-[#2F59AF] transition ease-in-out duration-300 my-5 px-2">
                host your site
              </button>
            </Link>
            <ul class="list-disc pl-4">
              <li>Recommended by WordPress.org</li>
              <li>Witness the power of WordPress Cloud</li>
              <li>99.99% uptime guarantee</li>
              <li>100% support guarantee</li>
            </ul>
          </div>
          <div class="hidden lg:block mb-auto">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/80d02bd1-cb93-43d5-64ef-95b2a80f5d00/public"
              alt="hero"
              width="400px"
              class="absolute bottom-0"
            />
          </div>
          <div class="text-black flex items-center">
            <div class="hidden lg:block"></div>
            <div class="bg-white rounded p-4 md:p-8">
              <p class="text-lg font-medium">
                How is WordPress Hosting Different than cPanel ?
              </p>
              <ul class="list-disc pl-8 mt-4 space-y-3">
                <li>
                  WordPress Hosting is offered in DirectAdmin making it easiers
                  for new users to navigate and use.
                </li>
                <li>DirectAdmin is found to be 250% faster in performance.</li>
                <li>
                  PHP Settings are adjusted to provide Optimal Performance for
                  WordPress.
                </li>
                <li>Based on Cloud Platform, WP Hosting is Highly Scalable.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
