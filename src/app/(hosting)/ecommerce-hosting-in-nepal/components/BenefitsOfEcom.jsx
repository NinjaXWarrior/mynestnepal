import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function BenefitsOfEcom() {
  return (
    <>
      <section class="px-4 lg:px-16 mb-20">
        <div class="container mx-auto">
          <p
            class={
              "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
            id="features"
          >
            Benefits of Ecommerce Hosting
          </p>

          <ul class="grid sm:grid-cols-2 md:grid-cols-3 gap-12 text-lg font-light lg:px-8">
            <li>Scalability</li>
            <li>High uptime and reliability</li>
            <li>Secure payment processing</li>
            <li>Built-in inventory management</li>
            <li>Mobile-responsive design</li>
            <li>SEO-friendly features</li>
            <li>Integration with popular ecommerce platforms</li>
            <li>Dedicated customer support</li>
            <li>Quick loading times</li>
            <li>Customization options for branding</li>
            <li>Analytics and reporting tools</li>
            <li>Easy product management</li>
          </ul>
        </div>
      </section>
    </>
  );
}

export default BenefitsOfEcom;
