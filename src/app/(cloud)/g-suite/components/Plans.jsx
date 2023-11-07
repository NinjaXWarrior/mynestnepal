import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Plans() {
  return (
    <section class="px-4 lg:px-5 pb-20 mt-12" id="plans">
      <div class="container mx-auto">
        <div class="mx-auto flex flex-col gap-4 items-center">
          <p
            class={
              "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center " +
              sourceserifprofont
            }
          >
            Get Google WorkSpace with Nest Nepal
          </p>
          <p class="md:text-center text-xl text-[#485c77]">
            Tap into time-saving apps that help you stay on top of your
            calendar, collaborate on files, update your status, and more.
          </p>
        </div>

        <div class="grid md:grid-cols-4 border divide-x mt-16">
          {/* <!-- Business Starter plan starts here --> */}
          <div class="px-8 py-16 bg-[#dcecf9]">
            <h2 class="text-lg font-medium">Business Starter</h2>
            <p class="mt-4 mb-10 text-sm pr-10 font-medium">
              Look professional with a personalised email
            </p>
            <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
              <span class="text-lg">रू.</span>
              499
              <span class="text-lg line-through font-['Poppins'] font-light">
                $6
              </span>
              <span class="text-sm font-[Poppins] font-semibold">/user/mo</span>
            </p>
            <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] text-sm px-1 w-fit">
              With a 1-yr term (25 % savings)
            </p>
            <p class="my-5 text-sm text-gray-500">
              Renews or Migrate at Rs.549/user/mo (billed annually) or
              Rs.666/user/mo (billed <br /> monthly)
            </p>

            <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/business-starter&billingcycle=annually">
              <button
                class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                id="addToCart"
              >
                Add to cart
              </button>
            </Link>

            {/* <!-- Business starter plan features start here --> */}
            <div class="mt-8 space-y-8">
              <div>
                <h3 class="font-semibold">Storage</h3>

                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/01040ed7-782c-4a63-b062-dcce51971400/public"
                      loading="lazy"
                      width="28px"
                      alt="Google drive"
                    />
                    <p class="text-sm">
                      <span class="font-semibold">30 GB</span> Cloud Storage
                    </p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold">Communicate</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/26423fd2-5994-4273-a720-02bec958a500/public"
                      loading="lazy"
                      width="28px"
                      alt="G-mail"
                    />
                    <p class="text-sm">
                      Secured & Personalized{" "}
                      <span class="font-semibold">Gmail</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8d75444d-24d6-41a1-c069-537daafe9300/public"
                      loading="lazy"
                      width="28px"
                      alt="Google calender"
                    />
                    <p class="text-sm">
                      Always in Track with{" "}
                      <span class="font-semibold">Schedule</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/62817d99-2a67-4541-e864-062a5b76d900/public"
                      loading="lazy"
                      width="28px"
                      alt="Google meet"
                    />
                    <p class="text-sm">
                      HD Video Calls{" "}
                      <span class="font-semibold">(100 Users)</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/82ca2e55-c6e2-4762-8525-0b0eab83e000/public"
                      loading="lazy"
                      width="28px"
                      alt="Google chats"
                    />
                    <p class="text-sm">Gossip Secretly in your Group</p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold">Collaborate</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b3ed246c-4816-4ce6-99c7-bd5341835a00/public"
                      loading="lazy"
                      width="28px"
                      alt="Google docs"
                    />

                    <p class="text-sm">Documents with Google Docs</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a418ff60-9a17-4722-cbd5-8f315f071b00/public"
                      loading="lazy"
                      width="28px"
                      alt="Google sheets"
                    />
                    <p class="text-sm">Data Insights with Google Sheets</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/bb764718-37a6-439c-07e4-a1106b29c300/public"
                      loading="lazy"
                      width="28px"
                      alt="Google slides"
                    />
                    <p class="text-sm">Present with Google Slides</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5302c3a8-70da-40f5-3cd6-57de541b4000/public"
                      loading="lazy"
                      width="28px"
                      alt="Google surveys"
                    />
                    <p class="text-sm">Surveys, To-dos and Many More</p>
                  </li>
                </ul>
              </div>

              <div>
                <h3 class="font-semibold">Control</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/7ae33771-2b00-46d9-e063-6b014d81e700/public"
                      loading="lazy"
                      width="28px"
                      alt="Security & Admin Control"
                    />
                    <p class="text-sm">Basic Security & Admin Control</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/84537750-4615-4edc-3943-83bd23efb400/public"
                      loading="lazy"
                      width="28px"
                      alt="Google endpoint"
                    />
                    <p class="text-sm">Standard Endpoint Management</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* <!-- Business standard plan starts here --> */}
          <div class="px-8 py-16">
            <h2 class="text-lg font-medium">Business Standard</h2>
            <p class="mt-4 mb-16 text-sm font-medium pr-10">
              Get all the tools your team needs to collaborate
            </p>
            <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3 -mt-6">
              <span class="text-lg">रू.</span>
              1,799
              <span class="text-lg line-through font-['Poppins'] font-light">
                $14.40
              </span>
              <span class="text-sm font-[Poppins] font-semibold">/user/mo</span>
            </p>
            <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] text-sm px-1 w-fit">
              With a 1-yr term (25 % savings)
            </p>
            <p class="my-5 text-sm text-gray-500">
              Renews or Migrate at Rs.1,799/user/mo (billed annually) or
              Rs.2,399/user/mo (billed monthly)
            </p>

            <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/business-standard&billingcycle=annually">
              <button
                class="text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300 w-full"
                id="addToCart"
              >
                Add to cart
              </button>
            </Link>

            <div class="mt-8 space-y-8">
              <div>
                <h3 class="font-semibold">Storage</h3>

                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/01040ed7-782c-4a63-b062-dcce51971400/public"
                      loading="lazy"
                      width="28px"
                      alt="Google drive"
                    />
                    <p class="text-sm">
                      <span class="font-semibold">2 TB</span> Cloud Storage
                    </p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold">Communicate</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/26423fd2-5994-4273-a720-02bec958a500/public"
                      loading="lazy"
                      width="28px"
                      alt="G-mail"
                    />
                    <p class="text-sm">Secured & Personalized Gmail</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8d75444d-24d6-41a1-c069-537daafe9300/public"
                      loading="lazy"
                      width="28px"
                      alt="Google calender"
                    />
                    <p class="text-sm">Always in Track with Schedule</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/62817d99-2a67-4541-e864-062a5b76d900/public"
                      loading="lazy"
                      width="28px"
                      alt="Google meet"
                    />
                    <p class="text-sm">
                      HD Video Calls{" "}
                      <span class="font-semibold">(150 Users)</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/82ca2e55-c6e2-4762-8525-0b0eab83e000/public"
                      loading="lazy"
                      width="28px"
                      alt="Google chats"
                    />
                    <p class="text-sm">Gossip Secretly in your Group</p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold">Collaborate</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b3ed246c-4816-4ce6-99c7-bd5341835a00/public"
                      loading="lazy"
                      width="28px"
                      alt="Google docs"
                    />
                    <p class="text-sm">Documents with Google Docs</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a418ff60-9a17-4722-cbd5-8f315f071b00/public"
                      loading="lazy"
                      width="28px"
                      alt="Google sheets"
                    />
                    <p class="text-sm">Data Insights with Google Sheets</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/bb764718-37a6-439c-07e4-a1106b29c300/public"
                      loading="lazy"
                      width="28px"
                      alt="Google slides"
                    />
                    <p class="text-sm">Present with Google Slides</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5302c3a8-70da-40f5-3cd6-57de541b4000/public"
                      loading="lazy"
                      width="28px"
                      alt="Google surveys"
                    />
                    <p class="text-sm">Surveys, To-dos and Many More</p>
                  </li>
                </ul>
              </div>

              <div>
                <h3 class="font-semibold">Control</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/7ae33771-2b00-46d9-e063-6b014d81e700/public"
                      loading="lazy"
                      width="28px"
                      alt="Security & Admin Control"
                    />
                    <p class="text-sm">
                      <span class="font-semibold">Standard</span>
                      Security & Admin Control
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/84537750-4615-4edc-3943-83bd23efb400/public"
                      loading="lazy"
                      width="28px"
                      alt="Google endpoint"
                    />
                    <p class="text-sm">Standard Endpoint Management</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/acaa2697-735d-47fa-4903-ea91df2bbe00/public"
                      loading="lazy"
                      width="28px"
                      alt="smart search"
                    />
                    <p class="text-sm">Smart Search with Workspace</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* <!-- Business Plus plan starts here --> */}
          <div class="px-8 py-16 relative">
            <div class="bg-[#0c3256] px-3 py-1 rounded uppercase absolute top-4 left-4 text-white font-medium">
              highly popular
            </div>
            <h2 class="text-lg font-medium">Business Plus</h2>
            <p class="mt-4 mb-10 text-sm font-medium pr-10">
              Get the right set of tools for your growing online business
            </p>
            <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
              <span class="text-lg">रू.</span>
              2,999
              <span class="text-lg line-through font-['Poppins'] font-light">
                $21.60
              </span>
              <span class="text-sm font-[Poppins] font-semibold">user/mo</span>
            </p>
            <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] px-1 text-sm w-fit">
              With a 1-yr term (25 % savings)
            </p>
            <p class="my-5 text-sm text-gray-500">
              Renews or Migrate at Rs.2,999/user/mo (billed annually) or
              Rs.3,999/user/mo (billed monthly)
            </p>
            <div class="mb-4"></div>

            <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite/business-plus&billingcycle=annually">
              <button
                class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                id="addToCart"
              >
                Add to cart
              </button>
            </Link>

            <div class="mt-8 space-y-8">
              <div>
                <h3 class="font-semibold">Storage</h3>

                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/01040ed7-782c-4a63-b062-dcce51971400/public"
                      loading="lazy"
                      width="28px"
                      alt="Google drive"
                    />
                    <p class="text-sm">
                      <span class="font-semibold">5 TB</span> Cloud Storage
                    </p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold">Communicate</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/26423fd2-5994-4273-a720-02bec958a500/public"
                      loading="lazy"
                      width="28px"
                      alt="G-mail"
                    />
                    <p class="text-sm">Secured & Personalized Gmail</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8d75444d-24d6-41a1-c069-537daafe9300/public"
                      loading="lazy"
                      width="28px"
                      alt="Google calender"
                    />
                    <p class="text-sm">Always in Track with Schedule</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/62817d99-2a67-4541-e864-062a5b76d900/public"
                      loading="lazy"
                      width="28px"
                      alt="Google meet"
                    />
                    <p class="text-sm">
                      HD Video Calls{" "}
                      <span class="font-semibold">(250 Users)</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/82ca2e55-c6e2-4762-8525-0b0eab83e000/public"
                      loading="lazy"
                      width="28px"
                      alt="Google chats"
                    />
                    <p class="text-sm">Gossip Secretly in your Group</p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold">Collaborate</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b3ed246c-4816-4ce6-99c7-bd5341835a00/public"
                      loading="lazy"
                      width="28px"
                      alt="Google docs"
                    />
                    <p class="text-sm">Documents with Google Docs</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a418ff60-9a17-4722-cbd5-8f315f071b00/public"
                      loading="lazy"
                      width="30px"
                      alt="Google sheets"
                    />
                    <p class="text-sm">Data Insights with Google Sheets</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/bb764718-37a6-439c-07e4-a1106b29c300/public"
                      loading="lazy"
                      width="28px"
                      alt="Google slides"
                    />
                    <p class="text-sm">Present with Google Slides</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5302c3a8-70da-40f5-3cd6-57de541b4000/public"
                      loading="lazy"
                      width="28px"
                      alt="Google surveys"
                    />
                    <p class="text-sm">Surveys, To-dos and Many More</p>
                  </li>
                </ul>
              </div>

              <div>
                <h3 class="font-semibold">Control</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/7ae33771-2b00-46d9-e063-6b014d81e700/public"
                      loading="lazy"
                      width="28px"
                      alt="Security & Admin Control"
                    />
                    <p class="text-sm">
                      <span class="font-semibold">Enhanced</span>
                      Security & Admin Control
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/84537750-4615-4edc-3943-83bd23efb400/public"
                      loading="lazy"
                      width="28px"
                      alt="Google endpoint"
                    />
                    <p class="text-sm">
                      <span class="font-semibold">Advanced</span>
                      Endpoint Management
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/acaa2697-735d-47fa-4903-ea91df2bbe00/public"
                      loading="lazy"
                      width="28px"
                      alt="smart search"
                    />
                    <p class="text-sm">Smart Search with Workspace</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8fda20a9-d37c-4f71-8680-767437689200/public"
                      loading="lazy"
                      width="28px"
                      alt="vault"
                    />
                    <p class="text-sm">Vault for eDiscovery</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* <!-- Enterprise plan starts here --> */}
          <div class="px-8 py-16">
            <h2 class="text-lg font-medium">Enterprise</h2>
            <p class="mt-4 mb-10 text-sm font-medium pr-10">
              Use intelligent, cloud-based apps to collaborate
            </p>
            <p class="text-5xl font-bold font-['source_serif_pro'] flex items-center gap-3">
              <span class="text-lg">रू.</span>
              XXXX
              <span class="text-sm font-[Poppins] font-semibold">/user/mo</span>
            </p>
            <p class="mt-5 mb-4 font-bold bg-[#FFEEA9] px-1 text-sm w-fit">
              With a 1-yr term (25 % savings)
            </p>
            <p class="my-5 text-sm text-gray-500">
              Renews or Migrate at Rs.XXXX/user/mo (billed annually) or
              Rs.XXXX/user/mo (billed <br /> monthly)
            </p>
            <Link href="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2">
              <button
                class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                id="addToCart"
              >
                Get a Quotation
              </button>
            </Link>

            {/* <!-- end plan billing cycle --> */}

            <div class="mt-8 space-y-8">
              <div>
                <h3 class="font-semibold">Storage</h3>

                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/01040ed7-782c-4a63-b062-dcce51971400/public"
                      loading="lazy"
                      width="28px"
                      alt="Google drive"
                    />
                    <p class="text-sm">
                      <span class="font-semibold">Unlimited</span>
                      Cloud Storage
                    </p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold">Communicate</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/26423fd2-5994-4273-a720-02bec958a500/public"
                      loading="lazy"
                      width="28px"
                      alt="G-mail"
                    />
                    <p class="text-sm">Secured & Personalized Gmail</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8d75444d-24d6-41a1-c069-537daafe9300/public"
                      loading="lazy"
                      width="28px"
                      alt="Google calender"
                    />
                    <p class="text-sm">Always in Track with Schedule</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/62817d99-2a67-4541-e864-062a5b76d900/public"
                      loading="lazy"
                      width="28px"
                      alt="Google meet"
                    />
                    <p class="text-sm">
                      HD Video Calls{" "}
                      <span class="font-semibold">(250 Users)</span>
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/82ca2e55-c6e2-4762-8525-0b0eab83e000/public"
                      loading="lazy"
                      width="28px"
                      alt="Google chats"
                    />
                    <p class="text-sm">Gossip Secretly in your Group</p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="font-semibold">Collaborate</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b3ed246c-4816-4ce6-99c7-bd5341835a00/public"
                      loading="lazy"
                      width="28px"
                      alt="Google docs"
                    />
                    <p class="text-sm">Documents with Google Docs</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a418ff60-9a17-4722-cbd5-8f315f071b00/public"
                      loading="lazy"
                      width="28px"
                      alt="Google sheets"
                    />
                    <p class="text-sm">Data Insights with Google Sheets</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/bb764718-37a6-439c-07e4-a1106b29c300/public"
                      loading="lazy"
                      width="28px"
                      alt="Google slides"
                    />
                    <p class="text-sm">Present with Google Slides</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/5302c3a8-70da-40f5-3cd6-57de541b4000/public"
                      loading="lazy"
                      width="28px"
                      alt="Google surveys"
                    />
                    <p class="text-sm">Surveys, To-dos and Many More</p>
                  </li>
                </ul>
              </div>

              <div>
                <h3 class="font-semibold">Control</h3>
                <ul class="space-y-4 mt-4">
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/7ae33771-2b00-46d9-e063-6b014d81e700/public"
                      loading="lazy"
                      width="28px"
                      alt="Security & Admin Control"
                    />
                    <p class="text-sm">
                      <span class="font-semibold">Enhanced</span>
                      Security & Admin Control
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/84537750-4615-4edc-3943-83bd23efb400/public"
                      loading="lazy"
                      width="28px"
                      alt="Google endpoint"
                    />
                    <p class="text-sm">
                      <span class="font-semibold">Advanced</span>
                      Endpoint Management
                    </p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/acaa2697-735d-47fa-4903-ea91df2bbe00/public"
                      loading="lazy"
                      width="28px"
                      alt="smart search"
                    />
                    <p class="text-sm">Smart Search with Workspace</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8fda20a9-d37c-4f71-8680-767437689200/public"
                      loading="lazy"
                      width="28px"
                      alt="vault"
                    />
                    <p class="text-sm">Vault for eDiscovery</p>
                  </li>
                  <li class="flex items-center gap-3">
                    <img
                      src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/01040ed7-782c-4a63-b062-dcce51971400/public"
                      loading="lazy"
                      width="28px"
                      alt="vault"
                    />
                    <p class="text-sm">Backup options for Drive and Gmail</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container mx-auto mt-10 md:4/4">
        <div class="mx-auto flex flex-col gap-4 items-center">
          <p
            class={
              "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
              sourceserifprofont
            }
          >
            Compare Nest Nepal Google Workspace tech specs{" "}
            <span class="underline">
              <Link href="#comparison">here</Link>
            </span>
          </p>
          <p class="text-center mb-10 font-thin text-lg font-['source_serif_pro'] flex gap-4 flex-col sm:flex-row sm:items-center">
            P.S: Business Starter, Business Standard and Business Plus plans can
            be purchased for a maximum of 300 users. <br />
            There is no minimum or maximum user limit for Enterprise plans.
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
      </div>
    </section>
  );
}

export default Plans;
