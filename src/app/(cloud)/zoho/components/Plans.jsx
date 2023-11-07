import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Plans() {
  return (
    <>
      <section class="px-4 lg:px-5 py-16" id="plans">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center " +
                sourceserifprofont
              }
            >
              Get Zoho Mail & Workplace with Nest Nepal
            </p>
            <p class="md:text-center text-xl text-[#485c77]">
              Work is evolving, so are mail & workplace. Zoho Mail & Workplace
              unifies and centralizes your team's workspace, simplifies file
              storage, and streamlines team communication.
            </p>
          </div>

          <div class="grid md:grid-cols-4 border divide-x mt-16">
            {/* <!-- Zoho Mail Lite plan starts here --> */}

            <div class="p-4">
              <div class="w-fit h-fit bg-[#0c3256] px-3 py-1 rounded uppercase top-4 left-4 text-white font-medium">
                Mail Only
              </div>
              <div class="px-4 py-4">
                <h2 class="text-lg font-medium">Mail Lite</h2>
                <p class="mt-8 mb-12 text-sm pr-10 font-medium">
                  Look professional with a personalised email for your business
                  and manage at minimal cost
                </p>
                <p class="text-5xl font-bold font-['source_serif_pro'] flex flex-wrap items-center gap-3">
                  <span class="text-lg">रू.</span>
                  199
                  <span class="text-xl font-[Poppins] font-normal">
                    /user/mo
                  </span>
                </p>
                <p class="mt-5 mb-5 font-bold bg-[#FFEEA9] text-sm px-1 w-fit">
                  With a 1-yr term (25 % savings)
                </p>

                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/mail-lite">
                  <button
                    class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                    id="addToCart"
                  >
                    Add to Cart
                  </button>
                </Link>
                {/* <!-- Business starter plan features start here --> */}
                <div class="mt-8 space-y-8">
                  <div>
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">5 GB</span> Mail Storage
                          per user
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Migration</span>
                          Tool
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Web Based</span> Mail
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Email</span>
                          Groups
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Email</span>
                          Sharing
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Folder Sharing with{" "}
                          <span class="font-semibold">Delegation</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Recall</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Forwarding</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Active <span class="font-semibold">Sync</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Aliases</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Domain <span class="font-semibold">Aliases</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Custom</span> Login
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">SAML</span> based
                          <span class="font-semibold">SSO Integration</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">TLS</span> Encryption
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Zoho Mail app</span> for
                          iOS & Android
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Zoho Mail Admin</span>{" "}
                          Mobile App
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Streams Mobile app for{" "}
                          <span class="font-semibold">Team collaboration</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Integrated <span class="font-semibold">Calendar</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Tasks</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Notes</span>
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* <!-- Zoho Mail Premium plan starts here --> */}
            <div class="p-4">
              <div class="w-fit h-fit bg-[#0c3256] px-3 py-1 rounded uppercase top-4 left-4 text-white font-medium">
                Mail Only
              </div>
              <div class="px-4 py-4">
                <h2 class="text-lg font-medium">Mail Premium</h2>
                <p class="mt-8 mb-12 text-sm font-medium pr-10">
                  Get all the tools your team needs to collaborate in real time
                  and get things done immediately
                </p>
                <p class="text-5xl font-bold font-['source_serif_pro'] flex flex-wrap items-center gap-3">
                  <span class="text-lg">रू.</span>
                  799
                  <span class="text-xl font-[Poppins] font-normal">
                    /user/mo
                  </span>
                </p>
                <p class="mt-5 mb-5 font-bold bg-[#FFEEA9] text-sm px-1 w-fit">
                  With a 1-yr term (25 % savings)
                </p>
                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/mail-premium">
                  <button
                    class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                    id="addToCart"
                  >
                    Add to Cart
                  </button>
                </Link>

                <div class="mt-8 space-y-8">
                  <div>
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">50 GB</span>
                          Mail Storage per user
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">30 MB</span>
                          Email Attachment Limit
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Upto 1 GB Huge</span>{" "}
                          Email Attachment Limit
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Migration</span>
                          Tool
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Web Based</span> Mail
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Email</span>
                          Groups
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Email</span>
                          Sharing
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Folder Sharing with{" "}
                          <span class="font-semibold">Delegation</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Recall</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Forwarding</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Active <span class="font-semibold">Sync</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Aliases</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Domain <span class="font-semibold">Aliases</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Custom</span> Login
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">White</span>
                          Labeling
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">SAML</span> based
                          <span class="font-semibold">SSO Integration</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">TLS</span> Encryption
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Zoho Mail app</span> for
                          iOS & Android
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">S/MIME</span> Encryption
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Email</span>
                          Retention
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">eDiscovery</span> (Mail)
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Zoho Mail Admin</span>{" "}
                          Mobile App
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Streams Mobile app for{" "}
                          <span class="font-semibold">Team collaboration</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Integrated <span class="font-semibold">Calendar</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Resource <span class="font-semibold">Booking</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Tasks</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Notes</span>
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            {/* <!-- Zoho Workplace Standard plan starts here --> */}
            <div class="p-4 bg-[#dcecf9]">
              <div class="w-fit h-fit bg-[#0c3256] px-3 py-1 rounded uppercase top-4 left-4 text-white font-medium">
                Workplace
              </div>
              <div class="px-4 py-4">
                <h2 class="text-lg font-medium">Workplace Standard</h2>
                <p class="mt-8 mb-12 text-sm font-medium pr-10">
                  Get the right set of tools for your growing online business
                  for increased productivity & performance
                </p>
                <p class="text-5xl font-bold font-['source_serif_pro'] flex flex-wrap items-center gap-3">
                  <span class="text-lg">रू.</span>
                  599
                  <span class="text-xl font-[Poppins] font-normal">
                    /user/mo
                  </span>
                </p>
                <p class="mt-5 mb-5 font-bold bg-[#FFEEA9] px-1 text-sm w-fit">
                  With a 1-yr term (25 % savings)
                </p>
                <div class="mb-4"></div>
                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/workplace-standard">
                  <button
                    class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                    id="addToCart"
                  >
                    Add to Cart
                  </button>
                </Link>

                <div class="mt-8 space-y-8">
                  <div>
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">30 GB</span>
                          Mail Storage per user
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">10 GB</span>
                          WorkDrive Team storage per user
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Migration</span>
                          Tool
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Web Based</span> Mail
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">30 MB</span>
                          Mail Attachment Limit
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Upto 500 MB</span> Huge
                          Mail Attachment Limit
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Email</span>
                          Groups
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Email</span>
                          Sharing
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Folder Sharing with{" "}
                          <span class="font-semibold">Delegation</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Recall</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Forwarding</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Active <span class="font-semibold">Sync</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Aliases</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Domain <span class="font-semibold">Aliases</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Custom</span> Login
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">SAML</span> based
                          <span class="font-semibold">SSO Integration</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">TLS</span> Encryption
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Zoho Mail app</span> for
                          iOS & Android
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Zoho Mail Admin</span>{" "}
                          Mobile App
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Streams Mobile app for{" "}
                          <span class="font-semibold">Team collaboration</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          1 GB{" "}
                          <span class="font-semibold">Online File Storage</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          File & Folder{" "}
                          <span class="font-semibold">Sharing</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Online{" "}
                          <span class="font-semibold">Document Editor</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Zoho Sheet App{" "}
                          <span class="font-semibold">for IOS & Android</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Zoho Show App{" "}
                          <span class="font-semibold">for IOS & Android</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Tasks</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Notes</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Zoho Cliq</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Cloud Storage</span> For
                          upto 10 recordings
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            {/* <!-- Zoho workplace professional plan starts here --> */}
            <div class="p-4">
              <div class="w-fit h-fit bg-[#0c3256] px-3 py-1 rounded uppercase top-4 left-4 text-white font-medium">
                Workplace
              </div>
              <div class="px-4 py-4">
                <h2 class="text-lg font-medium">Workplace Professional</h2>
                <p class="mt-8 mb-12 text-sm font-medium pr-10">
                  Use intelligent, cloud-based apps to collaborate and manage
                  your team for boosted productivity
                </p>
                <p class="text-5xl font-bold font-['source_serif_pro'] flex flex-wrap items-center gap-3">
                  <span class="text-lg">रू.</span>
                  1199
                  <span class="text-xl font-[Poppins] font-normal">
                    /user/mo
                  </span>
                </p>
                <p class="mt-5 mb-5 font-bold bg-[#FFEEA9] px-1 text-sm w-fit">
                  With a 1-yr term (25 % savings)
                </p>
                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/workplace-professional">
                  <button
                    class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                    id="addToCart"
                  >
                    Add to Cart
                  </button>
                </Link>

                <div class="mt-8 space-y-8">
                  <div>
                    <ul class="space-y-4 mt-4">
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">100 GB</span> Mail Storage
                          per user
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">100 GB</span> Workdrive
                          Team storage per user
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">40 MB</span>
                          Mail Attachment Limit
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Upto 1 GB</span>
                          Huge Mail Attachment Limit
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Migration</span>
                          Tool
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Web Based</span> Mail
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Email</span>
                          Groups
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Email</span>
                          Sharing
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Folder Sharing with{" "}
                          <span class="font-semibold">Delegation</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Recall</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Forwarding</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Active <span class="font-semibold">Sync</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Email <span class="font-semibold">Aliases</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          Domain <span class="font-semibold">Aliases</span>
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">Custom</span> Login
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">White</span>
                          Labeling
                        </p>
                      </li>

                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">SAML</span> based
                          <span class="font-semibold">SSO Integration</span>
                        </p>
                      </li>
                      <li class="flex items-center gap-3">
                        <span>
                          <i className="bi bi-check2"></i>
                        </span>
                        <p>
                          <span class="font-semibold">S/MIME</span> Integration
                        </p>
                      </li>
                    </ul>

                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">TLS</span> Encryption
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Email</span> Retention
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">eDiscovery</span> (Mail)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail app</span>
                        for iOS & Android
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Mail Admin</span>{" "}
                        Mobile App
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        Streams Mobile app for{" "}
                        <span class="font-semibold">Team collaboration</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        1 GB{" "}
                        <span class="font-semibold">Online File Storage</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        Admin <span class="font-semibold">Dashboard</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        Desktop <span class="font-semibold">Sync</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        Integrated <span class="font-semibold">Calendar</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        Resource <span class="font-semibold">Booking</span>
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Tasks</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Notes</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Cliq</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho Meeting</span> Upto 100
                        Participants
                      </p>
                    </li>

                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Cloud Storage</span>
                        for Upto 10 Recordings
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <span>
                        <i className="bi bi-check2"></i>
                      </span>
                      <p>
                        <span class="font-semibold">Zoho</span> Connect
                      </p>
                    </li>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="mx-auto flex flex-col gap-4 items-center">
        <p
          class={
            "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
            sourceserifprofont
          }
        >
          Nest Nepal Zoho Workplace Plan Comparison{" "}
          <span class="underline">
            <Link href="#comparison">here</Link>
          </span>
        </p>
        <p class="text-center mb-10 font-thin text-lg font-['source_serif_pro'] flex gap-4 flex-col sm:flex-row sm:items-center">
          We helped 500+ Businesses around the globe in their Transformation
          Journey to Zoho WorkPlace.
        </p>
      </div>

      <div class="mx-auto container">
        <video
          src="/video/zoho/zoho_video.mp4"
          type="video/webm"
          autoPlay
          muted
          auto
        />
      </div>
    </>
  );
}

export default Plans;
