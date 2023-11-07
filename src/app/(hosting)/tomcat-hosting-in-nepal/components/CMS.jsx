import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function CMS() {
  return (
    <>
      <section class="py-20 bg-[#a9edff] w-full">
        <div class="container mx-auto">
          <p
            class={
              "md:text-center font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Your Best Web-Hosting CMS is just One Click away from you.
          </p>

          <p class="md:text-center md:text-xl mt-5 mb-8 font-medium">
            Our 1-click app install makes it easy to build your site with the
            app you love. Need a CMS? Joomla and Drupal are yours for a click.
            You have 125+ apps available with cPanel/Linux hosting.
          </p>

          <div class="bg-white p-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 justify-items-center items-center">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9fde12dc-ecc8-4716-f096-68c54c953200/public"
              alt="cpanel"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b68f71a0-6236-43c8-cde8-f0511146a500/public"
              alt="litespeed"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5ac8ea0b-eea9-40ed-bf95-97a457e2b500/public"
              alt="wordpress"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/69f2bd54-59e7-47dd-f3f1-7536f971f500/public"
              alt="drupal"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ce218c1a-4742-4c65-4e2e-1b0856fbdf00/public"
              alt="mysql"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/20e8f2d6-0515-47f8-7bd7-e0ab2e370500/public"
              alt="joomla"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a41fcef9-aaa1-4578-9a5e-0d3514576e00/public"
              alt="postgresql"
            />
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/476bac98-7f5a-41b5-bce1-d40796a90c00/public"
              alt="python"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section class="px-4 lg:px-16 py-20">
        <div class="grid sm:grid-cols-2 gap-8 lg:gap-16 md:text-center">
          <div class="grid md:place-items-center">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9fde12dc-ecc8-4716-f096-68c54c953200/public"
              width="150px"
              height="150px"
              alt="cpanel"
              loading="lazy"
            />

            <h2 class="uppercase tracking-wider my-4">
              best ecommerce hosting
            </h2>

            <p
              class={
                "font-bold text-[#1D2A3B] text-3xl md:text-5xl leading-[36px] md:leading-[60px] " +
                sourceserifprofont
              }
            >
              For Power, Ecommerce Hosting is best.
            </p>

            <p class="leading-relaxed md:text-xl my-8">
              Ecommerce Hosting plans offer private-server speed with cPanel
              simplicity.
            </p>

            <Link
              href="/ecommerce-hosting-in-nepal/"
              class="text-2xl underline underline-offset-4 text-blue-500 capitalize"
            >
              get started
            </Link>
          </div>

          <div class="grid md:place-items-center">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/855d8139-2564-41fe-b458-86dd5f115200/public"
              width="150px"
              height="150px"
              alt="wordpress"
            />

            <h2 class="uppercase tracking-wider my-4">
              best wordpress hosting
            </h2>

            <p
              class={
                "font-bold text-[#1D2A3B] text-3xl md:text-5xl leading-[36px] md:leading-[60px] " +
                sourceserifprofont
              }
            >
              It's Hosting made for WordPress.
            </p>

            <p class="leading-relaxed md:text-xl my-8">
              A sweet drop-and-drag page editor, plus automatic updates and
              1-click restore.
            </p>

            <Link
              href="/wordpress-hosting-in-nepal/"
              class="text-2xl underline underline-offset-4 text-blue-500 capitalize"
            >
              get started
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default CMS;
