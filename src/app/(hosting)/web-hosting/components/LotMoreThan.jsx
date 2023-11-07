import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";

function LotMoreThan() {
  return (
    <section class="px-4 lg:px-16  mb-20">
      <p class="md:text-xl uppercase md:text-center"></p>

      <p
        class={
          "font-black text-4xl md:text-6xl mt-5 mb-12 md:text-center leading-[42px] md:leading-[72px] text-[##1d2a3b] " +
          sourceserifprofont
        }
      >
        Hosting that is Affordable and Powerful Enough.
      </p>

      <div class="flex md:4/4 container mx-auto flex-wrap">
        <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-16">
          <div class="flex flex-col justify-between">
            <h2 class="capitalize text-xl font-semibold">wordpress hosting</h2>
            <p class="my-5">
              Unlock the limitless design freedom of WordPress with expert
              support.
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
          <div class="flex flex-col justify-between">
            <h2 class="capitalize text-xl font-semibold">dedicated hosting</h2>
            <p class="my-5">
              Private-server speed with cPanel simplicity loaded with Features.
              Simple & Easy.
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
          <div class="flex flex-col justify-between">
            <h2 class="capitalize text-xl font-semibold">VPS hosting</h2>
            <p class="my-5">
              Unleash the Power and Standard of Your Business with Nest Nepal's
              VPS Hosting.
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
          <div class="flex flex-col justify-between">
            <h2 class="capitalize text-xl font-semibold">
              domain registration
            </h2>
            <p class="my-5">
              Every Great Idea Starts with a great name. Get yours today from
              Nest Nepal.
            </p>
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
      </div>
    </section>
  );
}

export default LotMoreThan;
