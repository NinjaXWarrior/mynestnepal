import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function StandardOnAll() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/afe87e56-26ae-4e5a-3ec9-472ee7212000/public"
              alt="zoho mail in Nepal"
              class="mx-auto"
              loading="lazy"
            />
          </div>

          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/13a4653e-bad8-44f0-ebef-aa73f99af300/public"
              alt="zoho mail"
              width="50px"
              loading="lazy"
            />

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Conversations are just a click away
            </p>

            <p class="mb-8 md:text-xl">
              Connect effortlessly with colleagues using the business
              communication tools in Zoho Workplace. Share emails with your
              coworkers to cut down on inbox clutter, follow up with them over
              chat, or spark group-wide discussions via forums.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StandardOnAll;
