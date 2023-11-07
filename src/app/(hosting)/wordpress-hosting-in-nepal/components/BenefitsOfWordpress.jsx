import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function BenefitsOfWordpress() {
  return (
    <section class="px-4 lg:px-16">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
          id="features"
        >
          Benefits of WordPress Cloud Hosting
        </p>

        <ul class="grid sm:grid-cols-2 md:grid-cols-3 gap-12 text-lg font-light lg:px-8 text-center">
          <li>99.99% SLA Guaranteed</li>
          <li>Cloud Based Server</li>
          <li>Business Email with DA</li>
          <li>Automatic WordPress (WP) Updates</li>
          <li>Scalability</li>
          <li>250% Improved Performance</li>
          <li>LiteSpeed Web Server</li>
          <li>Uninterrupted Support</li>
          <li>Daily Automated Backups</li>
          <li>Latest PHP Version Support</li>
          <li>Free SSL Certificates</li>
          <li>24/7 Network Security</li>
        </ul>
      </div>
    </section>
  );
}

export default BenefitsOfWordpress;
