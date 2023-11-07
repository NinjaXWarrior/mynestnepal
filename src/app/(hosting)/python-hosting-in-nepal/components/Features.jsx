import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Features() {
  return (
    <>
      <section class="px-4 lg:px-16 pt-5 pb-8 bg-[#ffffff] text-black">
        <div class="flex flex-wrap flex-col container md:4/4 mx-auto">
          <div>
            <p
              class={
                "font-black text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
              id="features"
            >
              All Python Hosting Plans Consists of
            </p>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <h2 class="capitalize text-lg md:text-2xl font-semibold">
                Unmatched Performance
              </h2>
              <p class="leading-relaxed my-5">
                Enjoy lightning-fast speeds and unparalleled reliability,
                ensuring a seamless experience for your customers.
              </p>
            </div>
            <div>
              <h2 class="capitalize text-lg md:text-2xl font-semibold">
                Superior Security
              </h2>
              <p class="leading-relaxed my-5">
                Rest easy knowing that your data is protected with our
                state-of-the-art security measures.
              </p>
            </div>
            <div>
              <h2 class="capitalize text-lg md:text-2xl font-semibold">
                Scalable Resources
              </h2>
              <p class="leading-relaxed my-5">
                Scale up or down as your business needs change, without worrying
                about the hassle of managing servers and hardware.
              </p>
            </div>
            <div>
              <h2 class="capitalize text-lg md:text-2xl font-semibold">
                Litespeed Web Server
              </h2>
              <p class="leading-relaxed my-5">
                The Industry Standard, leading high-performance,
                high-scalability web server from LiteSpeed technologies.
              </p>
            </div>
            <div>
              <h2 class="capitalize text-lg md:text-2xl font-semibold">
                Free SSL Certificate
              </h2>
              <p class="leading-relaxed my-5">
                Powered by Let's Encrypt, each SSL Certificate provided helps
                secure the connection between your websites and your visitors.
              </p>
            </div>
            <div>
              <h2 class="capitalize text-lg md:text-2xl font-semibold">
                24/7 Support
              </h2>
              <p class="leading-relaxed my-5">
                Our team of experts is available 24/7 to assist you with any
                questions or issues, so you can focus on growing your business."
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Features;
