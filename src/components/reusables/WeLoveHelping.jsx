import Link from "next/link";
import React from "react";

function WeLoveHelping() {
  return (
    <section class="w-full bg-[#3066C2]">
      <div class="w-[80%] container mx-auto">
        <div class="flex flex-col md:flex-row xl:flex-row justify-between">
          <div class="left justify-center md:w-[50%] xl:w-[50%] flex flex-col">
            <p class="font-['source_serif_pro'] mt-16 mb-3 text-[#ffffff] text-4xl md:text-5xl">
              Our hosting support team is always available to help.
            </p>
            <p class="my-3 text-[#ffffff] md:text-sm">
              Nest Nepal engineers are available 24/7 to discuss your
              requirements and suggest the best solution for you.
            </p>
            <p class="my-3 text-[#ffffff] md:text-sm">
              We will never sell you something you do not need, and all
              consultants are also support technicians so will be able to
              understand your requirements and explain your options.
            </p>
            <Link href="/contact" class="w-fit">
              <div class="cta mt-3 mb-16">
                <button class="w-fit text-center py-3 px-8 border-2 border-gray text-white hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Contact Now
                </button>
              </div>
            </Link>
          </div>
          <div class="hidden md:flex support-image items-end">
            <img
              src="/images/cloud-hosting/cloud-hero-bg.png"
              alt="we love helping you"
              class="ml-0 h-fit"
            />
          </div>
        </div>
        <div class="bottom"></div>
      </div>
    </section>
  );
}

export default WeLoveHelping;
