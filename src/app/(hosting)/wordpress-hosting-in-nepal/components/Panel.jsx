import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Panel() {
  return (
    <>
      <section class="px-4 lg:px-16 py-16">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <p class="mb-4 text-sm tracking-wider">
                Direct admin control panel
              </p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Modern Panel For Administration
              </p>

              <p class="mb-8 md:text-xl">
                cPanel offers a wide range of features and tools that cater to
                various aspects of website management, including file
                management, database management, email configuration, and domain
                management.
              </p>

              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
            <div>
              <img
                src="/images/web-hosting/da.png"
                alt="cpanel control panel"
                class="mx-auto"
                loading="lazy"
                width="500px"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Panel;
