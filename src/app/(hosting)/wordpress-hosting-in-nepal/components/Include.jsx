import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Include() {
  return (
    <section class="px-4 lg:px-16 pt-5 pb-20 bg-[#ffffff] text-black">
      <div class="flex flex-wrap flex-col container md:4/4 mx-auto">
        <div>
          <p
            class={
              "font-black text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
            id="features"
          >
            All WordPress Hosting Plans Consists of
          </p>
        </div>

        <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              One-Click WordPress Installation
            </h2>
            <p class="leading-relaxed my-5">
              WordPress hosting include a convenient one-click installation
              process, allowing users to quickly set up a WordPress website
              without the need for manual configuration.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Automatic Updates
            </h2>
            <p class="leading-relaxed my-5">
              WordPress hosting provide automatic updates for the WordPress
              core, themes, and plugins. This ensures that your website remains
              secure and up to date with the latest features and bug fixes.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Enhanced Security
            </h2>
            <p class="leading-relaxed my-5">
              WordPress hosting prioritize security measures tailored to
              WordPress websites. This may include malware scanning, firewalls,
              DDoS protection, and security audits to safeguard your site
              against potential threats.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Performance Optimization
            </h2>
            <p class="leading-relaxed my-5">
              WordPress hosting optimize server configurations and employ
              caching techniques to enhance the speed and performance of
              WordPress websites. This can lead to faster loading times,
              improved user experience, and better search engine rankings.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Scalability and Traffic Handling
            </h2>
            <p class="leading-relaxed my-5">
              WordPress hosting offer scalability options to accommodate growing
              traffic and increased resource demands. This can include features
              like automatic scaling, load balancing, and content delivery
              network (CDN) integration to ensure your site can handle high
              volumes of visitors.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              WordPress-Specific Support
            </h2>
            <p class="leading-relaxed my-5">
              WordPress hosting provide specialized support from experts
              familiar with the platform. This can be invaluable in resolving
              WordPress-related issues, offering guidance, and optimizing your
              website for optimal performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Include;
