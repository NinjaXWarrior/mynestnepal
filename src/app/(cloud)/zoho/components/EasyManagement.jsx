import Link from "next/link";
import React from "react";

function EasyManagement() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
        <div>
          <p class="mb-4 text-sm tracking-wider">Easy Management</p>

          <p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
            Efficient control from a single place
          </p>

          <p class="mb-8 md:text-xl md:leading-relaxed">
            Manage users, groups, permissions and migrate existing accounts to
            Google Workspace easily from the Admin Console.
          </p>

          <Link
            href="#plans"
            class="w-full text-center py-3 px-8 border-2 border-black hover:rounded font-medium transition ease-in-out duration-300 capitalize button-wcg"
          >
            Manage Now
          </Link>
        </div>
        <div class="mx-auto">
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/3320eb81-5f04-445c-8138-a8f33de22500/public"
            alt="easy management"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default EasyManagement;
