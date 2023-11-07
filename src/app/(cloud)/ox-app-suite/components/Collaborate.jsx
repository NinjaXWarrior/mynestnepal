import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Collaborate() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div class="mx-auto">
            <img src="/images/Nest/12.png" alt="collaboration" loading="lazy" />
          </div>

          <div>
            <p class="mb-4 uppercase tracking-widest">collaborate</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Collaborative the way you want.
            </p>

            <p class="mb-8 md:text-xl md:leading-relaxed">
              Experience the power of collaborative productivity with OX App
              Suite. Our suite offers online creation and editing of text
              documents, spreadsheets, and presentations, complete with
              real-time collaboration capabilities. Work together seamlessly and
              enhance productivity like never before. Try OX App Suite today!
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Configure
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Collaborate;
