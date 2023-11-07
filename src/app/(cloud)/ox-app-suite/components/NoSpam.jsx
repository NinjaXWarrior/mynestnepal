import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function NoSpam() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-4 uppercase tracking-widest">ox app suite</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Say no to Spams 🙂
            </p>

            <p class="mb-8 md:text-xl md:leading-relaxed">
              With OX App Suite, you can say goodbye to spam emails and enjoy a
              secure inbox. Our suite offers robust anti-spam, antivirus,
              anti-phishing, one-click encryption, and a variety of other
              security features. Choose from a wide range of options to
              safeguard your emails. Experience peace of mind with OX App Suite
              today!
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Pricing
              </button>
            </Link>
          </div>
          <div>
            <img
              src="/images/Nest/14.png"
              alt="no spam"
              loading="lazy"
              class="mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default NoSpam;
