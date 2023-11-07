import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function WhatDoYoutGet() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#f4f8fc]">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#242424] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          So, What do you Get ?
        </p>

        <div class="md:px-28 grid sm:grid-cols-2 gap-8 md:gap-16 text-[#212529] text-xl">
          <div>
            Simple Domain Setup. No Skills Required for Registration & Setup
          </div>
          <div>Default Set Nameservers for Easy Parking & DNS Management.</div>
          <div>
            Quick & Easy Management Portal for easy & peasy management of your
            Domains.
          </div>
          <div>No Extra hassle on Renewals, Simple and easy Billing.</div>
        </div>
      </div>
    </section>
  );
}

export default WhatDoYoutGet;
