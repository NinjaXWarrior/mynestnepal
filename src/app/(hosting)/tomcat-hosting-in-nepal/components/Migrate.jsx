import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Migrate() {
  return (
    <>
      <section class="py-20 container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[48px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Free Migration
            </p>

            <p class="leading-relaxed mt-5 font-light">
              Our team of experts will handle the entire migration process, so
              you don't have to worry about any technical issues. We will ensure
              a seamless transition of your data to our cloud platform, so your
              website or application will be up and running in no time. <br />
              <br /> We understand that downtime can be costly for businesses,
              which is why we aim to keep it to a minimum during the migration
              process. We take data security seriously and ensure that all data
              is encrypted during the migration process to prevent any
              unauthorized access.
            </p>
            <div class="mt-5">
              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Order Now
                </button>
              </Link>
            </div>
          </div>

          <div>
            <img
              src="/images/Nest/12.png"
              alt="woocommerce"
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Migrate;
