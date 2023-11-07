import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function BalancedLoads() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="flex flex-wrap container md:4/4 mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-4 text-sm tracking-wider">Balanced Loads</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Made for Loads & Traffic Spikes
            </p>

            <p class="mb-8 md:text-xl">
              The first class eCommerce Hosting in Nepal. Take the advantage of
              Global Cloud Platforms which comes with{" "}
              <span class="font-semibold">
                Load Balancers, Free DDoS Protection, Whitelabelled Nameservers,
                Scalability and Priority support
              </span>{" "}
              - Included in eCommerce Hosting by Nest Nepal
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
          <div>
            <img
              src="/images/ecom/15.png"
              alt="The first class eCommerce Hosting in Nepal made for loads, and traffic spikes by Nest Nepal."
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default BalancedLoads;
