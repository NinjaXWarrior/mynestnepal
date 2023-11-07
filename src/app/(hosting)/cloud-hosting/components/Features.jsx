import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Features() {
  return (
    <section class="px-4 lg:px-16 pt-5 pb-8 bg-gray-100 text-black">
      <div class="flex flex-wrap flex-col container md:4/4 mx-auto">
        <div>
          <p
            class={
              "font-black text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
            id="features"
          >
            All Cloud Hosting Plans Consists of
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div class="bg-white px-4 py-5 flex flex-col gap-3 items-center border-2">
            <h2 class="text-lg font-bold">Unmatched Performance</h2>
            <p class="text-sm text-light text-center font-[300]">
              Enjoy lightning-fast speeds and unparalleled reliability, ensuring
              a seamless experience for your customers.
            </p>
          </div>
          <div class="bg-white px-4 py-5 flex flex-col gap-3 items-center">
            <h2 class="text-lg font-bold">Superior Security</h2>
            <p class="text-sm text-light text-center font-[300]">
              Rest easy knowing that your data is protected with our
              state-of-the-art security measures.
            </p>
          </div>
          <div class="bg-white px-4 py-5 flex flex-col gap-3 items-center">
            <h2 class="text-lg font-bold">Scalable Resources</h2>
            <p class="text-sm text-light text-center font-[300]">
              Scale up or down as your business needs change, without worrying
              about the hassle of managing servers and hardware.
            </p>
          </div>
          <div class="bg-white px-4 py-5 flex flex-col gap-3 items-center">
            <h2 class="text-lg font-bold">Litespeed Web Server</h2>
            <p class="text-sm text-light text-center font-[300]">
              The Industry Standard, leading high-performance, high-scalability
              web server from LiteSpeed technologies.
            </p>
          </div>
          <div class="bg-white px-4 py-5 flex flex-col gap-3 items-center">
            <h2 class="text-lg font-bold">Free SSL Certificate</h2>
            <p class="text-sm text-light text-center font-[300]">
              Powered by Let's Encrypt, each SSL Certificate provided helps
              secure the connection between your websites and your visitors.
            </p>
          </div>
          <div class="bg-white px-4 py-5 flex flex-col gap-3 items-center">
            <h2 class="text-lg font-bold">24/7 Support</h2>
            <p class="text-sm text-light text-center font-[300]">
              Our team of experts is available 24/7 to assist you with any
              questions or issues, so you can focus on growing your business."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
