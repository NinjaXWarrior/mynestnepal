import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function CoolColaboration() {
  return (
    <section class="px-4 lg:px-16 pt-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <video autoplay muted>
              <source
                src="https://www.zohowebstatic.com/sites/zweb/images/workdrive/home/home-bnr-video.mp4"
                type="video/webm"
              />
            </video>
          </div>
          <div>
            <p class="mb-4 md:text-lg uppercase tracking-wider">
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/e3735b58-4120-41ea-6eed-b5a8fc9f3300/public"
                alt="workplace for zoho icon"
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
              Empower Your Team with Secure Cloud Storage and Collaboration
            </p>

            <p class="mb-8 md:text-xl leading-relaxed">
              Zoho Drive is a powerful cloud storage and file management
              platform that revolutionizes the way teams store, access, and
              collaborate on their important files and documents. With its
              robust features and intuitive interface, Zoho Drive empowers
              organizations to streamline their file management processes,
              enhance collaboration, and ensure secure data storage.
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

export default CoolColaboration;
