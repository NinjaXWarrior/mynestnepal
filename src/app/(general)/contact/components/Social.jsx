import Link from "next/link";
import React from "react";

function Social() {
  return (
    <section class="container px-4 lg:px-16 py-20">
      <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
        <div class="mx-auto">
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/65220876-4cd5-4338-4702-5f787c348000/public"
            alt="collaboration"
            loading="lazy"
          />
        </div>

        <div>
          <p class="font-light tracking-widest">SOCIAL MEDIA</p>
          <p class="my-5 font-black text-[#1D2A3B] text-5xl font-['source_serif_pro'] leading-[42px] md:leading-[72px] tracking-wider">
            Connect with us
          </p>

          <span class="mr-3">
            <Link href="http://facebook.com/nestnepalofficial">
              <i class="fa-brands fa-facebook-f fa-2x text-blue-500 cursor-pointer"></i>
            </Link>
          </span>
          <span class="mr-3">
            <Link href="http://twitter.com/nestnepalofficial">
              <i class="fa-brands fa-twitter fa-2x text-blue-500 cursor-pointer"></i>
            </Link>
          </span>
          <span class="mr-3">
            <Link href="https://www.linkedin.com/company/nestnepalofficial">
              <i class="fa-brands fa-linkedin-in fa-2x text-blue-500 cursor-pointer"></i>
            </Link>
          </span>
          <span class="mr-3">
            <Link href="https://instagram.com/nestnepalofficial">
              <i class="fa-brands fa-instagram fa-2x text-blue-500 cursor-pointer"></i>
            </Link>
          </span>
        </div>
      </div>
    </section>
  );
}

export default Social;
