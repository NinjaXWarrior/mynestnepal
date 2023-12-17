"use client";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Hero() {
  const [domain, setDomain] = React.useState("");

  return (
    <>
      <section class="px-4 lg:px-16 py-28 bg-gradient-to-r from-[#132D85] to-[#132D85] text-white text-center">
        <div class="container mx-auto flex flex-col items-center w-full">
          <p class={"uppercase font-[400] " + poppinsfont}>
            Find who owns the Domain Name.
          </p>

          <p
            class={
              "font-bold text-4xl md:text-6xl my-8 capitalize " +
              sourceserifprofont
            }
          >
            WHOIS Lookup by Nest Nepal
          </p>

          <div class="flex flex-col sm:flex-row gap-2 items-center sm:items-stretch relative max-w-[1100px] w-full">
            <input
              type="text"
              placeholder="Enter a domain name e.g. nestnepal.com"
              class="w-full px-4 py-3 outline-none border-gray-50 border-2 text-black rounded-full"
              required
              onChange={(e) => setDomain(e.target.value)}
            />
            <Link
              href={`/whois-result?domain=${domain}`}
              type="submit"
              class="bg-black py-3 px-4 text-sm md:text-md md:px-20 min-w-max hover:bg-[#00838c] transition ease-in-out duration-300 disabled:cursor-not-allowed flex items-center justify-center absolute right-[4px] rounded-full bottom-[4px]"
            >
              Check WHOIS
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
