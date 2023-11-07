import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function WhatMakesNestNepal() {
  return (
    <section class="container mx-auto px-4 lg:px-16 py-20 text-[#242424]">
      <p
        class={
          "font-black text-4xl md:text-5xl mb-12 md:text-center leading-[42px] md:leading-[72px] " +
          sourceserifprofont
        }
      >
        What makes Nest Nepal the #1 Choice for you?
      </p>

      <div class="grid md:grid-cols-3 gap-8 md:gap-4 2xl:gap-8">
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/fa7efae1-743c-40f8-cc6b-43cded3fc200/public"
            alt="support"
            loading="lazy"
            class="w-[200px] mb-4"
          />
          <h2 class="capitalize font-semibold">Premium Support</h2>
          <p class="text-sm leading-relaxed my-5">
            Nest Nepal is always known for its Exceptional Support Experience.
            We've helped thousand Websites in Nepal to launch. 🚀
          </p>
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/6a7ebe88-3d6f-45ce-be98-364aee604400/public"
            alt="scalability"
            loading="lazy"
            class="w-[200px] mb-4"
          />
          <h2 class="capitalize font-semibold">
            The Scalability & Flexibility
          </h2>
          <p class="text-sm leading-relaxed my-5">
            Whether you grow your visitors by 2 million in One Night. Scaling &
            Upgrading is 1-Click. Encounter any problems ? Our 24/7 Support team
            is Right here to assist.
          </p>
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/077fa523-2974-4c17-0200-a39194ca7400/public"
            alt="sla"
            loading="lazy"
            class="w-[200px] mb-4"
          />
          <h2 class="capitalize font-semibold">99% SLA Guaranteed</h2>
          <p class="text-sm leading-relaxed my-5">
            We provide the Highest Uptime and Guarantee a Minimum Uptime of 99%
            p.m. If the SLA is even down by 0.01%, We refund you instantly. "Now
            Questions Asked"!
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhatMakesNestNepal;
