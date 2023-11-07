import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function BuildIdeasWithEase() {
  return (
    <section class="px-4 lg:px-16 pt-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-4 md:text-lg uppercase tracking-wider">
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/da3f04d6-a00f-4aa4-a918-129580a84300/public"
                alt="woocommerce icon"
                width="40px"
                loading="lazy"
              />
            </p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Unleash the Power of Collaboration with Zoho Connect
            </p>

            <p class="mb-8 md:text-xl leading-relaxed">
              Zoho Connect is a dynamic collaboration platform designed to
              revolutionize the way teams communicate, share ideas, and work
              together. With its comprehensive set of features, Zoho Connect
              empowers organizations to create a cohesive digital workspace that
              drives productivity, fosters innovation, and enhances team
              collaboration.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2d146b08-a81a-44ac-0ce2-a90bf2bfc800/public"
              alt="zoho connect in Nepal"
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default BuildIdeasWithEase;
