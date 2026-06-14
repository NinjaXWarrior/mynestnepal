import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section className="px-4 lg:px-16 py-28 bg-[#84c0fc] text-[#212529] text-center">
      <p className="font-black text-4xl md:text-6xl font-['source_serif_pro'] capitalize text-[#242424]">
        affiliate resources
      </p>

      <p className="my-8 text-xl text-black">
        Refer your friends & earn big commissions! <br />
        Here are the Resources for proudly recommending us.
      </p>

      <Link
        href="https://myaccount.nestnepal.com/affiliates.php"
        className="bg-black text-white px-12 py-3 capitalize rounded text-lg"
      >
        join affiliate
      </Link>
    </section>
  );
}

export default Hero;
