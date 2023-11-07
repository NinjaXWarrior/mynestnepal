import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function WhichIsBestForYou() {
  return (
    <section class="bg-[#09757a]">
      <div class="container mx-auto px-4 lg:px-16 py-20 text-white">
        <p
          class={
            "font-black text-4xl md:text-5xl mb-12 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Which hosting plan is best for you?
        </p>

        <div class="grid md:grid-cols-3 gap-8 md:gap-4 2xl:gap-8">
          <div>
            <h2 class="capitalize font-semibold">Budget Option</h2>
            <p class="text-sm leading-relaxed my-5">
              Web (or Shared) Hosting is the most budget-friendly type of
              hosting. Since you're sharing resources — like neighbors in an
              apartment building — you spend less but have fewer options and
              less control.
            </p>
            <Link
              class="capitalize font-semibold underline"
              href="/web-hosting"
            >
              Shared hosting
            </Link>
          </div>
          <div>
            <h2 class="capitalize font-semibold">More Power & Control</h2>
            <p class="text-sm leading-relaxed my-5">
              Virtual Private Servers (VPS) and Business Hosting dedicate
              specific portions of a web server’s capacity and processing to
              each customer. Like a condo, your space (on the server) is yours.
            </p>
            <Link
              class="capitalize font-semibold underline"
              href="/vps-hosting"
            >
              VPS hosting
            </Link>
          </div>
          <div>
            <h2 class="capitalize font-semibold">Dedicated Resources</h2>
            <p class="text-sm leading-relaxed my-5">
              If you want the Resources to be only yours, We've got you Covered.
              The Resources are only yours. Whether its about the RAM assigned
              to you or CPU, Its yours along with the Flexibility of cPanel.
            </p>
            <Link
              class="capitalize font-semibold underline"
              href="/ecommerce-hosting-in-nepal/"
            >
              Business hosting
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhichIsBestForYou;
