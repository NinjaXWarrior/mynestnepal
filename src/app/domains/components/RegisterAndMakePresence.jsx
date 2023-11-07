import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function RegisterAndMakePresence() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#f4f8fc]">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#242424] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Register your Domain Name & Make Your Online Presence
        </p>

        <div class="grid md:grid-cols-3 gap-8">
          <div>
            <h2 class="capitalize text-lg font-semibold">
              trusted by thousands
            </h2>
            <p class="leading-relaxed mt-5">
              Thousands of customers trust our domain registration services.
              They must know something.
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg font-semibold">easy management</h2>
            <p class="leading-relaxed mt-5">
              For the first time in Nepal, you get a custom portal for easy
              management of domains
            </p>
          </div>
          <div>
            <h2 class="capitalize text-lg font-semibold">
              simple pricing, simple us
            </h2>
            <p class="leading-relaxed mt-5">
              Our pricing are kept low and simple just to make sure we win the
              heart of our customers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RegisterAndMakePresence;
