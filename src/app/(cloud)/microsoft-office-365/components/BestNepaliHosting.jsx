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
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/d355bec5-baa1-456f-c5cb-8b3870398700/public"
              alt="Buy microsoft office 365 from nest nepal and enjoy the advantage of cloud based features"
              class="mx-auto"
              loading="lazy"
            />
          </div>
          <div>
            <p class="mb-4 text-sm tracking-wider">Cloud Based</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Cloud-Based Accessibility
            </p>

            <p class="mb-8 md:text-xl leading-relaxed">
              Office 365 is cloud-based, meaning you can access your files and
              applications from anywhere, using any device with an internet
              connection. This flexibility enables you to work on your documents
              on the go, collaborate with teammates remotely, and access your
              files from multiple devices seamlessly.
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
