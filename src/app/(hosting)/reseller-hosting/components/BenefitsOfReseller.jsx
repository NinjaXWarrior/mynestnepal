import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function BenefitsOfReseller() {
  return (
    <section class="px-4 lg:px-16 mb-20" id="features">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Benefits of Reseller Hosting
        </p>

        <ul class="grid sm:grid-cols-2 md:grid-cols-3 gap-12 text-lg font-light lg:px-8 ">
          <li>Ability to generate revenue</li>
          <li>Flexibility to create and manage multiple hosting accounts</li>
          <li>Customizable hosting plans</li>
          <li>White-label hosting</li>
          <li>Increased control and autonomy</li>
          <li>No infrastructure or hardware maintenance</li>
          <li>Technical support from the parent hosting provider</li>
          <li>Scalability to accommodate growth</li>
          <li>Opportunity to establish your hosting brand</li>
          <li>Access to hosting management tools</li>
          <li>Cost-effective for hosting multiple websites</li>
          <li>Ability to offer value-added services</li>
        </ul>
      </div>
    </section>
  );
}

export default BenefitsOfReseller;
