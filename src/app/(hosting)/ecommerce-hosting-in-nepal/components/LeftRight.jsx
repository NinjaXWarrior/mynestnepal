import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function LeftRight() {
  return (
    <>
      <section class="px-4 lg:px-16 py-20">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <img
                src="/images/ecom/22.png"
                alt="Nest Nepal Ecommerce hosting provides the flexibility to scale your online store as your business grows."
                class="mx-auto"
                loading="lazy"
              />
            </div>

            <div>
              <p class="mb-4 text-sm tracking-wider">scalability</p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Take Your Online Business From Ground To Top
              </p>

              <p class="mb-8 md:text-xl">
                Ecommerce hosting provides the flexibility to scale your online
                store as your business grows. With scalable hosting solutions,
                you can easily handle increased website traffic, accommodate a
                growing product catalog, and expand your customer base without
                experiencing performance issues. This allows your ecommerce
                website to remain responsive and deliver a smooth shopping
                experience, even during peak periods.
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

      <section class="px-4 lg:px-16 py-20">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <p class="mb-4 text-sm tracking-wider">
                High Uptime & Reliability
              </p>

              <p
                class={
                  "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Don't worry about the downtime when the sale is up
              </p>

              <p class="mb-8 md:text-xl">
                Ecommerce hosting prioritize maintaining a high level of uptime,
                ensuring that your online store remains accessible to customers
                at all times. Reliable hosting infrastructure and server
                optimization measures minimize the risk of downtime, keeping
                your store open for business.
              </p>

              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
            <div>
              <img
                src="/images/ecom/21.png"
                alt="Nest Nepal provides Reliable hosting infrastructure and server optimization measures minimize the risk of downtime, keeping your store open for business."
                class="mx-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LeftRight;
