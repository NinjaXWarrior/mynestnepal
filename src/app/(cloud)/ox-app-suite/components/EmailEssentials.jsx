import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function EmailEssentials() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-4 uppercase tracking-widest">email essentails</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Its Simple as 'OX'
            </p>

            <p class="mb-8 md:text-xl md:leading-relaxed">
              Experience the power of OX App Suite, the intuitive and
              user-friendly email essentials you need to operate online.
              Discover a fresh and feature-rich email suite that simplifies your
              communication and enhances productivity. Try OX App Suite today!
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Order Now
              </button>
            </Link>
          </div>
          <div class="mx-auto">
            <img
              src="/images/Nest/11.png"
              alt="email essentials"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default EmailEssentials;
