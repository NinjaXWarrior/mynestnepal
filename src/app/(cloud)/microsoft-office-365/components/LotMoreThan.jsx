import Link from "next/link";
import React from "react";

function LotMoreThan() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <p class="md:text-xl uppercase md:text-center">
        Are you looking for alternatives?
      </p>

      <p class="font-black text-4xl md:text-6xl font-['source_serif_pro'] mt-5 mb-12 md:text-center leading-[42px] md:leading-[72px] text-[##1d2a3b]">
        these are your zoho workspace alternatives that is powerful
      </p>

      <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-16">
        <div>
          <h2 class="capitalize text-xl font-semibold">zoho mail</h2>
          <p class="my-5">
            everything you do at google, with your custom email.
          </p>
          <Link href="/wordpress-hosting-in-nepal/">
            <button
              type="button"
              class="px-8 py-2.5 bg-black text-white capitalize mx-auto text-lg font-medium"
            >
              get started
            </button>
          </Link>
        </div>
        <div>
          <h2 class="capitalize text-xl font-semibold">office 365</h2>
          <p class="my-5">
            Collaborate, create and connect with Microsoft 365.
          </p>
          <Link href="/ecommerce-hosting-in-nepal/">
            <button
              type="button"
              class="px-8 py-2.5 bg-black text-white capitalize mx-auto text-lg font-medium"
            >
              get started
            </button>
          </Link>
        </div>
        <div>
          <h2 class="capitalize text-xl font-semibold">business email</h2>
          <p class="my-5">
            OX App Suite is powerful Email and Productivity Apps
          </p>
          <Link href="/vps-hosting/">
            <button
              type="button"
              class="px-8 py-2.5 bg-black text-white capitalize mx-auto text-lg font-medium"
            >
              get started
            </button>
          </Link>
        </div>
        <div>
          <h2 class="capitalize text-xl font-semibold">professional email</h2>
          <p class="my-5">get professional email integrated with your cPanel</p>
          <Link href="/domains">
            <button
              type="button"
              class="px-8 py-2.5 bg-black text-white capitalize mx-auto text-lg font-medium"
            >
              get started
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default LotMoreThan;
