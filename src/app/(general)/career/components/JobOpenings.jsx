import Link from "next/link";
import React from "react";

function JobOpenings() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <h1 class="md:text-center text-[#242424] font-black text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px] mb-8 md:mb-16">
        Current Job Openings
      </h1>

      <div class="md:px-16">
        <ul class="border rounded divide-y text-lg md:text-xl text-[#485c77] capitalize">
          <li class="flex flex-col sm:flex-row gap-2 justify-between p-4">
            sales executive
            <Link
              href="./apply/sales-executive/"
              class="flex gap-2 items-center text-base hover:underline"
            >
              more details{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="w-6 h-6"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.72 7.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 010 1.06l-3.75 3.75a.75.75 0 11-1.06-1.06l2.47-2.47H3a.75.75 0 010-1.5h16.19l-2.47-2.47a.75.75 0 010-1.06z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </Link>
          </li>
          <li class="flex flex-col sm:flex-row gap-2 justify-between p-4">
            SEO / SEM marketing specialist
            <Link
              href="./apply/seo-sem-marketing-specialist/"
              class="flex gap-2 items-center text-base hover:underline"
            >
              more details{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="w-6 h-6"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.72 7.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 010 1.06l-3.75 3.75a.75.75 0 11-1.06-1.06l2.47-2.47H3a.75.75 0 010-1.5h16.19l-2.47-2.47a.75.75 0 010-1.06z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </Link>
          </li>
          <li class="flex flex-col sm:flex-row gap-2 justify-between p-4">
            customer support
            <Link
              href="./apply/customer-support/"
              class="flex gap-2 items-center text-base hover:underline"
            >
              more details{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="w-6 h-6"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.72 7.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 010 1.06l-3.75 3.75a.75.75 0 11-1.06-1.06l2.47-2.47H3a.75.75 0 010-1.5h16.19l-2.47-2.47a.75.75 0 010-1.06z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default JobOpenings;
