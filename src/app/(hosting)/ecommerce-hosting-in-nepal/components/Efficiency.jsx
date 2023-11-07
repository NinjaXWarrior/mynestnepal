import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Efficiency() {
  return (
    <>
      <section class="container mx-auto px-4 lg:px-16 py-20 bg-white text-black">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <img
              src="/images/ecom/19.png"
              alt="Nest Nepal eCommerce Hosting are highly scalable, Efficient and are Guaranteed with 100%
				Uptime."
              class="mx-auto"
              loading="lazy"
            />
          </div>
          <div>
            <p class="text-sm tracking-wider mb-4">Efficiency</p>
            <p
              class={
                "mb-5 font-black text-4xl md:text-6xl leading-[36px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Your eCommerce, Your Business
            </p>

            <p class="leading-relaxed mb-8">
              The eCommerce Hosting in Nepal Plans are made in Such a way that
              they are highly scalable, Efficient and are Guaranteed with 100%
              Uptime. This means that your{" "}
              <span class="font-semibold">Hosting Server</span> never goes down.
            </p>
            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section class="container mx-auto px-4 lg:px-16 mb-10 bg-white text-black">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="text-sm tracking-wider mb-4">Robust Security</p>
            <p
              class={
                "mb-5 font-black text-4xl md:text-6xl leading-[36px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              No Worry About Your Online Business
            </p>

            <p class="leading-relaxed mb-8">
              Ecommerce hosting prioritize the security of online stores. We
              employ advanced security measures such as SSL certificates,
              encryption, and secure payment gateways to protect customer data
              and prevent unauthorized access. This ensures a safe and secure
              shopping experience for customers, building trust and confidence
              in your ecommerce website.
            </p>
            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>

          <div>
            <img
              src="/images/ecom/23.png"
              alt="Donot Worry About Your Online Business with nest nepal hosting because we employ advanced security measures such as SSL certificates, encryption, and secure payment gateways to protect customer data and prevent unauthorized access."
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Efficiency;
