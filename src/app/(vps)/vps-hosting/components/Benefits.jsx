import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Benefits() {
  return (
    <section class="px-4 lg:px-16 pt-20 pb-10 container mx-auto" id="features">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Benefits of VPS Hosting
        </p>

        <ul class="grid sm:grid-cols-2 md:grid-cols-3 gap-12 text-lg font-light lg:px-8">
          <li>Cost-effective</li>
          <li>Scalability</li>
          <li>Increased performance</li>
          <li>Enhanced security</li>
          <li>Root access</li>
          <li>Reliability</li>
          <li>Customization</li>
          <li>Dedicated IP address</li>
          <li>Backup and restore features</li>
          <li>Technical support</li>
          <li>Isolation from other users</li>
          <li>Greater control over server resources</li>
        </ul>
      </div>
    </section>
  );
}

export default Benefits;
