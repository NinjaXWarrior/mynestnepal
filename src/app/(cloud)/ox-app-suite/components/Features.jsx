import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Features() {
  return (
    <section class="px-4 md:px-8 2xl:px-16 py-20">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          What are The Features ?
        </p>

        <ul class="grid sm:grid-cols-2 md:grid-cols-5 gap-8 2xl:gap-16">
          <li>
            <h2 class="text-2xl font-semibold capitalize mt-5 mb-3 text-[#242424]">
              Cloud File Storage
            </h2>
            <p class="leading-relaxed">
              Store and share your important documents safely in the cloud. And
              with (up to) 50 GBs, you'll have plenty of room for years to come.
            </p>
          </li>
          <li>
            <h2 class="text-2xl font-semibold capitalize mt-5 mb-3 text-[#242424]">
              Calendaring & Contacts
            </h2>
            <p class="leading-relaxed">
              Communicate like an enterprise with shared calendaring, scheduling
              wizard, iCal support and Global Address List!
            </p>
          </li>
          <li>
            <h2 class="text-2xl font-semibold capitalize mt-5 mb-3 text-[#242424]">
              Lots of Email Features
            </h2>
            <p class="leading-relaxed">
              Your favorite email features are all here including Forwarders,
              Auto-Responders, Filters, Signatures, Notifications and more!
            </p>
          </li>
          <li>
            <h2 class="text-2xl font-semibold capitalize mt-5 mb-3 text-[#242424]">
              Add Productivity Apps!
            </h2>
            <p class="leading-relaxed">
              Create, edit and share Microsoft Office docs like Word, Excel and
              PowerPoint with App Suite's powerful online Apps.
            </p>
          </li>
          <li>
            <h2 class="text-2xl font-semibold capitalize mt-5 mb-3 text-[#242424]">
              Bring your Apps
            </h2>
            <p class="leading-relaxed">
              Easily add your favorite email services and/or apps into App
              Suite; like Gmail, Dropbox, Zoom (coming soon) and more!
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Features;
