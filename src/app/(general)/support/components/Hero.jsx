import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <div className="bg-gradient-to-r from-primaryBlue to-lightBlue">
      <div class="px-4 lg:px-16 py-20 container text-white text-center md:text-left">
        <div class="grid lg:grid-cols-2 gap-16 md:gap-28 items-center">
          <div>
            <p class="font-black text-3xl md:text-5xl font-['playfair_display'] leading-[36px] md:leading-[65px]">
              Our experts are available to assist you 24x7
            </p>

            <p class="mb-10 mt-8 md:leading-relaxed md:text-xl font-medium">
              Nest Nepal has always been prioritizing Support System so That No
              Client need to Worry whether you're hosting WordPress, Python,
              Laravel or any Custom CMS.
            </p>

            <Link
              href="#plans"
              class="text-lg capitalize px-8 py-3 bg-[#212529] hover:bg-white hover:text-[#212529] rounded text-white font-medium"
            >
              get started
            </Link>
          </div>

          <div class="mx-auto">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a6636038-706e-43bb-cc80-4c21cdb19800/public"
              alt="support"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
