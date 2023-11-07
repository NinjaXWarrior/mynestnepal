import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function BenefitsOfTomcatHosting() {
  return (
    <section class="px-4 lg:px-16 py-20 container mx-auto">
      <p
        class={
          "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
          sourceserifprofont
        }
      >
        Benefits of Tomcat Hosting
      </p>

      <ul class="grid sm:grid-cols-2 md:grid-cols-3 gap-12 text-lg font-light lg:px-8">
        <li>Java Servlet and JSP Support</li>
        <li>Open Source</li>
        <li>Scalability</li>
        <li>Flexibility</li>
        <li>Security</li>
        <li>Reliable Performance</li>
        <li>Cross-Platform Compatibility</li>
        <li>Easy Configuration</li>
        <li>Robust Monitoring Tools</li>
        <li>Compatibility with Apache</li>
        <li>Active Community</li>
        <li>Cost-Effective</li>
      </ul>
    </section>
  );
}

export default BenefitsOfTomcatHosting;
