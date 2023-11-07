import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function WeHelpYou() {
  return (
    <section class="px-4 lg:px-16 py-auto md:pb-0 bg-[#605DA8]">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p
              class={
                "font-black text-[#ffffff] text-4xl md:text-5xl leading-[42px] md:leading-[62px] py-8 " +
                sourceserifprofont
              }
            >
              Our support team is responsible and always ready to assist.
            </p>

            <p class="text-base leading-relaxed mt-5 mb-8 font-light text-[#ffffff]">
              The engineers at Nest Nepal are accessible around the clock to go
              over your needs and recommend the most suitable solution for you.{" "}
              <br /> <br />
              Our goal is to ensure customer satisfaction, not to push
              unnecessary products. Additionally, all of our consultants are
              also trained in support, so they are capable of comprehending your
              needs and clarifying your choices.
            </p>
            <Link
              href="#plans"
              type="button"
              class="px-12 py-2.5 text-lg capitalize font-medium bg-black hover:bg-gray-900 text-white"
            >
              check plans
            </Link>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b52d5193-cc98-467e-7307-16806e209500/public"
              alt="Our support team is responsible and always ready to assist."
              class="ml-auto mb-auto pt-3"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WeHelpYou;
