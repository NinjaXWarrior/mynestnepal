import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section class="px-4 lg:px-16 py-28 bg-[#84c0fc] text-[#212529] text-center">
      <p class="font-black text-4xl md:text-6xl font-['source_serif_pro'] capitalize text-[#242424]">
        affiliate resources
      </p>

      <p class="my-8 text-xl text-black">
        Refer your friends & earn big commissions! <br />
        Here are the Resources for proudly recommending us.
      </p>

      <Link
        href="https://myaccount.nestnepal.com/affiliates.php"
        class="bg-black text-white px-12 py-3 capitalize rounded text-lg"
      >
        join affiliate
      </Link>
    </section>
  );
}

export default Hero;
