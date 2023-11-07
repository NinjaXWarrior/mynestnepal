import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function LeftRight() {
  return (
    <>
      <section class="px-4 lg:px-16 py-20">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <img
                src="/images/cloud-hosting/20.png"
                alt="best nepali hosting"
                class="mx-auto"
                loading="lazy"
              />
            </div>

            <div>
              <p class="mb-4 tracking-wider text-sm">
                Scalable & High Performance
              </p>
              <p
                class={
                  "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Grow Business At Any Scale
              </p>

              <p class="leading-relaxed mt-5 mb-8 font-light">
                Experience scalability and high performance like never before.
                Python hosting harnesses the power of interconnected servers to
                distribute resources dynamically. This ensures your website can
                handle surges in traffic and adapt to evolving demands.
                <br />
                <br />
                Scale your business effortlessly with cloud hosting. Expand your
                online presence without compromising performance. Enjoy the
                benefits of seamless resource allocation and flexibility
                provided by Python hosting. Witness your website effortlessly
                handle increased traffic and adapt to changing demands. Python
                hosting empowers your business to grow without limitations.
                Maximize your online potential today.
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

      <section class="px-4 lg:px-16 py-20">
        <div class="container mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <p class="tracking-wider text-sm">Super Power Python Cloud</p>
              <p
                class={
                  "font-black text-[#1D2A3B] text-4xl md:text-6xl my-5 leading-[48px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                Leverage the power of python cloud hosting
              </p>

              <p class="leading-relaxed mt-5 mb-8 font-light">
                Leverage the power of cloud hosting and unlock the full
                potential of your website or application. With cloud hosting,
                you can ensure uninterrupted performance, even during periods of
                high traffic or unexpected spikes in demand. Embrace the
                scalability and flexibility of the cloud to meet your evolving
                hosting needs.
              </p>
              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>

            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b7e6aec0-2241-4826-92ad-d290815e8700/public"
                alt="leverage the power of cloud hosting"
                class="mx-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LeftRight;
