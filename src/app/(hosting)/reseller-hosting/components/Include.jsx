import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function Include() {
  return (
    <div class="mx-auto flex mb-20 justify-center">
      <section class="px-4 lg:px-16 w-fit m-0 bg-[#ffffff]">
        <div class="container mx-auto">
          <div class="grid md:grid-cols-2">
            <div>
              <p
                class={
                  "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-8 md:text-center leading-[42px] md:leading-[72px] " +
                  sourceserifprofont
                }
              >
                All Plans Include
              </p>
            </div>
            <div>
              <p class="leading-relaxed mx-5 text-[#1D2A3B] md:text-left sm:text-center mb-20">
                Unlock your business potential with reseller hosting. Earn extra
                income, build your brand, and enjoy hassle-free management.
                Benefit from scalable resources, reliable support, and
                customizable plans. Start your hosting business today!
              </p>
            </div>
          </div>
          <div class="grid md:grid-cols-3 gap-4 mb-8">
            <div class="grid sm:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
              <div>
                <img
                  width="96"
                  height="96"
                  src="https://img.icons8.com/fluency/96/storage.png"
                  alt="storage"
                />
              </div>
              <div>
                <p class="font-black text-[#1D2A3B] text-xl">SSD Storage</p>
                <p class="leading-relaxed my-5">
                  Get Unlimited SSD Storage in any Reseller Plan you choose.
                </p>
              </div>
            </div>

            <div class="grid sm:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
              <div>
                <img
                  width="80"
                  height="80"
                  src="https://img.icons8.com/officel/80/spam.png"
                  alt="spam"
                />
              </div>
              <div>
                <p class="font-black text-[#1D2A3B] text-xl">Malware Scanner</p>
                <p class="leading-relaxed my-5">
                  Get Automatic Malware Scanner and stay protected.
                </p>
              </div>
            </div>

            <div class="grid sm:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
              <div>
                <img
                  width="96"
                  height="96"
                  src="https://img.icons8.com/color/96/security-ssl.png"
                  alt="security-ssl"
                />
              </div>
              <div>
                <p class="font-black text-[#1D2A3B] text-xl">SSL Certficate</p>
                <p class="leading-relaxed my-5">
                  Get Free and Unlimited SSL Certificates for all Customers.
                </p>
              </div>
            </div>
          </div>
          <div class="grid md:grid-cols-3 gap-4 mb-8">
            <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
              <div>
                <img
                  width="96"
                  height="96"
                  src="https://img.icons8.com/fluency/96/new-post.png"
                  alt="new-post"
                />
              </div>
              <div>
                <p class="font-black text-[#1D2A3B] text-xl">Email Accounts</p>
                <p class="leading-relaxed my-5">
                  Get Unlimited Email Accounts in each cPanel.
                </p>
              </div>
            </div>

            <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
              <div>
                <img
                  width="80"
                  height="80"
                  src="https://img.icons8.com/officel/80/data-backup.png"
                  alt="data-backup"
                />
              </div>
              <div>
                <p class="font-black text-[#1D2A3B] text-xl">Free Backup</p>
                <p class="leading-relaxed my-5">
                  Don't Worry about the Data Loss, We have Daily Off-Site
                  Backup.
                </p>
              </div>
            </div>

            <div class="grid sm:grid-cols-2 md:grid-cols-2 gap-4 border rounded-md px-3 py-3 items-center">
              <div>
                <img
                  width="96"
                  height="96"
                  src="https://img.icons8.com/fluency/96/data-migration.png"
                  alt="data-migration"
                />
              </div>
              <div>
                <p class="font-black text-[#1D2A3B] text-xl">Free Migration</p>
                <p class="leading-relaxed my-5">
                  Want to transfer your data to our platform? Don't worry, we
                  provide Unlimited Free Migration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Include;
