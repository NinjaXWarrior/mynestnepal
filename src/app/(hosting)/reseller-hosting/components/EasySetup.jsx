import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function EasySetup() {
  return (
    <section class="px-4 lg:px-16 my-20 easymargintop">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 lg:gap-28 items-center">
          <div>
            <img
              src="/images/reseller-hosting/easysetup.png"
              alt="best nepali hosting"
              loading="lazy"
              class="mx-auto"
            />
          </div>

          <div>
            <p class="mb-4 text-sm tracking-wider">Easy Setup & Management</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              User-friendly interface for hassle-free operations.
            </p>

            <p class="mb-8 md:text-xl">
              With reseller hosting, you can experience the convenience of easy
              setup and management. The user-friendly interface simplifies the
              process, allowing you to quickly get started with your hosting
              business. No complex technical knowledge is required, and you can
              easily manage your client accounts, websites, and resources with
              just a few clicks. Focus on growing your business while enjoying
              the seamless management capabilities provided by reseller hosting.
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

export default EasySetup;
