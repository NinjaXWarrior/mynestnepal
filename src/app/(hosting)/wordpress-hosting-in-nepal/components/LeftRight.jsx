import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function LeftRight() {
  return (
    <>
      <section class="px-4 lg:px-16 py-20">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <img
                src="/images/wordpress/26.png"
                alt="best nepali hosting"
                class="mx-auto"
                loading="lazy"
              />
            </div>

            <div>
              <p class="mb-4 text-sm tracking-wider">
                One-Click WordPress Installation
              </p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Just A Mouse Click & You're Online
              </p>

              <p class="mb-8 md:text-xl">
                It's a convenient one-click installation process, allowing users
                to quickly set up a WordPress website without the need for
                manual configuration.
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

      <section class="px-4 lg:px-16 py-20">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <p class="mb-4 text-sm tracking-wider">Enhanced Security</p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Never Bother With Intruder again!
              </p>

              <p class="mb-8 md:text-xl">
                We prioritize security measures tailored to WordPress websites.
                This may include malware scanning, firewalls, DDoS protection,
                and security audits to safeguard your site against potential
                threats.
              </p>

              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
            <div>
              <img
                src="/images/wordpress/25.png"
                alt="best nepali hosting"
                class="mx-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LeftRight;
