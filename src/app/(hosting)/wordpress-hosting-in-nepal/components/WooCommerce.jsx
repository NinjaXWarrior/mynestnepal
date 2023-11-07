import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function WooCommerce() {
  return (
    <section class="px-4 lg:px-20 py-10">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="/images/wordpress/2.png"
              alt="woocommerce"
              class="mx-auto"
              loading="lazy"
            />
          </div>

          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/1ce8e24b-b89b-4b65-6bd9-010da17b2800/public"
              alt="woocommerce icon"
              width="150px"
              loading="lazy"
            />
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Your Online Store powered by WooCommerce.
            </p>

            <p class="leading-relaxed mt-5 mb-8 font-light">
              From payment and shipping to product screens and category names,
              you have complete freedom to customize virtually every aspect of
              your store. With Our Best Affordable WordPress Hosting in Nepal,
              You get a Blazing fast speed & improved number of customers.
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

export default WooCommerce;
