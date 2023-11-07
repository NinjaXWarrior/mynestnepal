import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="px-4 py-12 lg:px-16 pb-8 items-center bg-[#3166C2] text-[#ffffff] relative">
      <div class="container mx-auto">
        <div class="grid md:grid-cols-3 gap-10">
          <div>
            <div class="uppercase font-bold text-[15] tracking-wider">
              Best Affordable{" "}
              <h1 style={{ margin: "0" }}>VPS Hosting in Nepal</h1>
            </div>
            <p
              class={
                "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                sourceserifprofont
              }
            >
              The Performance you've ever Wanted & The Price you'll never get
            </p>
            <p class="font-bold text-2xl font-['source_serif_pro']">
              As Low as <br />
              <span class="text-4xl">Rs.999/</span>mo
            </p>
            <Link href="#plans">
              <button class=" py-2 px-5 text-lg capitalize font-medium g-[#63C9FA] bg-[#63C9FA] hover:bg-[#ffffff] text-[#2F59AF] transition ease-in-out duration-300 my-5">
                Get VPS Now
              </button>
            </Link>
            <ul class="list-disc pl-4">
              <li>Cost Effective</li>
              <li>Scalability</li>
              <li>Increased Performance</li>
              <li>Enhanced Security</li>
            </ul>
          </div>
          <div class="hidden lg:block mb-auto">
            <img
              src="/images/other/vps-hero-bg.png"
              alt="Nest Nepal brings the best VPS Hosting in Nepal"
              width="600px"
              class="absolute bottom-0 hero-img"
            />
          </div>
          <div class="text-black my-auto">
            <div class="hidden lg:block"></div>
            <div class="bg-white rounded px-3 py-3">
              <p class="text-lg font-medium">
                Pros of VPS Hosting from Nest Nepal:
              </p>
              <ul class="list-disc pl-8 mt-4 space-y-3">
                <li>
                  <span class="underline">Customization</span>: VPS hosting
                  allows for greater customization options, giving you the
                  flexibility to install and configure software, scripts, and
                  applications that are specific to your needs.
                </li>
                <li>
                  <span class="underline">Dedicated IP Address</span>: VPS
                  hosting typically includes a dedicated IP address, which can
                  be beneficial for certain applications such as running an
                  eCommerce store, setting up an SSL certificate, or improving
                  email deliverability.
                </li>
                <li>
                  <span class="underline">Support </span>: VPS hosting providers
                  often offer technical support to assist you with any
                  server-related issues or questions you may have.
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
