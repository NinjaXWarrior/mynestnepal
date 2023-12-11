import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function WhatIsWhois() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#f4f8fc] text-[#1d2a3b]">
      <div class="container mx-auto">
        <div class="flex gap-28 items-center flex-col md:flex-row">
          <div>
            <h1 class={"font-black text-4xl md:text-6xl " + sourceserifprofont}>
              What is WHOIS ?
            </h1>

            <p class="my-8 leading-relaxed text-lg">
              As per ICANN regulations, when a domain is registered, registrants
              must provide registrars with up-to-date contact information. This
              information is displayed publicly in the Whois database, which
              acts like a giant address book that anyone can view.
            </p>

            <p class="leading-relaxed text-lg">
              Try our Whois domain tool now to find out if that domain you’ve
              had your eye on has already been taken. If it’s available, great!
              Register it today. If it’s already in use, why not make them an
              offer they can’t refuse?
            </p>
          </div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8fe030ab-6a7c-440e-77cd-67921e632f00/public"
            alt="what is WHOIS ?"
            loading="lazy"
            width="280px"
          />
        </div>
      </div>
    </section>
  );
}

export default WhatIsWhois;
