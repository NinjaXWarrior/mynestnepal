import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <div className="bg-[#92BEF7]">
      <section class="container py-20 lg:py-28 px-4 lg:px-16 text-black  grid md:grid-cols-2">
        <div class="mr-10">
          <p class="tracking-widest font-extralight mt-10 text-lg">
            CONTACT OUR SUPPORT TEAM
          </p>
          <br />
          <p class="font-black text-4xl">We're here 24/7</p>
          <br />
          <p class="font-light mb-7">
            Reach out with your questions, concerns and challenges. Or just to
            say hi. We’ll be happy to chat and help.
          </p>
          <br />
          <Link
            class="px-12 py-3 text-lg capitalize font-medium bg-[#1D2A3B] hover:bg-gray-900 text-white cursor-pointer"
            href="https://chat.nestnepal.com/widget?website_token=4XtyhyB3iqQd4VMdKRu4vidM"
            target="_blank"
          >
            Chat Now
          </Link>
          <br />
          <h2 class="mt-10 font-semibold text-2xl">
            Call <span class="underline">+977-9815111199</span>
          </h2>
          <h2 class="mt-4 font-semibold text-2xl">
            Call <span class="underline">01-5917627</span>
          </h2>

          <br />
          <p class="font-thin tracking-wider">
            International calling fees may apply
          </p>
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5ef52105-4893-4f39-01a5-8ef3ef84f700/public"
            alt="hero image"
            class=""
          />
        </div>
      </section>
    </div>
  );
}

export default Hero;
