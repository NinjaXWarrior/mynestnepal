import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function AndMore() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#deebf9]">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          What's More with Nest Nepal Python Cloud Solution?
        </p>

        <div class="grid md:grid-cols-4 gap-4 2xl:gap-8">
          <div>
            <h2 class="capitalize text-lg font-semibold">
              Flexible Deployment Options
            </h2>
            <p class="leading-relaxed mt-5">
              Choose from public, private, or hybrid cloud deployment models to
              fit your specific needs.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg font-semibold">
              Improved Collaboration
            </h2>
            <p class="leading-relaxed mt-5">
              Enable remote teams to work together seamlessly, with access to
              the same tools and data.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg font-semibold">
              Enhanced Business Agility
            </h2>
            <p class="leading-relaxed mt-5">
              Quickly respond to changing market conditions and seize new
              opportunities.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg font-semibold">
              Built-in Disaster Recovery
            </h2>
            <p class="leading-relaxed mt-5">
              Automated backup and recovery options ensure business continuity
              in case of outages or disasters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AndMore;
