import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function CreateAWebsite() {
  return (
    <section class="px-4 lg:px-16 pt-16 pb-16 lg:pb-0 flex flex-col grow-0 justify-center items-center">
      <div class="container mx-auto md:4/4">
        <div class="mx-auto flex flex-col gap-4 items-center">
          <p
            class={
              "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center capitalize " +
              sourceserifprofont
            }
          >
            Experience the ultimate synergy of cutting-edge
          </p>
          <p class="md:text-center text-xl text-[#485c77]">
            Unlock the potential of your website with unparalleled scalability,
            performance, and reliability. Harness the flexibility of the cloud
            to effortlessly accommodate traffic spikes, ensure your WordPress
            site remains lightning-fast and available to visitors around the
            clock.
          </p>
        </div>

        <div class=" px-4 py-20 grid md:grid-cols-2 gap-x-5 gap-y-10">
          <div class="flex flex-col flex-wrap px-10">
            <div>
              <img
                src="/images/Nest/19.png"
                alt="Buy cloud hosting with the nepal's best cloud hosting provider, nest nepal."
              />
            </div>
            <div>
              <p class="mt-4 uppercase tracking-wider">Cloud Hosting </p>
            </div>
            <div class="">
              <p
                class={
                  "mt-3 text-6xl font-bold text-[#1D2A3B] " + sourceserifprofont
                }
              >
                Unleash Business Potential
              </p>
            </div>
            <div>
              <p class="my-5 leading-relaxed">
                Cloud Hosting means more power to you because your site will be
                hosted over the multiple servers, meaning it won't face the
                downtime ever again.
              </p>
            </div>
            <div>
              <Link href="/cloud-hosting">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Learn More
                </button>
              </Link>
            </div>
          </div>

          <div class="flex flex-col flex-wrap px-10">
            <div>
              <img
                src="/images/Nest/20.png"
                alt="Buy wordpress hosting with Nest Nepal, one of the best and outstanding hosting company in Nepal"
              />
            </div>
            <div>
              <p class="mt-4 uppercase tracking-wider">WordPress Hosting</p>
            </div>
            <div>
              <p
                class={
                  "mt-3 text-6xl font-bold text-[#1D2A3B] " + sourceserifprofont
                }
              >
                Empower Your Website's Potential
              </p>
            </div>
            <div>
              <p class="my-5 leading-relaxed">
                With our cutting-edge infrastructure and scalable solutions, we
                provide secure and reliable cloud hosting services tailored to
                meet your specific needs.
              </p>
            </div>
            <div>
              <Link href="/wordpress-hosting-in-nepal">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CreateAWebsite;
