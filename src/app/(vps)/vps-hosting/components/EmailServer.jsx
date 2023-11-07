import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function EmailServer() {
  return (
    <section class="px-4 lg:px-16 py-20 container mx-auto">
      <div class="grid lg:grid-cols-2 gap-16 2xl:gap-28 items-center">
        <div>
          <p class="mb-4 tracking-wider text-sm">Email Server</p>

          <p
            class={
              "mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Boom Shakalala, Your Mail & Your Choice !
          </p>

          <p class="mb-8 md:text-xl leading-[26px] md:leading-[36px] text-[#1d2a3b]">
            Set up and fully control your own email server. Run unlimited
            mailboxes and addresses for your business or clients.
          </p>

          <Link href="#plans">
            <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
              Get Started
            </button>
          </Link>
        </div>

        <div>
          <img
            src="/images/Nest/14.png"
            alt="Vps hosting from nest nepal will help you have the full control over your own email server"
            class="mx-auto"
          />
        </div>
      </div>
    </section>
  );
}

export default EmailServer;
