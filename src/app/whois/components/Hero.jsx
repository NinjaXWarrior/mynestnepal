import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Hero() {
  return (
    <section class="px-4 lg:px-16 py-28 bg-[#1660A9] text-white text-center">
      <div class="container mx-auto">
        <p class="uppercase font-medium">whois lookup</p>

        <p
          class={
            "font-black text-4xl md:text-6xl my-8 capitalize " +
            sourceserifprofont
          }
        >
          Find who owns the Domain Name
        </p>

        <form class="flex flex-col sm:flex-row gap-2 items-center sm:items-stretch">
          <input
            type="text"
            placeholder="Enter a domain name e.g. nestnepal.com"
            class="w-full px-4 py-3 outline-none border-gray-50 border-2 text-black"
            required
          />
          <button
            type="submit"
            class="bg-black py-3 px-8 md:px-20 min-w-max hover:bg-[#00838c] transition ease-in-out duration-300"
          >
            Check WHOIS
          </button>
        </form>
      </div>
    </section>
  );
}

export default Hero;
