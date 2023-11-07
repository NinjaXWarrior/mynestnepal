import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="px-4 lg:px-16 pt-16 pb-16 lg:pb-0 bg-[#FFEAA7] text-[#111111]">
      <div class="container mx-auto">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-20 relative pb-9">
          <div>
            <div class="uppercase font-bold text-[15] tracking-wider">
              <h1 style={{ margin: "0;" }}>Django Hosting in Nepal</h1>| Managed
              Django Host - Nest Nepal
            </div>

            <p
              class={
                "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                sourceserifprofont
              }
            >
              Unleash the Power of Django Hosting for Your Business
            </p>
            <p class="font-bold text-2xl font-['source_serif_pro']">
              As Low as <br />
              <span class="text-4xl">Rs. 150/</span>mo
            </p>
            <Link href="#plans">
              <button class="px-8 py-4 text-lg capitalize font-medium g-[#63C9FA] bg-[#111111] hover:bg-[#111111] text-[#ffffff] transition ease-in-out duration-300 my-5">
                host your site
              </button>
            </Link>
            <ul class="list-disc pl-4">
              <li>Get blazing fast performance</li>
              <li>Witness the power of cloud</li>
              <li>99.99% uptime guarantee</li>
              <li>100% support guarantee</li>
            </ul>
          </div>
          <div class="hidden items-center lg:flex justify-center">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b2972271-a3e4-4ada-ac76-2c853dd64800/public"
              alt="hero"
              width="380px"
              class="absolute"
            />
          </div>
          <div class="text-black">
            <div class="hidden lg:block"></div>
            <div class="bg-white rounded p-4 md:p-8">
              <p class="text-lg font-medium">
                Pros of Python Hosting from Nest Nepal:
              </p>
              <ul class="list-disc pl-8 mt-4 space-y-3">
                <li>
                  <span class="underline">Scalability</span>: Easily adjust to
                  changing business needs with on-demand resources.
                </li>
                <li>
                  <span class="underline">Cost-efficiency</span>: Lower costs
                  compared to traditional on-premise hosting solutions.
                </li>
                <li>
                  <span class="underline">Reliability</span>: High uptime and
                  improved disaster recovery options.
                </li>
                <li>
                  <span class="underline">Accessibility</span>: Access your data
                  and applications from anywhere with an internet connection.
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
