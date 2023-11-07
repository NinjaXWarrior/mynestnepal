import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Include() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#ffffff]">
      <div class="container mx-auto md:4/4">
        <div class="grid sm:grid-cols-2 md:grid-cols-2">
          <div>
            <p
              class={
                "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
              id="features"
            >
              All Plans Include
            </p>
          </div>
          <div>
            <p class="leading-relaxed mx-5 text-[#1D2A3B] md:text-left">
              A flexible, innovative solution for people and businesses with
              superior support and technical assistance to achieve more. Get
              Google WorkSpace for Improved Team Collaboration & Stay worry-free
              always.
            </p>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/01040ed7-782c-4a63-b062-dcce51971400/public"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">Google Drive</p>
              <p class="leading-relaxed my-5">
                Store and organise files effortlessly over the cloud.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b3ed246c-4816-4ce6-99c7-bd5341835a00/public"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">Google Docs</p>
              <p class="leading-relaxed my-5">
                Create, Edit & Share Documents on the Go either Online or
                Offline.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8d75444d-24d6-41a1-c069-537daafe9300/public"
                alt="office 365"
                width="95px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">Google Calender</p>
              <p class="leading-relaxed my-5">
                Schedule your Meetings & Manage your time.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a418ff60-9a17-4722-cbd5-8f315f071b00/public"
                alt="office 365"
                width="130px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">Google Sheets</p>
              <p class="leading-relaxed my-5">
                Build, Edit & Share Spreadsheets Online or Offline.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/82ca2e55-c6e2-4762-8525-0b0eab83e000/public"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">Google Chat</p>
              <p class="leading-relaxed my-5">
                Real time, Real Conversation with Chat.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
            <div>
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/bb764718-37a6-439c-07e4-a1106b29c300/public"
                alt="office 365"
                width="70px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">Google Slides</p>
              <p class="leading-relaxed my-5">
                Present your ideas with google slides and stay on top in
                business
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Include;
