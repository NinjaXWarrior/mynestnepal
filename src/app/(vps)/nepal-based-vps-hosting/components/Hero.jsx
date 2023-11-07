import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <>
      <section class="px-4 pt-8 lg:px-16 pb-8 items-center bg-[#3166C2] text-[#ffffff] relative">
        <div class="container mx-auto">
          <div class="grid md:grid-cols-3 gap-10">
            <div>
              <h1 class="uppercase font-bold text-[15] tracking-wider">
                Nepal Based VPS Hosting
              </h1>
              <p
                class={
                  "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                  sourceserifprofont
                }
              >
                Get VPS whose Hardware is located in Nepal
              </p>
              <p class="font-bold text-2xl font-['source_serif_pro']">
                As Low as <br />
                <span class="text-4xl">Rs. 1,399/</span>mo
              </p>
              <Link href="#plans">
                <button class=" py-2 px-5 text-lg capitalize font-medium g-[#63C9FA] bg-[#63C9FA] hover:bg-[#ffffff] text-[#2F59AF] transition ease-in-out duration-300 my-5">
                  Get VPS Now
                </button>
              </Link>
              <ul class="list-disc pl-4">
                <li>Local Hardware Available</li>
                <li>Reduced Latency</li>
                <li>Enhanced Performance</li>
                <li>Improved SEO</li>
                <li>Regulatory Compliance</li>
                <li>Data Privacy and Security</li>
                <li>Network Stability</li>
              </ul>
            </div>
            <div class="hidden lg:block mb-auto">
              <img
                src="/images/nepal-vps/3.png"
                alt="hero"
                width="380px"
                class="absolute bottom-0 hero-img"
              />
            </div>
            <div class="text-black my-auto">
              <div class="hidden lg:block"></div>
              <div class="bg-white rounded px-3 py-3">
                <p class="text-lg font-medium">
                  Pros of Nepal Based VPS from Nest Nepal:
                </p>
                <ul class="list-disc pl-8 mt-4 space-y-3">
                  <li>
                    <span class="underline">Reduced Latency</span>: When your
                    VPS is in the same country as your users, the physical
                    distance between the server and the users is minimized.
                  </li>
                  <li>
                    <span class="underline">Enhanced Performance</span>: With
                    reduced latency, your website or application can perform
                    optimally, ensuring smooth and responsive interactions for
                    your users.
                  </li>
                  <li>
                    <span class="underline">Improved SEO</span>: Search engines,
                    like Google, take website loading speed into account when
                    ranking search results.
                  </li>
                  <li>
                    <span class="underline">Better Support</span>: When your VPS
                    is located in the same country, you may have easier access
                    to customer support from your hosting provider.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
