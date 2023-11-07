import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function WhoNeeds() {
  return (
    <section class="px-4 lg:px-16 py-20  container mx-auto">
      <p
        class={
          "md:text-center font-black text-4xl md:text-6xl text-[#212529 ] leading-[42px] md:leading-[72px] mb-16 " +
          sourceserifprofont
        }
      >
        Who Needs Best VPS Hosting in Nepal ?
      </p>

      <div class="grid lg:grid-cols-2 gap-16 md:gap-28">
        <div>
          <img
            src="/images/Nest/15.png"
            alt="Best Vps hosting for administrator by Nest Nepal"
            class="mx-auto"
            loading="lazy"
          />
        </div>

        <div class="flex flex-col justify-center h-full">
          <p class="mb-4 tracking-wider text-sm">System Administrators</p>

          <p
            class={
              "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Perfect for system administrators and developers.
          </p>

          <p class="mb-8 md:text-xl leading-[26px] md:leading-[36px] text-[#1d2a3b]">
            If you’re a developer, Solid Business House or system administrator
            with experience managing a server – seeking full control over your
            hosting environment – Our Cheap yet quality VPS Hosting is a Perfect
            Plan for you.
          </p>

          <Link href="#plans">
            <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WhoNeeds;
