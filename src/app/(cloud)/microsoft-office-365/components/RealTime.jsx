import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function RealTime() {
  return (
    <section class="px-4 lg:px-16 pt-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-4 text-sm tracking-wider">Seamless Integration</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Integration with Other Microsoft Services
            </p>

            <p class="mb-8 md:text-xl leading-relaxed">
              Office 365 seamlessly integrates with other Microsoft services.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/3534ae59-f127-4f81-f42f-7ac063a74800/public"
              class="mx-auto"
              loading="lazy"
              height="712px"
              width="712px"
              alt="Office 365 seamlessly integrates with other Microsoft services in Nepal"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default RealTime;
