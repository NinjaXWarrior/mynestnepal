import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Security() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto md:4/4">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div class="mx-auto">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/beb96d50-8905-498a-ce5c-0b86ecbb0700/public"
              alt="best nepali hosting"
              loading="lazy"
            />
          </div>

          <div>
            <p class="mb-4 text-sm tracking-wider">Security</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Secured by Google
            </p>

            <p class="mb-8 md:text-xl md:leading-relaxed">
              Google Workspace comes with multi-factor authentication and
              world-class encryption offering a highly secure, reliable and
              compliant environment. Google also has advanced algorithms that
              detect and alert you about suspicious incidents and ensure
              top-notch security for your data.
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

export default Security;
