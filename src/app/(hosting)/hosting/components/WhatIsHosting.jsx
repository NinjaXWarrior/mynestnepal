import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function WhatIsHosting() {
  return (
    <section class="container mx-auto px-4 lg:px-16 py-20 sm:text-center">
      <h1
        class={
          "text-[#242424] font-black text-4xl md:text-5xl leading-[42px] md:leading-[72px] mb-4 " +
          sourceserifprofont
        }
      >
        What is hosting?
      </h1>
      <p class="max-w-5xl mx-auto">
        Web hosting is an online service that makes your website’s content
        accessible on the internet. When you purchase a hosting plan, you are
        renting space on a physical server to store all the website’s files and
        data.
      </p>
    </section>
  );
}

export default WhatIsHosting;
