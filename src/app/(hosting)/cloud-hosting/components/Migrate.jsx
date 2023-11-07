import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Migrate() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-4 text-sm tracking-wider">Transfer To Us</p>
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[48px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Free Migration
            </p>

            <p class="leading-relaxed mt-5 mb-8 font-light">
              We offer a free migration service to help our customers transfer
              their data from their existing hosting provider to our cloud
              platform with ease. Our migration process is designed to minimize
              any downtime or disruptions to your website or application.
            </p>

            <Link href="https://api.whatsapp.com/send?phone=9779815111199">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                WhatsApp Now
              </button>
            </Link>
          </div>

          <div>
            <img
              src="/images/Nest/12.png"
              alt="Nest Nepal offer a free migration service to help our customers transfer their data from their existing hosting provider to our cloud platform with ease."
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Migrate;
