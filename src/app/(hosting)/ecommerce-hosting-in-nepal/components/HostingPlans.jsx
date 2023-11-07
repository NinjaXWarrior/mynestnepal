import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function HostingPlans() {
  return (
    <>
      <section class="px-4 lg:px-16" id="plans">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center " +
                sourceserifprofont
              }
            >
              Industry Standard easy to use cPanel &#9415; as Control Panel
            </p>
          </div>

          <div class="grid md:grid-cols-3 w-3/4 mx-auto border divide-x mt-16">
            {/* <!-- Starter plan starts here --> */}
            <div class="px-2">
              <h2 class="text-lg font-medium mt-4">Starter</h2>
              <p class="mt-8 mb-6 text-sm pr-10 font-medium">
                For Multiple Websites & better SEO Optimizations
              </p>
              <p class="text-5xl mb-5 font-bold font-['source_serif_pro'] flex items-center gap-3">
                <span class="text-lg">रू.</span>
                1,099
                <span class="text-xl font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/dedicated-hosting/starter">
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              {/* <!-- starter plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free .com</span>&nbsp;Domain
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">2GB Dedicated LVE RAM</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        Unmetered Bandwidth, nvme SSD, & Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">1 Sites</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">2 Cloud Backups Per Day</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Softaculous Installer</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free Website Migration</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">WordPress Cache Optimization</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="bg-[#FFEEA9] font-medium">
                          Dedicated vCPU : 2 Cores
                        </span>
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!-- Extreme plan starts here --> */}
            <div class="p-2">
              <h2 class="text-lg font-medium mt-2">Extreme</h2>
              <p class="mt-8 mb-6 text-sm font-medium pr-10">
                For NGO's, INGO's or Governmental Sites
              </p>
              <p class="text-5xl mb-5 font-bold font-['source_serif_pro'] flex items-center gap-3">
                <span class="text-lg">रू.</span>
                2,099
                <span class="text-xl font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/dedicated-hosting/extreme">
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free .COM, .NET/.ORG </span>
                        &nbsp;Domain
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">4GB Dedicated LVE RAM</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        Unmetered Bandwidth, nvme SSD & Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">5 Sites</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">4 Cloud Backups Per Day</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Softaculous Installer</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free Website Migration</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">WordPress Cache Optimization</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="bg-[#FFEEA9] font-medium">
                          Dedicated vCPU : 2 Cores
                        </span>
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!-- VPS plan starts here --> */}
            <div class="p-2 bg-[#dcecf9]">
              <h2 class="text-lg font-medium mt-2">Powerful</h2>
              <p class="mt-8 mb-6 text-sm font-medium pr-10">
                High performance SSDs for 3X the speed
              </p>
              <p class="text-5xl mb-5 font-bold font-['source_serif_pro'] flex items-center gap-3">
                <span class="text-lg">रू.</span>
                X,XXX
                <span class="text-xl font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2">
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Get a Quotation
                </button>
              </Link>

              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Free Domains</span>
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">8GB Dedicated LVE RAM</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        Unmetered Bandwidth, nvme SSD & Databases
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Unlimited Sites</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free (or Paid)* SSL Certificate</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">8 Cloud Backups Per Day</p>
                    </li>

                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Softaculous Installer</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">Free Website Migration</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">WordPress Cache Optimization</p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="bg-[#FFEEA9] font-medium">
                          Dedicated vCPU : 4 Cores
                        </span>
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="mx-auto flex flex-col gap-4 items-center mt-10 container md:4/4 px-4">
            <p
              class={
                "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
                sourceserifprofont
              }
            >
              Compare Nest Nepal Managed eCommerce Hosting tech specs{" "}
              <span class="underline">
                <Link href="#comparison">here</Link>
              </span>
            </p>
            <p class="text-center mb-10 font-thin text-lg font-['source_serif_pro'] flex gap-1 flex-col sm:flex-row sm:items-center">
              For Linux Instances with Root Access{" "}
              <Link href="/vps-hosting">
                <span class="underline">explore options here</span>
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default HostingPlans;
