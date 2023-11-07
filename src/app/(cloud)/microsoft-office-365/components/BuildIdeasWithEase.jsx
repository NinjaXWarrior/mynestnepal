import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function BuildIdeasWithEase() {
  return (
    <section class="px-4 lg:px-16 pt-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-4 text-sm tracking-wider">Real Time</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Real-Time Collaboration
            </p>

            <p class="mb-8 md:text-xl leading-relaxed">
              Office 365 offers robust collaboration features, enabling multiple
              users to work on the same document simultaneously. This real-time
              co-authoring capability enhances teamwork and productivity, as
              changes are visible instantly to all collaborators.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/71522200-1206-439a-0f0a-793ab114e100/public"
              alt="microsoft office 365 via nest nepal brings the real time collaboration on the table with the team members for enhanced team work"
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
