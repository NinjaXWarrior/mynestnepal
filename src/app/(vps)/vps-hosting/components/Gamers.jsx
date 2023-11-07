import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Gamers() {
  return (
    <section class="px-4 lg:px-16 py-20 container mx-auto">
      <div class="grid lg:grid-cols-2 gap-16 md:gap-28">
        <div>
          <img
            src="/images/Nest/10.png"
            alt="best to host the gaming services from the Nest Nepal VPS"
            class="mx-auto"
            loading="lazy"
          />
        </div>

        <div class="my-auto">
          <p class="mb-4 tracking-wider text-sm">Gamers</p>

          <p
            class={
              "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Are You Trying to Host a Game Server ?
          </p>

          <p class="mb-8 md:text-xl leading-[26px] md:leading-[36px] text-[#1d2a3b]">
            If you’re a developer, Solid Business House or system administrator
            with experience managing a server – seeking full control over your
            hosting environment – Our VPS Hosting is a Perfect Plan for you.
          </p>

          <Link href="#plans">
            <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
              Set It Up
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Gamers;
