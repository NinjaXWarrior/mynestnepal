import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function SystemAdministrators() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 md:gap-8 items-center">
          <div>
            <p class="mb-4 tracking-wider text-sm">System Adminstrators</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              It's Made perfectly for System admins like you.
            </p>

            <p class="mb-8 md:text-xl leading-[26px] md:leading-[36px]">
              If you're a System administrator who is Managing your Business's
              Online Presence, Nepal Based VPS Hosting may be the Perfect Choice
              for you. As Your Business is in Nepal, What do you think about
              Keeping your Website Physically in Nepal ?
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>

          <div>
            <img
              src="/images/Nest/14.png"
              alt="System Adminstrators"
              class="ml-auto 2xl:mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SystemAdministrators;
