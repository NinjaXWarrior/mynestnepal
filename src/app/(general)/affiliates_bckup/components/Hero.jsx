import Link from "next/link";
import React from "react";

function Hero() {
  return (
    <section className="text-white bg-[url('https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/369103cd-e3fc-4177-f7fc-bc0954340800/public')] bg-no-repeat bg-cover">
      <div className="bg-gray-500/50 px-4 lg:px-16 py-20">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-4xl md:text-6xl font-light leading-snug">
              Nepal's Highest Paying Affiliate Program
            </p>
            <p className="mt-4 md:text-xl leading-relaxed font-light">
              Refer visitors to Nest Nepal and earn up to रु.7,250 for each
              qualified sign-up.
              <br />
              It couldn't be more simple. We're proud to be the Best Affiliate
              Program in Nepal.
            </p>
            <div className="mt-4 flex flex-col gap-2 w-fit">
              <Link
                href="https://myaccount.nestnepal.com/affiliates.php"
                className="px-16 py-3 capitalize text-xl bg-[#16c70f] hover:bg-[#46d740] transition duration-300 transition-ease"
              >
                Sign Up 🤝
              </Link>
              <Link
                href="https://myaccount.nestnepal.com/affiliates.php"
                className="px-16 py-3 capitalize text-xl bg-transparent border-[3px] hover:bg-[#16c70f] transition duration-300 transition-ease"
              >
                log in 🔐
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
