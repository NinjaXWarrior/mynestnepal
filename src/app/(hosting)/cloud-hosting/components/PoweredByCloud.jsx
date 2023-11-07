import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function PoweredByCloud() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/255343ee-62a5-41fa-d2bf-c772bf988400/public"
              alt="Nest Nepal helps you build your ecommerce business by providing the best cloud hosting ever existed in Nepal."
              class="mx-auto"
              loading="lazy"
            />
          </div>

          <div>
            <p class="mb-4 tracking-wider text-sm">eCommerce Business </p>
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Your Online Store powered by Cloud.
            </p>

            <p class="leading-relaxed mt-5 mb-8 font-light">
              Looking for a reliable hosting solution to power your online
              store? Look no further than cloud hosting! With its flexible,
              scalable, and high-performance infrastructure, cloud hosting is
              the perfect choice for any online retailer.
              <br />
              <br />
              With cloud hosting, you can easily handle sudden spikes in traffic
              and ensure that your website is always running smoothly, no matter
              how busy your store gets.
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

export default PoweredByCloud;
