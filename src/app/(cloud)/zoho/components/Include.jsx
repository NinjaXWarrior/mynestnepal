import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Include() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#ffffff]">
      <div class="container mx-auto">
        <div class="grid sm:grid-cols-2 md:grid-cols-2">
          <div>
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              All Plans Include
            </p>
          </div>
          <div>
            <p class="leading-relaxed mx-5 text-[#1D2A3B] md:text-left">
              Business Email and Collaboration tools made for your business, by
              a company that respects your privacy.
            </p>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/13a4653e-bad8-44f0-ebef-aa73f99af300/public"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">Zoho Mail</p>
              <p class="leading-relaxed my-5">
                Secure, feature rich email for your business
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a2db4746-216f-42c6-f4c7-933cd083ce00/public"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl px-3 py-3">
                Zoho Cliq
              </p>
              <p class="leading-relaxed my-5">
                Instant messaging app for your team interactions
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/e3735b58-4120-41ea-6eed-b5a8fc9f3300/public"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl px-3 py-3">
                Zoho Workdrive
              </p>
              <p class="leading-relaxed my-5">
                File storage and content collaboration platform for teams
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/0fc58a6f-8679-4b01-ae11-04221344fa00/public"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl px-3 py-3">
                Zoho Docs
              </p>
              <p class="leading-relaxed my-5">
                Online word processing tool with real-time collaboration
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/da3f04d6-a00f-4aa4-a918-129580a84300/public"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl px-3 py-3">
                Zoho Connect
              </p>
              <p class="leading-relaxed my-5">
                Social Intranet that lets your organization communicate and work
                together efficiently
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8677976f-8d4e-413f-9d7d-fb9cb2720500/public"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl px-3 py-3">
                Zoho Meetings
              </p>
              <p class="leading-relaxed my-5">
                Web conferencing solution to host online meetings
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Include;
