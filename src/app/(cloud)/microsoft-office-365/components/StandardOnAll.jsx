import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function StandardOnAll() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-4 text-sm tracking-wider">Apps & Extensions</p>

            <p
              class={
                "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Comprehensive Suite of Applications
            </p>

            <p class="mb-8 md:text-xl">
              Microsoft Office 365 provides a comprehensive suite of
              productivity applications, including Word, Excel, PowerPoint,
              Outlook, OneNote, and more. This allows you to have all the
              essential tools for creating, editing, and collaborating on
              various types of documents.
            </p>

            <Link href="#plans">
              <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                Get Started
              </button>
            </Link>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/fa16cbbf-e40f-429e-025e-e778a8771c00/public"
              alt="Get all the Comprehensive Suite of Applications from Microsoft 365 in Nepal only from Nest Nepal"
              class="mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default StandardOnAll;
