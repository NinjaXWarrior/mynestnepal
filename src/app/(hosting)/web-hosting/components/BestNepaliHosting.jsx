import { sourceserifprofont } from "@/components/font/sourceserifpro";
import RightLeft from "@/components/reusables/universal/RightLeft";
import Link from "next/link";
import React from "react";

function BestNepaliHosting() {
  return (
    <div id="whynest">
      <RightLeft
        subtitle="Affordable and Beginner friendly."
        title="Convenient and User-Friendly"
        image="/images/web-hosting/web-rl.jpg"
        alt="Nest Nepal provides smooth experience to your online business increasing the site speed"
        des="Explore user-friendly Web Hosting, where multiple websites can efficiently share server resources. It is a cost-effective option for individuals and small businesses starting their online presence ensuring an accessible and efficient start to their digital journey."
        buttonName="Get Started"
        link="#plans"
        iconsrc="/images/zoho/rli1.png"
      />
      {/* <section class="px-4 lg:px-16 py-20">
      <div class="flex flex-wrap container md:4/4 mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <img
              src="/images/web-hosting/5.png"
              alt="Nest Nepal provides smooth experience to your online business increasing the site speed"
              class="mx-auto"
              loading="lazy"
            />
          </div>

          <div>
            <p class="mb-4 text-sm tracking-wider">The Best Nepali Hosting</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              A Smooth Experience to your Clients.
            </p>

            <p class="mb-8 md:text-xl">
              Get hosting from Best Web Hosting Company in Nepal. Now Forget
              about Clients Complaining you about Your Site Being Slow.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section> */}
    </div>
  );
}

export default BestNepaliHosting;
