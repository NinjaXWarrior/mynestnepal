import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function CountTheAdvantages() {
  return (
    <section class="px-4 lg:px-8 py-20 bg-[#447bbc] text-white">
      <div class="container mx-auto">
        <p
          class={
            "md:text-center font-black text-4xl md:text-6xl mb-12 " +
            sourceserifprofont
          }
        >
          Count the Advantages, More than you see.
        </p>

        <div class="grid md:grid-cols-3 gap-8">
          <div>
            <h2 class="text-2xl font-bold mt-5 mb-4">Root Access</h2>
            <p>
              You get full root access with SSH keys for total control as well
              as command line for flexibility and power.
            </p>
          </div>
          <div>
            <h2 class="text-2xl font-bold mt-5 mb-4">Security</h2>
            <p>
              Enjoy ‘round-the-clock network monitoring with advanced DDoS
              protection along a Free Dedicated IP
            </p>
          </div>
          <div>
            <h2 class="text-2xl font-bold mt-5 mb-4">
              Easy admin/unlimited accounts
            </h2>
            <p>
              Create unlimited hosting accounts with optional cPanel/WHM +
              Installatron or Plesk Obsidian Web Host Edition
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CountTheAdvantages;
