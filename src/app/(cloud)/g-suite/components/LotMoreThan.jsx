import Link from "next/link";
import React from "react";

function LotMoreThan() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <p class="md:text-xl uppercase md:text-center">
        Are you looking for alternatives?
      </p>

      <p class="font-black text-4xl md:text-6xl font-['source_serif_pro'] mt-5 mb-12 md:text-center leading-[42px] md:leading-[72px] text-[##1d2a3b]">
        these are your google workspace alternatives that is powerful
      </p>

      <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-16">
        <div>
          <h2 class="capitalize text-xl font-semibold">zoho mail</h2>
          <p class="my-5">Secure, feature rich email for your business</p>
          <Link href="/wordpress-hosting-in-nepal">
            <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
              Get WordPress
            </button>
          </Link>
        </div>
        <div>
          <h2 class="capitalize text-xl font-semibold">office 365</h2>
          <p class="my-5">
            Collaborate, create and connect with Microsoft 365.
          </p>
          <Link href="/ecommerce-hosting-in-nepal">
            <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
              Get Started
            </button>
          </Link>
        </div>
        <div>
          <h2 class="capitalize text-xl font-semibold">business email</h2>
          <p class="my-5">
            OX App Suite is powerful Email and Productivity Apps
          </p>
          <Link href="/ox-app-suite">
            <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
              Get Started
            </button>
          </Link>
        </div>
        <div>
          <h2 class="capitalize text-xl font-semibold">professional email</h2>
          <p class="my-5">get professional email integrated with your cPanel</p>
          <Link href="/domain">
            <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default LotMoreThan;
