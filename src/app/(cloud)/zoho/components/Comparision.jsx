import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Comparision() {
  return (
    <>
      <section class="px-4 lg:px-16 pt-20 pb-5">
        <div class="container mx-auto">
          <p
            class={
              "font-bold text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Zoho Workplace - Plan Comparison
          </p>

          <div class="overflow-auto" id="comparison">
            <table
              class="table-auto w-2/3 mx-auto p-10 border border-collapse text-center min-w-max"
              cellpadding="20px"
            >
              <thead>
                <tr>
                  <th class="divide-y"></th>
                  <th>
                    <p class="mb-5">Mail Lite</p>
                    <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                      <span class="text-lg">रू.</span>
                      199
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25% savings)
                    </p>
                    <p class="text-xs my-5 mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/mail-lite">
                      <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                        Add to Cart
                      </button>
                    </Link>
                  </th>
                  <th>
                    <p class="mb-5">Mail Premium</p>
                    <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                      <span class="text-lg">रू.</span>
                      799
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/mail-premium">
                      <button
                        class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                        id="addToCart"
                      >
                        Add to Cart
                      </button>
                    </Link>
                  </th>
                  <th>
                    <p class="mb-5">Workplace Standard</p>
                    <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                      <span class="text-lg">रू.</span>
                      599
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/workplace-standard">
                      <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                        Add to Cart
                      </button>
                    </Link>
                  </th>
                  <th>
                    <p class="mb-5">Workplace Professional</p>
                    <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                      <span class="text-lg">रू.</span>
                      1199
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /user/mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (25% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/zoho/mail-professional">
                      <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                        Add to cart
                      </button>
                    </Link>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="text-right text-sm font-bold">
                    PRICING <br /> (PLUS TAX, AS APPLICABLE)
                  </td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-bold">Storage</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Mail Storage Per User
                  </td>

                  <td class="text-sm">5GB 10GB</td>
                  <td class="text-sm">50 GB</td>
                  <td class="text-sm">30 GB</td>
                  <td class="text-sm">100 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    WorkDrive Team <br /> storage per user
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">10 GB</td>
                  <td class="text-sm">100 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-bold">
                    Support & <br /> Migration
                  </td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    24x7 Support <br /> (email, chat, and call)
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    99.9% Uptime <br /> guarantee
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Migration tool</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-bold">Zoho Mail</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Web Mail</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Attachment limit
                    <br /> (Mail)
                  </td>
                  <td class="text-sm">30 MB</td>
                  <td class="text-sm">40 MB</td>
                  <td class="text-sm">30 MB</td>
                  <td class="text-sm">40 MB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Huge Attachment <br /> Limit (Mail)
                  </td>
                  <td class="text-sm">up to 250 MB</td>
                  <td class="text-sm">up to 1 GB</td>
                  <td class="text-sm">up to 500 MB</td>
                  <td class="text-sm">up to 1 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Email Groups</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Email Sharing</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Folder Sharing
                    <br /> with Delegation
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Email Recall</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Email Forwarding
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Active Sync</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Email Aliases</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Domain Aliases</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Custom Login</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">White Labeling</td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    SAML based <br /> SSO integration
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    S/MIME Encryption
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">TLS Encryption</td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Email Retention
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    eDiscovery (Mail)
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Mail app
                    <br /> for iOS and Android
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Mail Admin
                    <br /> Mobile App
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Streams Mobile app
                    <br /> for Team collaboration
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Zoho WorkDrive</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Online File Storage <br />
                    (Team Storage)
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    File Upload Limit
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>1 GB</td>
                  <td>1 GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Files & Folder
                    <br /> Sharing
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Universal Content
                    <br /> Search
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    External File Sharing
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    Multiple external
                    <br /> links per file
                  </td>
                  <td>
                    Multiple external <br />
                    links per file
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Encryption at rest
                    <br /> (256-bit AES) <br />
                    and SSL/TLS <br />
                    encryption
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Preview of 160+ <br /> file formats
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Team Folders</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Granular access
                    <br /> controls
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Roles and
                    <br /> permissions
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Sub-folder
                    <br /> Level Sharing
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Unread
                    <br /> Notifications
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Admin
                    <br /> Dashboard
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    User
                    <br />
                    Management
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Password Protected
                    <br /> Links
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">Desktop Sync</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-xl font-medium">
                    Zoho Writer,
                    <br /> Sheet, & Show
                  </td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Online Document
                    <br /> Editor
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Online Spreadsheet <br />
                    Software
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Online Presentation
                    <br /> Tool
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Writer App for <br /> IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Sheet App for <br /> IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Show App for <br /> IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-xl font-medium">Calendar</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Integrated Calendar
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Resource Booking
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Calendar Sync</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Group Calendars
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    Appointment Scheduling
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Calendar on Mobile
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Tasks</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">Tasks</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Sub-tasks</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Group Tasks</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Share Tasks</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Recurring Tasks
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Attachment Support
                    <br /> in Tasks
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Add Mail as Tasks
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Link Task to Mail
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Mobile access to <br />
                    Tasks via Streams app
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Notes</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Notes</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Group Notes</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Sticky Notes</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Share Notes</td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Attachment Support in Notes
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Add Mail as Notes
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Link Note to Mail
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Mobile Access to Notes <br />
                    via Stream Apps
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Zoho Cliq</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Real Time Messaging
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Group Chat/Channels
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Voice & Video Calls
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Cliq App for
                    <br /> IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Searchable Messages
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Searchable Messages
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>Unlimited</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">File Storage</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>100 GB for org</td>
                  <td>100 GB per user</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Max. participants
                    <br /> per channel
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>100</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    User provisioning
                    <br /> and deprovisioning
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Google/Google
                    <br /> Apps sign-on
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Screen Sharing</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Remote Work</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Read Receipts</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Rebranding</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Custom Domain</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Custom Email</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Custom User Roles <br /> & Permission
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    User groups (Teams)
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    {" "}
                    External channels
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    {" "}
                    Multi-team channels
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Announcement channels
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Exclusive security <br /> policy for teams
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Reports</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Guest Chat</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Zoho Meeting</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Video Conferencing
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>Upto 10 Participants</td>
                  <td>Upto 100 Participants</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Screen Sharing</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Cloud Storage for <br /> Upto 10 Recordings
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Meeting app <br /> for iOS and Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-xl font-medium">Zoho Connect</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Social Media style <br /> Intranet with
                    <br />
                    unlimited groups
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Task & Knowledge
                    <br /> Management
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    External User Access
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>5 external users per member</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Forums</td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Zoho Connect App
                    <br /> for IOS & Android
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td>
                    <i className="bi bi-check-lg"></i>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* <!-- External domains modal --> */}
      <div
        id="externalDomainsModal"
        data-modal-backdrop="static"
        tabindex="-1"
        aria-hidden="true"
        class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div class="relative w-full max-w-2xl max-h-full">
          {/* <!-- Modal content --> */}
          <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* <!-- Modal header --> */}
            <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                External Domains Explained
              </h3>
              <button
                type="button"
                class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                data-modal-hide="externalDomainsModal"
              >
                <svg
                  class="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </button>
            </div>
            {/* <!-- Modal body --> */}
            <div class="p-6 space-y-6">
              <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                Domains registered elsewhere may be pointed/used with our
                hosting plans.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- weekly backup modal ends --> */}

      {/* <!-- sub domains modal --> */}
      <div
        id="subdomainsModal"
        data-modal-backdrop="static"
        tabindex="-1"
        aria-hidden="true"
        class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div class="relative w-full max-w-2xl max-h-full">
          {/* <!-- Modal content --> */}
          <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* <!-- Modal header --> */}
            <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                Sub Domains Explained
              </h3>
              <button
                type="button"
                class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                data-modal-hide="subdomainsModal"
              >
                <svg
                  class="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </button>
            </div>
            {/* <!-- Modal body --> */}
            <div class="p-6 space-y-6">
              <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                Subdomain may be setup from aliases as well as the primary
                domain. Additionally, subdomains may be 'pointed' to any
                subdirectory in the hosting account.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- sub domains modal ends --> */}

      {/* <!--alias modal starts--> */}
      <div
        id="aliasModal"
        data-modal-backdrop="static"
        tabindex="-1"
        aria-hidden="true"
        class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div class="relative w-full max-w-2xl max-h-full">
          {/* <!-- Modal content --> */}
          <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* <!-- Modal header --> */}
            <div class="flex items-start justify-between p-4 border-b rounded-t dark:border-gray-600">
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white pl-3">
                Alias Explained
              </h3>
              <button
                type="button"
                class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
                data-modal-hide="aliasModal"
              >
                <svg
                  class="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </button>
            </div>
            {/* <!-- Modal body --> */}
            <div class="p-6 space-y-6">
              <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                Aliases allow you to point more than one domain name to an
                existing hosting account.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- alias modal ends --> */}
    </>
  );
}

export default Comparision;
