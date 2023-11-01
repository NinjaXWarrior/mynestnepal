import Link from "next/link";
import React from "react";

function EaseComfortability() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
        <div class="mx-auto">
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9630549a-1524-470e-efd0-b7a736e70c00/public"
            alt="ease and comfort"
            loading="lazy"
          />
        </div>

        <div>
          <p class="mb-4 text-sm tracking-wider">Ease & Comfortability</p>

          <p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
            Email on your Domain
          </p>

          <p class="mb-8 md:text-xl md:leading-relaxed">
            Gain the trust of your customers by getting professional email
            address on your business domain name with Google mail for business.
            You can also create as many group addresses as per your requirement,
            like marketing@yourcompany.com, sales@yourcompany.com
          </p>

          <Link
            href="#plans"
            class="w-full text-center py-3 px-8 border-2 border-black hover:rounded font-medium transition ease-in-out duration-300 capitalize button-wcg"
          >
            Set It Up
          </Link>
        </div>
      </div>
    </section>
  );
}

export default EaseComfortability;
