import Link from "next/link";
import React from "react";

function Banners() {
  return (
    <section class="px-4 lg:px-16 pt-8 pb-12 text-[#212529]">
      <div class="border-y border-blue-900 p-8">
        <h1 class="font-black text-4xl md:text-6xl font-['source_serif_pro'] capitalize text-[#242424] text-center">
          banners
        </h1>

        <div class="text-center my-8">
          <Link
            href="https://drive.google.com/drive/folders/1uLAegPsO1Ko8zB1grMPKDPpvWRT0d54J"
            class="bg-black text-white px-12 py-3 capitalize rounded text-lg"
            target="_blank"
          >
            google drive
          </Link>
        </div>

        <div class="divide-y divide-gray-300">
          <div class="p-3 bg-[#84c0fc] text-[#212529]">
            <h2 class="capitalize font-bold text-lg">
              <span class="font-semibold text-xl" id="plus-minus-icon">
                +
              </span>{" "}
              shared hosting
            </h2>
          </div>
          <div class="p-3 bg-[#84c0fc] text-[#212529]">
            <h2 class="capitalize font-bold text-lg">
              <span class="font-semibold text-xl" id="plus-minus-icon">
                +
              </span>{" "}
              wordPress hosting
            </h2>
          </div>
          <div class="p-3 bg-[#84c0fc] text-[#212529]">
            <h2 class="capitalize font-bold text-lg">
              <span class="font-semibold text-xl" id="plus-minus-icon">
                +
              </span>{" "}
              reseller hosting
            </h2>
          </div>
          <div class="p-3 bg-[#84c0fc] text-[#212529]">
            <h2 class="capitalize font-bold text-lg">
              <span class="font-semibold text-xl" id="plus-minus-icon">
                +
              </span>{" "}
              domain
            </h2>
          </div>
          <div class="p-3 bg-[#84c0fc] text-[#212529]">
            <h2 class="capitalize font-bold text-lg">
              <span class="font-semibold text-xl" id="plus-minus-icon">
                +
              </span>{" "}
              support
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banners;
