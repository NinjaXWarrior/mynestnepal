import Link from "next/link";
import React from "react";

function SupportAndGuidance() {
  return (
    <section class="flex items-center justify-center bg-[#83c0fc] max-w-full mt-20">
      <div class="w-[88%] py-2 container mx-auto">
        <div class="flex w-full flex-row justify-center pt-16">
          <div class="grid flex-col justify-between h-[full] lg:w-[50%]">
            <div class="md:text-[1rem] bold">SUPPORT AND GUIDANCE</div>
            <div class="mt-0 w-[95%] tracking-tighter xl:text-[4rem]/[4.5rem] text-[3rem]/[3.5rem] font-semibold font-['source_serif_pro'] ">
              Expert Help for beginners, pros and just about anyone.
            </div>
            <div class="flex flex-row lg:grid mt-7 lg:mt-0 xl:grid-cols-2 h-fit justify-between w-fit lg:w-[80%]">
              <div class="left flex flex-col">
                <Link href="tel:+977-9815-111199" target="_blank">
                  <div class="flex items-center py-2 pr-5">
                    <img
                      class="h-4 md:h-5 pr-2 md:pr-3"
                      src="https://images.ctfassets.net/5lv3g04vvf0c/3wLksAxNyi31FhKlitpZRo/5232fe63689b36798c4e3a59b97cc9ab/calliconpng_3x.png"
                      alt="Get support and guidance from Nest Nepal Top Consultant"
                    />
                    <span class="text-xl lg:text-2xl font-bold">
                      981-511-1199
                    </span>
                  </div>
                </Link>
                <Link href="tel:+977-01-5917627" target="_blank">
                  <div class="flex items-center py-2">
                    <img
                      class="h-4 md:h-5 pr-2 md:pr-3"
                      src="https://images.ctfassets.net/5lv3g04vvf0c/3wLksAxNyi31FhKlitpZRo/5232fe63689b36798c4e3a59b97cc9ab/calliconpng_3x.png"
                      alt="Phone"
                    />
                    <span class="text-xl lg:text-2xl font-bold">
                      01-591-7627
                    </span>
                  </div>
                </Link>
              </div>
              <div class="right ml-7 lg:ml-0">
                <Link
                  href="https://api.whatsapp.com/send?phone=9779815111199"
                  target="_blank"
                >
                  <div class="flex items-center py-2">
                    <img
                      class="h-4 md:h-5 pr-2 md:pr-3"
                      src="https://images.ctfassets.net/5lv3g04vvf0c/4S6HW5B16cROmzaHC3RhBc/1ae281f187513bbcff93919bc082df82/chatbubbleiconpng_3x.png"
                      alt="Chat"
                    />
                    <span class="text-xl lg:text-2xl font-bold">Chat</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-center h-[150%] w-[50%]">
            <img
              class="hidden md:flex h-[80%]"
              alt="Nest Nepal Support"
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/6596b3ff-6c31-4120-0c16-3bb08c9e5900/public"
            />
          </div>
        </div>
        <div class="flex pb-10 flex-col mt-10 md:flex-row">
          <div class="mb-10">
            <div class="w-[80%]">
              <h3 class="font-bold mb-4 text-xl">24/7 Support</h3>
              <span class="text-lg text-gray-700">
                Every NestNepal account comes with free 24/7 chat and phone
                support.
              </span>
            </div>
          </div>
          <div class="mb-10">
            <div class="w-[80%]">
              <h3 class="font-bold mb-4 text-xl">
                Expert 1:1 Building Guidance
              </h3>
              <span class="text-lg text-gray-700">
                Get free Deployment and Migration Support for the first time you
                deploy.
              </span>
            </div>
          </div>
          <div class="">
            <div class="w-[80%]">
              <h3 class="font-bold mb-4 text-xl">Beyond Limits</h3>
              <span class="text-lg text-gray-700">
                Get Unlimited Domains, SSD storage, Bandwidth, and Deployment
                Support.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SupportAndGuidance;
