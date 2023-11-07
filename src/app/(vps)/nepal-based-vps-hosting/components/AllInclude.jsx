import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function AllInclude() {
  return (
    <section class="px-4 lg:px-16 pt-5 bg-[#ffffff] text-black">
      <div class="flex flex-wrap flex-col container md:4/4 mx-auto">
        <div>
          <p
            class={
              "font-black text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
            id="features"
          >
            All VPS Plans Consists of
          </p>
        </div>

        <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Root access
            </h2>
            <p class="leading-relaxed my-5">
              With VPS hosting, you have administrative access to the server,
              allowing you to have full control over your hosting environment
              and make customizations as needed.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              IPV4 Address
            </h2>
            <p class="leading-relaxed my-5">
              VPS hosting provides you with a unique IPV4 address, which is
              essential for hosting your website or application and allowing it
              to be accessed on the internet.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Unmetered bandwidth
            </h2>
            <p class="leading-relaxed my-5">
              VPS hosting offers unmetered bandwidth, allowing you to transfer
              data without limitations or additional charges, ensuring your
              website can handle high traffic volumes.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              NVMe SSD
            </h2>
            <p class="leading-relaxed my-5">
              VPS hosting may utilize NVMe SSD (Non-Volatile Memory Express
              Solid-State Drive) storage, which offers faster data access and
              improved performance compared to traditional hard drives.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">vCores</h2>
            <p class="leading-relaxed my-5">
              VPS hosting typically allocates virtual CPU cores (vCores) to your
              server, providing processing power and allowing your applications
              to run efficiently and handle resource-intensive tasks.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg md:text-2xl font-semibold">
              Dedicated resources
            </h2>
            <p class="leading-relaxed my-5">
              VPS hosting provides dedicated resources such as RAM (Random
              Access Memory), CPU, and storage specifically allocated to your
              virtual server, ensuring consistent performance and eliminating
              the risk of resource contention from other users.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AllInclude;
