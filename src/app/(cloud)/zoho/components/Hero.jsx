import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="px-4 lg:px-20 pt-16 pb-20 lg:pb-0 bg-[#3166C2] text-[#ffffff]">
      <div class="container mx-auto">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-20 relative pb-9">
          <div>
            <h1 class="uppercase font-bold text-[15] tracking-wider">
              Zoho Workplace in Nepal
            </h1>
            <p
              class={
                "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                sourceserifprofont
              }
            >
              Get Zoho Mail Today
            </p>
            <p class="font-bold text-2xl font-['source_serif_pro']">
              As Low as <br />
              <span class="text-4xl">Rs. 199/</span>mo
            </p>
            <Link href="#plans">
              <button class="px-8 py-4 text-lg capitalize font-medium g-[#63C9FA] bg-[#63C9FA] hover:bg-[#ffffff] text-[#2F59AF] transition ease-in-out duration-300 my-5">
                Get a Quotation
              </button>
            </Link>
            <ul class="list-disc pl-4">
              <li>Secure, feature rich email professional mail</li>
              <li>Instant messaging app for collaboration</li>
              <li>File storage for teams</li>
              <li>Online word processing tool</li>
            </ul>
          </div>
          <div class="hidden lg:block mb-auto mt-auto">
            <img src="/images/zoho/hero_bg.png" alt="google workspace" />
          </div>
          <div class="text-black mt-auto mb-auto">
            <div class="hidden lg:block"></div>
            <div class="bg-white rounded p-4 md:p-8">
              <p class="text-lg font-medium">
                Pros of getting Zoho Workplace from Nest Nepal:
              </p>
              <ul class="list-disc pl-8 mt-4 space-y-3">
                <li>
                  <span class="underline">Communication, without barriers</span>
                  : Social media style feeds to start conversations and stay
                  updated.
                </li>
                <li>
                  <span class="underline">Task management, simplified</span>:
                  Kanban boards to organize tasks.
                </li>
                <li>
                  <span class="underline">Automate Workflow</span>: Workflows to
                  automate any internal process.
                </li>
                <li>
                  <span class="underline">Knowledge base</span>: Manuals with
                  chapters and articles to organize information.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
