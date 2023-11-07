import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function CreateAWebsite() {
  return (
    <section class="px-4 lg:px-16 pt-16 pb-16 lg:pb-0 flex flex-col grow-0 justify-center items-center">
      <div class="mx-0 md:4/4">
        <div class="mx-auto flex flex-col gap-4 items-center">
          <p
            class={
              "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center " +
              sourceserifprofont
            }
          >
            WordPress Unleashed: Elevate Your Site with Cloud-Powered Hosting
          </p>
          <p class="md:text-center text-xl text-[#485c77]">
            Ignite your WordPress website with the dynamic energy of cloud
            hosting. Embrace the power of the cloud to effortlessly manage
            surges in traffic, keeping your site responsive and engaging.
          </p>
        </div>

        <div class=" px-4 py-20 grid md:grid-cols-2 gap-x-5 gap-y-10">
          <div class="flex flex-col flex-wrap px-10">
            <div>
              <img src="/images/Nest/19.png" alt="cloud hosting" />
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
                Don't Worry About the Downtime Ever Again with reliable cloud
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
                  Get Started
                </button>
              </Link>
            </div>
          </div>

          <div class="flex flex-col flex-wrap px-10">
            <div>
              <img src="/images/Nest/20.png" alt="" />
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
                30 million+ websites are powered by WordPress
              </p>
            </div>
            <div>
              <p class="my-5 leading-relaxed">
                Almost 30,462,105 websites in the internet are powered by
                WordPress, You can imagine how powerful the WordPress sites are.
                It is one of the most powerful yet simple to use CMS.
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
