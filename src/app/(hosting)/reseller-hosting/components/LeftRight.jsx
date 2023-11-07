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
                src="/images/reseller-hosting/13.png"
                alt="best nepali hosting"
                class="mx-auto"
                loading="lazy"
              />
            </div>

            <div>
              <p class="mb-4 text-sm tracking-wider">Flexibility</p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Easily Create & Manage Multiple Hosting Accounts
              </p>

              <p class="mb-8 md:text-xl">
                Reseller hosting provides the flexibility to create and manage
                multiple hosting accounts, allowing resellers to cater to the
                specific needs of their clients. They can allocate resources,
                set customized hosting plans, and manage various websites or
                applications from a single control panel, simplifying the
                administration process.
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
              <p class="mb-4 text-sm tracking-wider">White-Label Hosting</p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                It's Like You Own It
              </p>

              <p class="mb-8 md:text-xl">
                With reseller hosting, you can offer hosting services under your
                own brand name. This means you can customize the control panel,
                use your own logo and branding, and create a professional image
                for your hosting business. White-label hosting allows you to
                establish and promote your own brand identity while relying on
                the infrastructure and support of the parent hosting provider.
              </p>

              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
            <div>
              <img
                src="/images/reseller-hosting/14.png"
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
