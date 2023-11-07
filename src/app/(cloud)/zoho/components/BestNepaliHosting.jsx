import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function BestNepaliHosting() {
  return (
    <section class="px-4 lg:px-16 pt-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/cc48514d-c579-4a3b-26b9-15014c70fc00/public"
              alt="zoho reseller in Nepal"
              class="mx-auto"
              loading="lazy"
            />
          </div>
          <div>
            <p class="mb-4 md:text-lg uppercase tracking-wider">
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8677976f-8d4e-413f-9d7d-fb9cb2720500/public"
                alt="woocommerce icon"
                width="40px"
                loading="lazy"
              />
            </p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Seamless Collaboration with Zoho Meetings
            </p>

            <p class="mb-8 md:text-xl leading-relaxed">
              Experience the power of streamlined communication and
              collaboration with Zoho Meetings. With its comprehensive suite of
              business communication tools, Zoho Meetings allows you to
              effortlessly connect with colleagues, enabling smooth and
              productive conversations that drive your business forward.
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

export default BestNepaliHosting;
