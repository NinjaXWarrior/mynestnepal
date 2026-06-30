"use client";

import Button from "@/components/reusables/Button";
import { GoogleIcon } from "@/icons/google/Google";
import Image from "next/image";
import { useState } from "react";

const CHAT_BASE_URL = "https://chat.nestnepal.com";
const CHAT_TOKEN    = "4XtyhyB3iqQd4VMdKRu4vidM";

function triggerChatwoot(setLoading) {
  // Already loaded — toggle immediately
  if (window.$chatwoot && typeof window.$chatwoot.toggle === "function") {
    window.$chatwoot.toggle();
    return;
  }

  setLoading(true);

  let opened = false;
  let poll;

  const openChat = () => {
    if (opened) return;
    opened = true;
    if (poll) clearInterval(poll);
    window.removeEventListener("chatwoot:ready", openChat);
    setLoading(false);
    window.$chatwoot.toggle();
  };

  window.addEventListener("chatwoot:ready", openChat);

  // Script already in DOM (floating button may be loading) — just wait
  if (document.querySelector(`script[src*="${CHAT_BASE_URL}"]`)) {
    poll = setInterval(() => {
      if (window.$chatwoot && typeof window.$chatwoot.toggle === "function") {
        openChat();
      }
    }, 300);
    return;
  }

  // First ever load — inject SDK
  window.chatwootSettings = {
    position: "right",
    type: "standard",
    launcherTitle: "Chat with us",
  };

  const script = document.createElement("script");
  script.src   = `${CHAT_BASE_URL}/packs/js/sdk.js`;
  script.defer = true;
  script.async = true;
  document.head.appendChild(script);

  script.onerror = () => {
    setLoading(false);
    window.removeEventListener("chatwoot:ready", openChat);
  };

  script.onload = () => {
    if (!window.chatwootSDK) { setLoading(false); return; }
    window.chatwootSDK.run({ websiteToken: CHAT_TOKEN, baseUrl: CHAT_BASE_URL });

    poll = setInterval(() => {
      if (window.$chatwoot && typeof window.$chatwoot.toggle === "function") {
        openChat();
      }
    }, 300);
  };
}

