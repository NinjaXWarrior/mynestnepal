"use client";

import Image from "next/image";
import ContactButton from "../ui/Button";

export default function Sales() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 lg:px-24 lg:py-10">
      <div className="bg-gray-100 rounded-2xl overflow-hidden pb-0 lg:pb-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 py-8 px-4 md:px-0 md:pl-8 lg:pl-12 lg:py-12">
          <div className="flex-1 max-w-2xl text-center lg:text-left">
            <Image
              src="/ads/salesicon.png"
              alt="Sales"
              width={290}
              height={40}
              className="mb-6 mx-auto  lg:mx-0"
            />

            <h1 className="text-lg lg:text-3xl font-bold text-gray-900 mb-6 leading-tight max-w-3xl mx-auto lg:mx-0 font-helvetica-display">
              Prefer to talk to sales directly?
            </h1>

            <p className="text-base text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              तपाईंको company को unique requirements अनुसार <br /> तयार गरिएको
              solution सँग efficiency र collaboration <br /> maximize गर्नुहोस्।
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
  
              <div className="max-w-xs">
                <ContactButton
                variant="green"
                iconSrc="/ads/whatsapp.png"
                  iconClassName="size-5!"
                text="Contact Sales"
                  size="big"
                onClick={() =>
                  window.open("https://wa.me/9779815111199", "_blank")
                }
              />
              </div>
              <div className="hidden sm:block w-full h-px sm:h-full sm:w-px bg-gray-900 opacity-40" />

              <button onClick={() =>
                window.open("tel:+9779815111199", "_blank")
              } className="text-sm cursor-pointer hover:underline hover:text-blue-500 sm:text-base font-medium text-gray-900">
                Call: +977 981-511-1199
              </button>
            </div>
          </div>
          <div className="lg:hidden relative w-full sm:mt-8 -mb-8 flex justify-center">
            <Image
              src="/ads/demo_min.webp"
              alt="Sales representative"
              width={380}
              height={380}
              className="object-contain scale-110"
              priority
            />
          </div>
          {/* Desktop Image Section */}
          <div className="hidden lg:flex flex-1 items-center  justify-end relative h-96 w-full pt-4">
            <div className="relative z-10">
              <Image
                src="/ads/demo_min.webp"
                alt="Sales representative"
                width={620}
                height={520}
                className=" object-cover "
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
