import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function IdProtection() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28">
          <div class="mx-auto flex items-center">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8fb3bd84-0db5-4dbf-da0d-a8ad23169300/public"
              alt="id protection"
              loading="lazy"
            />
          </div>
          <div>
            <p class="mb-4 uppercase tracking-widest font-light">
              id protection
            </p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Your Privacy, Your Right !
            </p>

            <p class="mb-8 md:text-xl md:leading-relaxed">
              During Domain Registration in Nepal, As your whole personal data
              is available to everyone, it can be accessed by hackers to steal
              your identity. They can use your name and other contact data for
              fraudulent activities and theft.
            </p>

            <Link href="https://lookup.icann.org/en">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                WHOIS lookup
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IdProtection;
