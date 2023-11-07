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
                "font-black text-[#1D2A3B] text-4xl md:text-4xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              Why Microsoft Office 365?
            </p>
          </div>
          <div>
            <p class="leading-relaxed mx-5 text-[#1D2A3B] md:text-left">
              There are several reasons why you should consider choosing
              Microsoft Office 365. Such as Comprehensive Suite of Applications,
              Cloud-Based Accessibility, Real-Time Collaboration, Regular
              Updates and New Features, Integration with Other Microsoft
              Services, etc.
            </p>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-10 py-5 items-center">
            <div>
              <img
                src="https://www.znetlive.com/images/word-logo-of.svg"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">
                Create Visually Rich Publications
              </p>
              <p class="leading-relaxed my-5">
                With this PC only app, precisely layout and style pictures,
                text, calendars, and border.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-10 py-5 items-center">
            <div>
              <img
                src="https://www.znetlive.com/images/excel-logo-ms.svg"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">
                Flexible Subscription Model
              </p>
              <p class="leading-relaxed my-5">
                Office 365 offers various subscription plans, allowing you to
                choose the most suitable option.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-10 py-5 items-center">
            <div>
              <img
                src="https://www.znetlive.com/images/powerpoint-logo-ms.svg"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">Always Up-to-Date</p>
              <p class="leading-relaxed my-5">
                With Office 365, you have access to the latest versions of
                Microsoft Office applications.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-10 py-5 items-center">
            <div>
              <img
                src="https://www.znetlive.com/images/team-logo-sm.svg"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl ">
                Video Conferencing
              </p>
              <p class="leading-relaxed my-5">
                Meet via virtual meetings, chats, video conferences that will
                help you stay connected with your team.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-10 py-5 items-center">
            <div>
              <img
                src="https://www.znetlive.com/images/outlock-logo-ms.svg"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">
                Business Email and Calendar
              </p>
              <p class="leading-relaxed my-5">
                Your email, calendar, contacts and tasks at one place.
              </p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-10 py-5 items-center">
            <div>
              <img
                src="https://www.znetlive.com/images/SharePoint-logo.svg"
                alt="office 365"
                width="100px"
              />
            </div>
            <div>
              <p class="font-black text-[#1D2A3B] text-xl">
                Store and Share Files
              </p>
              <p class="leading-relaxed my-5">
                With SharePoint, share and manage content, knowledge, and
                applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Include;
