import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Benefits() {
  return (
    <section class="px-4 lg:px-16 py-20" id="features">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Benefits of Nepal Based VPS Hosting
        </p>

        <ul class="grid sm:grid-cols-2 md:grid-cols-3 gap-12 text-lg font-light lg:px-8">
          <li>Reduced Latency</li>
          <li>Enhanced Performance</li>
          <li>Improved SEO</li>
          <li>Data Privacy and Security</li>
          <li>Better Support</li>
          <li>Regulatory Compliance</li>
          <li>Network Stability</li>
          <li>Cultural Sensitivity</li>
          <li>Local SEO</li>
          <li>Faster Updates and Maintenance</li>
          <li>Lower Network Costs</li>
          <li>Improved Accessibility</li>
        </ul>
      </div>
    </section>
  );
}

export default Benefits;