const ContactPlan = () => {
  const [chatLoading, setChatLoading] = useState(false);

  const handleChat = () => triggerChatwoot(setChatLoading);

  return (
    <div className="container  py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-8 ">
        <div className="row-span-2 grid grid-rows-2 justify-between bg-[#E6F5FF] rounded-xl">
          <div className=" flex flex-col justify-center items-center max-w-full lg:max-w-87.5">
            <div>
              {" "}
              <Image
                src="/images/optimized/contact/live.svg"
                height={60}
                width={60}
                alt="live"
              />
              <p
                className={
                  "font-semibold text-lg sm:text-2xl leading-9 pt-6  "
                }
              >
                Live Chat
              </p>
              <p
                className={
                  "font-normal text-sm sm:text-base leading-6 text-[#393939] sm:py-2 max-w-70 "
                }
              >
                Don't hesitate to reach out to us - whether by email, WhatsApp,
                or AI chat.
              </p>
              <div className={"flex mt-4 "}>

                <Button onClick={handleChat} variant="blackbg" disabled={chatLoading}>
                  {chatLoading ? "Loading…" : "Chat Now"}
                </Button>
              </div>
            </div>
          </div>
          <div className="rounded-xl flex justify-end items-end ">
            <Image
              src="/revamp/contact/livechat.webp"
              height={490}
              width={490}
              alt="phone"
              className="rounded-xl pt-0 p-2"
            />
          </div>
        </div>

        <div className="bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] px-5 bg-cover bg-center w-full h-93.75 rounded-xl">
          <h3
            className={
              "font-semibold text-lg sm:text-xl md:text-2xl leading-9 tracking-wide text-center text-[#ffffff] pt-10 "
            }
          >
            Suggest feedback
          </h3>

          <div className="p-4 mt-4 bg-white rounded-[9px] max-w-90 mx-auto ">
            <div className="flex justify-between items-center gap-4">
              <GoogleIcon className="size-7" />

              <div className="flex gap-1 items-center">
                {[...Array(5)].map((_, index) => (
                  <svg key={index} width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.7702 0.198438C5.85862 -0.0655605 6.23203 -0.0655613 6.32044 0.198437L7.57588 3.94709C7.61519 4.06445 7.72462 4.14396 7.84839 4.14507L11.8015 4.18067C12.0799 4.18318 12.1953 4.53831 11.9715 4.70398L8.79432 7.05636C8.69485 7.13001 8.65305 7.25866 8.69023 7.37671L9.87796 11.1474C9.96161 11.4129 9.65952 11.6324 9.43281 11.4708L6.21374 9.17599C6.11296 9.10414 5.97769 9.10414 5.87691 9.17599L2.65784 11.4708C2.43113 11.6324 2.12904 11.4129 2.21268 11.1474L3.40041 7.37671C3.4376 7.25866 3.3958 7.13001 3.29633 7.05636L0.119101 4.70398C-0.104655 4.53831 0.0107343 4.18318 0.289133 4.18067L4.24226 4.14507C4.36603 4.14396 4.47546 4.06445 4.51477 3.94709L5.7702 0.198438Z" fill="#FFC107" />
                  </svg>
                ))}
              </div>

            </div>
            <div className="my-3 text-sm">
              <p>The team at Nest Nepal helped me set up my WordPress hosting, and the entire process was smooth. I am very satisfied with their customer service and quick support. I highly recommend Nest to anyone looking </p>

            </div>

            <div className="flex gap-4 items-center">
              <div className="size-7 rounded-full bg-blue-600"></div>
              <p>Krishna Dhakal</p>
            </div>


          </div>
          <div className="flex justify-center font-medium items-center gap-2 mt-4 text-white">
            <button>Send A Review</button>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.33203 8.00065H12.6654M7.9987 12.6673L12.6654 8.00065L7.9987 3.33398" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
        </div>

        <div className=" bg-cover bg-center w-full p-8 h-93.75 bg-[#E6F5FF] rounded-xl">

          <div className="">
            <Image
              src="/revamp/contact/books.webp"
              height={163}
              width={120}
              alt="email"
              className=""
            />
          </div>
          <h3
            className={
              "font-semibold text-lg sm:text-xl md:text-2xl leading-6 tracking-wide  text-[#212121] pt-10 "
            }
          >
            Knowledge Base
          </h3>
          <p className={"font-normal mb-4 text-sm sm:text-base max-w-62.5 leading-6 text-[#393939] py-2 "}>
            Don't hesitate to reach out to us -
            whether by email, WhatsApp, or AI
            chat.
          </p>

          <Button onClick={handleChat} variant="blackbg" disabled={chatLoading}>
            {chatLoading ? "Loading…" : "Chat Now"}
          </Button>
        </div>

        <div className="col-span-1 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 bg-linear-to-r from-[#EFF8F7] to-[#F7F8FA33] to-20% rounded-xl ">
          <div className=" flex flex-col justify-center py-10 pl-10">
            <div>
              <p
                className={
                  "font-semibold text-lg sm:text-2xl leading-9 text-black "
                }
              >
                Contact Us
              </p>
              <p
                className={
                  "font-normal text-sm sm:text-base leading-6 text-[#393939] py-2 max-w-65.25 "
                }
              >
                Our Team is Ready to Assist You - Dial Our Number for Instant
                Support and Solutions.
              </p>
              <div className="flex mt-3">

                <Button
                  href={"tel:+977-981-511-1199"}
                  variant="blackbg"
                  className=""
                >
                  Call Now
                </Button>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className=" absolute h-23.75 w-23.75 hidden lg:flex items-center justify-center rounded-full bg-white shadow-[0px_4px_4px_0px_#00000014] top-5 left-1/2 -translate-x-1/2 sm:left-[-3%]">
              <Image
                src="/images/optimized/contact/cont.png"
                height={65}
                width={65}
                alt="icon"
                className="contact image"
              />
            </div>
            <div className="lg:flex hidden md:mt-0">
              <Image
                src="/revamp/contact/guys.webp"
                height={300}
                width={350}
                alt="background"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPlan;
