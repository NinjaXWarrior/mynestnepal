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
          And More with Cheap WordPress Hosting in Nepal ?
        </p>

        <div class="grid md:grid-cols-3 gap-4 2xl:gap-8">
          <div>
            <h2 class="capitalize text-lg font-semibold">
              Malware scanning and removal
            </h2>
            <p class="leading-relaxed mt-5">
              Hackers use malware to steal your customers' information, deface
              your website and ruin your reputation. Our Malware Removal Team
              will detect and remove malware upon request/
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg font-semibold">
              Integrated speed and performance.
            </h2>
            <p class="leading-relaxed mt-5">
              Our platform is built specifically for providing premium WordPress
              hosting in Nepal, with high performance features like load
              balanced servers. Our clustered server environment means your
              website is prepared for spikes in traffic.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg font-semibold">
              Managed and automated tasks.
            </h2>
            <p class="leading-relaxed mt-5">
              Your hosting plan is configured with one click WordPress
              installer. We back up your website nightly and keep it safe,
              ensuring you always have the latest version of WordPress on hand,
              with all security updates applied.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AndMore;
