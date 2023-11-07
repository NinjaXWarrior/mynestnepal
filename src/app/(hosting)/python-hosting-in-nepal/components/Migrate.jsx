import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Migrate() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="tracking-wider text-sm">Transfer To Us</p>
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[48px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Free Migration
            </p>

            <p class="leading-relaxed mt-5 mb-8 font-light">
              Transfer to Us and experience a seamless migration process. We
              understand that transitioning your website or application from one
              hosting provider to another can be a daunting task. That's why we
              offer a free migration service to ensure a smooth and hassle-free
              transfer to our cloud platform.
              <br />
              <br />
              Take advantage of our free migration service and make the switch
              to our cloud platform effortlessly. Focus on your business while
              we handle the technical aspects of the migration. Our team is
              committed to providing a smooth and efficient transfer experience,
              allowing you to quickly reap the benefits of our reliable and
              scalable cloud hosting platform.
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
              alt="Free Migration"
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
