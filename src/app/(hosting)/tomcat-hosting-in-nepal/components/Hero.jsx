import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="pb-8 bg-[#F2F4F9] w-full">
      <div class="container mx-auto sm:px-4 md:px-12 py-16 mb-auto lg:bg-[url('https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/0744890d-dfd4-4553-3459-fa417adf2700/public')] bg-center bg-no-repeat rounded">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-16 items-center">
          <div>
            <h1 class="uppercase font-bold text-[15] tracking-wider">
              Tomcat Hosting in Nepal
            </h1>
            <p
              class={
                "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                sourceserifprofont
              }
            >
              Premier Tomcat Hosting Service in Nepal
            </p>
            <p class="font-bold text-2xl font-['source_serif_pro']">
              As Affordable as <br />
              <span class="text-4xl">Rs. 90/</span>mo
            </p>
            <Link href="#plans">
              <button class=" py-3 text-lg capitalize font-medium border-2 border-black transition ease-in-out duration-300 my-8 px-5 hover:scale-105">
                host your Java app
              </button>
            </Link>
            <ul class="list-disc pl-4">
              <li>Experience incredible speed with Tomcat</li>
              <li>Discover the robustness of Tomcat hosting</li>
              <li>Enjoy the reliability of a 99.99% uptime guarantee</li>
              <li>Rest easy with our 100% support guarantee</li>
            </ul>
          </div>
          <div class="hidden lg:block"></div>
          <div class="bg-white rounded p-4 md:p-8">
            <p class="text-lg font-medium">
              Pros of Tomcat Hosting from Nest Nepal:
            </p>
            <ul class="list-disc pl-8 mt-4 space-y-3">
              <li>
                <span class="underline">Java Servlet and JSP Support</span>:
                Tomcat hosting is optimized for running Java Servlet and JSP
                applications.
              </li>
              <li>
                <span class="underline">Open Source</span>: Tomcat is an
                open-source application server that is free to use, making it a
                cost-effective hosting option.
              </li>
              <li>
                <span class="underline">Scalability</span>: Tomcat hosting is
                designed to be scalable, allowing you to easily add resources as
                your hosting needs grow.
              </li>
              <li>
                <span class="underline">Reliable Performance</span>: Tomcat
                hosting is known for its reliable performance, ensuring that
                your applications run smoothly and efficiently.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
