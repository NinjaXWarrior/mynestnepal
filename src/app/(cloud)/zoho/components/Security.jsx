import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Security() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
        <div class="mx-auto">
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/beb96d50-8905-498a-ce5c-0b86ecbb0700/public"
            alt="best nepali hosting"
            loading="lazy"
          />
        </div>

        <div>
          <p class="mb-4 uppercase tracking-widest">security</p>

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
            detect and alert you about suspicious incidents and ensure top-notch
            security for your data.
          </p>

          <Link
            href="#plans"
            class="text-2xl text-blue-500 capitalize underline underline-offset-4 flex items-center gap-2"
          >
            get started{" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
              ></path>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Security;
