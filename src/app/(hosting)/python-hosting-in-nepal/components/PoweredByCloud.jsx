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
              alt="Your Online Store powered by Cloud"
              class="mx-auto"
              loading="lazy"
            />
          </div>

          <div>
            <p class="mb-4 tracking-wider text-sm">eCommerce Business</p>
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Boost your online store with Cloud Django Hosting.
            </p>

            <p class="leading-relaxed mt-5 mb-8 font-light">
              Looking for a dependable hosting solution? Look no further than
              Python! It offers speed, scalability, and flexibility, making it
              an ideal choice for eCommerce businesses. Python's asynchronous
              nature allows for simultaneous requests, resulting in fast and
              responsive performance. Scale effortlessly as your business
              expands. With its modular architecture and extensive packages,
              Python ensures efficiency and scalability. .
              <br />
              <br />
              Seamless integration with eCommerce platforms enhances
              functionality for inventory management, payment processing, and
              order handling. Benefit from flexible scaling options and robust
              security measures to handle high volumes of traffic. Take your
              eCommerce business to new heights with Python hosting - speed,
              scalability, and success await!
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
