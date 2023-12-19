import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function CreateAWebsite() {
  return (
    <section class="container pt-16 pb-16 lg:pb-0 flex flex-col grow-0 justify-center items-center">
      <div class="mx-0 md:4/4">
        <div class="mx-auto flex flex-col gap-4 items-center">
          <p
            class={
              "text-center font-bold text-4xl md:text-5xl flex gap-4 flex-col sm:flex-row sm:items-center max-w-[1200px] " +
              sourceserifprofont
            }
          >
            Boost Your Website Performace: Discover the Perfect Web Hosting Plan
            for Your Business
          </p>
          <p class="text-center text-xl text-[#2A2A2A] max-w-[1200px]">
            Discover the ideal hosting plan for your business at Nest Nepal.
            Explore Cloud Hosting and Web Hosting - two exceptional options
            designed to enhance collaboration and boost your website's
            performance.
          </p>
        </div>

        <div class=" px-4 py-12 grid md:grid-cols-2 gap-x-5 gap-y-10">
          <div class="flex flex-col flex-wrap md:px-10">
            <div>
              <img src="/images/Nest/19.png" alt="cloud hosting" />
            </div>
            <div>
              <p class={"mt-4 uppercase tracking-wider " + poppinsfont}>Cloud Hosting </p>
            </div>
            <div class="">
              <p
                class={
                  "mt-3 text-4xl font-bold text-[#1D2A3B] max-w-[400px] " + sourceserifprofont
                }
              >
                Power and Flexibility for Your Business
              </p>
            </div>
            <div>
              <p class={"my-5 leading-relaxed font-[500] " + poppinsfont}>
                Enjoy seamless performance, high availability, and instant
                scalability, empowering your business to thrive in the digital
                era.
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

          <div class="flex flex-col flex-wrap md:px-10">
            <div>
              <img src="/images/Nest/20.png" alt="" />
            </div>
            <div>
              <p class={"mt-4 uppercase tracking-wider " + poppinsfont}>Web Hosting</p>
            </div>
            <div>
              <p
                class={
                  "mt-3 text-4xl font-bold text-[#1D2A3B] max-w-[400px] " + sourceserifprofont
                }
              >
                Reliable & Affordable Solutions
              </p>
            </div>
            <div>
              <p class={"my-5 leading-relaxed font-[500] " + poppinsfont}>
                Unlock the potential of your website with our reliable and
                affordable web hosting solutions.
              </p>
            </div>
            <div>
              <Link href="/wordpres-hosting-in-nepal">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Learn More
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
