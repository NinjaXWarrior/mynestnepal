import Link from "next/link";
import React from "react";

function Support() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#84c0fc] text-[#1d2a3b]">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p class="uppercase md:text-xl tracking-wider mb-4">
              customer suppport
            </p>
            <p class="mb-5 font-black text-4xl md:text-6xl font-['source_serif_pro'] leading-[36px] md:leading-[72px]">
              Oh Support, It's in Nepali...
            </p>

            <p class="mb-8 md:leading-relaxed md:text-xl">
              Our in-house, expert team is always on hand to help answer your
              questions, get you started, and grow your presence online. You can
              reach out to us on Chat or Phone 24 hours a day 7 days a week.
            </p>

            <ul class="space-y-2">
              <Link
                href="tel:9779881357587"
                class="flex gap-4 items-center text-xl font-black"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="w-8 h-8"
                >
                  <path
                    fill-rule="evenodd"
                    d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
                +977-9815111199
              </Link>
            </ul>
          </div>

          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/437a17f5-f23f-49d0-9b6e-bbe0e5127c00/public"
              alt="customer support"
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Support;
