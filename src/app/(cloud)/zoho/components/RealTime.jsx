import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function RealTime() {
  return (
    <section class="px-4 lg:px-16 pt-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/3778a469-310c-4adc-cda7-78f6dadd1900/public"
              alt="workplace for zoho icon"
              width="50px"
              loading="lazy"
            />

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Transforming Team Productivity with Integrated CRM Capabilities
            </p>

            <p class="mb-8 md:text-xl leading-relaxed">
              Zoho Workplace goes beyond basic business communication tools by
              providing a comprehensive suite of project management features
              that enable seamless collaboration and efficient task management.
              With Zoho Workplace's project management tools, teams can
              streamline their workflows, track progress, and achieve their
              project goals with ease.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/231525ee-fb95-4159-ff5f-a115b83e3000/public"
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default RealTime;
