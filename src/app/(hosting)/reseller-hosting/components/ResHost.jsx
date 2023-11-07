import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function ResHost() {
  return (
    <section class="px-4 lg:px-16 py-8 my-8 mb-16">
      <div class="container mx-auto md:4/4">
        <div class="grid lg:grid-cols-2 gap-6 lg:gap-28 items-center">
          <div>
            <p class="mb-4 text-sm tracking-wider">Reseller Hosting</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Its Your Business, Charge your Amount
            </p>

            <p class="mb-8 md:text-xl">
              While other reseller programs may talk about commission rates,
              ours stands out from the crowd. Here you can set your own margins.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Set It Up
              </button>
            </Link>
          </div>
          <div>
            <img
              src="/images/Nest/13.png"
              alt="Reseller Hosting"
              loading="lazy"
              class="mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResHost;
