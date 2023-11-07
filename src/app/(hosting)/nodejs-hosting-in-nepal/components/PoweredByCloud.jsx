import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function PoweredByCloud() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/255343ee-62a5-41fa-d2bf-c772bf988400/public"
              alt="Your Online Store powered by Cloud"
              class="mx-auto"
              loading="lazy"
            />
          </div>

          <div>
            <p class="mb-4 tracking-wider text-sm">eCommerce Business</p>
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Your Online Store powered by Cloud Nodejs.
            </p>

            <p class="leading-relaxed mt-5 mb-8 font-light">
              Searching for reliable hosting? Choose Node.js! It's fast,
              scalable, and flexible—perfect for e-commerce. Node.js'
              asynchronous nature enables simultaneous requests, delivering
              speed and responsiveness. Scale effortlessly as your business
              grows. Its modular architecture and packages make it efficient and
              scalable.
              <br />
              <br />
              Integrates seamlessly with e-commerce platforms, enhancing
              functionality for inventory, payments, and orders. Flexible
              scaling options and robust security measures handle high traffic
              volumes. Elevate your e-commerce business with Node.js
              hosting—speed, scalability, and success await!
            </p>
            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PoweredByCloud;
