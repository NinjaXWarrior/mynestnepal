import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function CreateAWebsite() {
  return (
    <section class="lg:px-16 pt-16 pb-0 flex flex-col grow-0 justify-center items-center">
      <div class="container mx-auto md:4/4">
        <div class="mx-auto flex flex-col gap-4 items-center pb-12">
          <h3 class="text-center font-bold text-4xl font-['source_serif_pro'] flex gap-4 flex-col sm:flex-row sm:items-center">
            Conduct HD video meetings
          </h3>
          <p class="md:text-center text-xl text-[#2A2A2A] font-[500]">
            Host HD video conferences with Google Meet for up to 250
            participants within or outside your team. Get great features like
            built-in screen-sharing, automatic focus on whoever is speaking,
            intelligent muting to prevent background noise.
          </p>
        </div>

		<div class="flex w-full justify-center">
          <video
            src="/video/gsuite/gsuite_video.webm"
            type="video/webm"
            autoPlay
            loop
          />
        </div>

        {/* <div class=" py-14 grid md:grid-cols-2 gap-x-16 gap-y-10">
          <div class="flex flex-col flex-wrap">
            <div>
              <Image
                src="/images/other/microsoft.jpg"
                width={800}
                height={800}
                alt=""
              />
            </div>
            <div>
              <p class="mt-4 uppercase tracking-wider text-[14px]">
                office 365
              </p>
            </div>
            <div class="">
              <p class="mt-3 text-6xl font-bold font-['source_serif_pro'] text-[#1D2A3B] max-w-[500px]">
                Microsoft 365 has you covered
              </p>
            </div>
            <div>
              <p class="my-5 leading-relaxed max-w-[500px] text-[17px]">
                The best tools. Your best team. The world at your fingertips.
                Microsoft 365 empowers your employees to do their best work from
                anywhere in the world, together in one place.
              </p>
            </div>
            <div>
              <Link href="/microsoft-office-365">
                <button class="w-fit flex text-center py-3 px-8 bg-primaryBlue text-white rounded-sm font-medium capitalize transition ease-in duration-200 hover:scale-105">
                  Get Office
                  <ArrowRight className="ms-3" />
                </button>
              </Link>
            </div>
          </div>

          <div class="flex flex-col flex-wrap">
            <div>
              <Image
                src="/images/other/zoho.jpg"
                width={800}
                height={800}
                alt=""
              />
            </div>
            <div>
              <p class="mt-4 uppercase tracking-wider text-[14px]">
                zoho Workplace
              </p>
            </div>
            <div>
              <p class="mt-3 text-6xl font-bold font-['source_serif_pro'] text-[#1D2A3B] max-w-[500px]">
                Your life's work powered by Zoho
              </p>
            </div>
            <div>
              <p class="my-5 leading-relaxed max-w-[500px] text-[17px]">
                A unique and powerful software suite to transform the way you
                work. Designed for businesses of all sizes, built by a company
                that values your privacy.
              </p>
            </div>
            <div>
              <Link href="/zoho">
                <button class="w-fit flex text-center py-3 px-8 bg-primaryBlue text-white rounded-sm font-medium capitalize transition ease-in duration-200 hover:scale-105">
                  Get Zoho
                  <ArrowRight className="ms-3" />
                </button>
              </Link>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}

export default CreateAWebsite;
