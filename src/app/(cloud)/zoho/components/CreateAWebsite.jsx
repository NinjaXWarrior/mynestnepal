import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function CreateAWebsite() {
  return (
    <section class="lg:px-16 pt-16 pb-0 flex flex-col grow-0 justify-center items-center">
      <div class="container mx-auto md:4/4">
        <div class="mx-auto flex flex-col gap-4 items-center pb-12">
          <p class="text-center font-bold text-4xl font-['source_serif_pro'] flex gap-4 flex-col sm:flex-row sm:items-center">
            Conversations are just a click away
          </p>
          <p class="md:text-center text-xl text-[#2A2A2A] font-[500]">
            Connect effortlessly with colleagues using the business
            communication tools in Zoho Workplace. Share emails with your
            coworkers to cut down on inbox clutter, follow up with them over
            chat, or spark group-wide discussions via forums.
          </p>
        </div>

        <div class="flex w-full justify-center mb-14">
          <video
            src="/video/zoho/zoho_video.mp4"
            type="video/webm"
            autoPlay
            muted
            auto
          />
        </div>
      </div>
    </section>
  );
}

export default CreateAWebsite;
