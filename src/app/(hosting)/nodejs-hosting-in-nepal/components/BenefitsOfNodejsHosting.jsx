import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function BenefitsOfNodejsHosting() {
  return (
    <section class="px-4 lg:px-16 py-20" id="features">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Benefits of Nodejs Hosting in Nepal
        </p>

        <ul class="grid sm:grid-cols-2 md:grid-cols-3 gap-12 text-lg font-light lg:px-8">
          <li>Scalable resources</li>
          <li>Improved performance and reliability</li>
          <li>Increased security measures</li>
          <li>Lower costs</li>
          <li>Access from anywhere</li>
          <li>High uptime</li>
          <li>Disaster recovery options</li>
          <li>Fully managed services</li>
          <li>24/7 support</li>
          <li>Focus on growing business</li>
          <li>Automated software updates</li>
          <li>Environmentally friendly solution</li>
        </ul>
      </div>
    </section>
  );
}

export default BenefitsOfNodejsHosting;
