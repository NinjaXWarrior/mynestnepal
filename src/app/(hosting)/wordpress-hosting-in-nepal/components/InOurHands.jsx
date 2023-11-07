import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

export default function InOurHands() {
  return (
    <section class="px-4 lg:px-20 py-10">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p class="mb-4 tracking-wider text-sm">Secure With Us</p>
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Your Website in our Hands, Safe and Secure.
            </p>

            <p class="leading-relaxed mt-5 mb-8 font-light">
              Our Website Backup automatically backs up your data – every day.
              You can restore your data with a single click. Plus, we do run a
              Daily Malware scan to ensure Your WordPress website is protected.
            </p>
            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>

          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/e32c3151-dccf-47a2-e021-598422ba9000/public"
              alt="woocommerce"
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
