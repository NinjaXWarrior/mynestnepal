import Link from "next/link";
import React from "react";

function UsersStory() {
  return (
    <section class="bg-[#212529] text-white">
      <div class="grid md:grid-cols-2 items-center">
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/139ad290-a505-4ed4-eb9f-6dd54af89e00/public"
            alt="Nest Nepal hosting services are used by thousands of people and they trust our service and believe in our vision."
            class="mx-auto"
          />
        </div>
        <div class="p-8 text-center">
          <p class="mb-4 font-medium">User's Story</p>
          <p class="text-3xl md:text-5xl font-bold font-['source_sans_pro'] mb-5">
            “Great Experience with the Team and the Services provided. Positive
            and forward-looking Team to help their customers. I must go with 5/5
            here!”
          </p>
          <div class="text-lg mb-8">
            <p class="font-medium">Madhav</p>
            <p class="font-light">Nest Nepal User</p>
          </div>
          <Link
            href="https://www.trustpilot.com/review/nestnepal.com"
            class="py-2 pl-8 pr-4 border-2 flex items-center gap-2 w-fit mx-auto"
            target="_blank"
          >
            Read More
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
              ></path>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default UsersStory;
