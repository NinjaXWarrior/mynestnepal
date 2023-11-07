import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function CoolColaboration() {
  return (
    <section class="px-4 lg:px-16 pt-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/3a77689e-9983-4b6d-c230-42291331ec00/public"
              class="mx-auto"
              loading="lazy"
              alt="always receive regular updated and enjoy the new features before anyone when you buy microsoft office 365 from Nest Nepal"
            />
          </div>
          <div>
            <p class="mb-4 text-sm tracking-wider">Regular Updates</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Regular Updates and New Features
            </p>

            <p class="mb-8 md:text-xl leading-relaxed">
              By choosing Office 365, you benefit from continuous updates and
              feature enhancements. Microsoft regularly releases updates to
              improve performance, security, and introduce new functionalities.
              You don't have to worry about manually upgrading to new versions,
              as updates are applied automatically.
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
