import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function HostingPlans() {
  return (
    <>
      <section class="px-6  mt-10 flex justify-between items-start container mx-auto">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center " +
                sourceserifprofont
              }
              id="plans"
            >
              Best VPS Hosting in Nepal
            </p>
            <p
              class="text-center text-sm font-['source_serif_pro'] flex gap-4 flex-col sm:flex-row sm:items-center text-gray-500"
              id="plans"
            >
              Get a Lightning Fast Speed with Nest Nepal VPS Hosting Plans. With
              Our VPS Hosting Plans, You can deploy your Own Web Application and
              Make sure its hosted at home.
            </p>
          </div>
          <div class="grid md:grid-cols-7 border divide-x mt-16">
            {/* <!-- VPS-1 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">VPS-1</h2>

              <p class="text-xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                999
                <span class="text-sm font-[Poppins] font-normal">/mo</span>
              </p>
              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-1">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>
              {/* <!-- VPS-1 plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">2 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4 </span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!-- VPS-2 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">VPS-2</h2>

              <p class="text-xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                1,199
                <span class="text-sm font-[Poppins] font-normal"> /mo</span>
              </p>
              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-2">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>
              {/* <!-- NP-2 plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">2 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">2 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">40 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!-- VPS-3 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">VPS-3</h2>

              <p class="text-xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                2,099
                <span class="text-sm font-[Poppins] font-normal"> /mo</span>
              </p>
              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-3">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>
              {/* <!-- VPS-3 plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">3 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">4 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">80 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp; Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp;Address
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* <!-- VPS-4+ plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">VPS-4</h2>

              <p class="text-xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                3,999
                <span class="text-sm font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-4">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              {/* <!-- NP-4 plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">4 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">8 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">160 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* <!-- VPS-4+ plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">VPS-4+</h2>

              <p class="text-xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                4,999
                <span class="text-sm font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-4-plus">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              {/* <!-- VPS-4+ plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">4 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">16 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">160 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPV4</span>&nbsp;Address
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* <!-- VPS-8 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">VPS-8</h2>

              <p class="text-xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                6,999
                <span class="text-sm font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-8">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              {/* <!-- VPS-8 plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">8 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">16 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">240 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* <!-- VPS-8+ plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">VPS-8+</h2>

              <p class="text-xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                8,999
                <span class="text-sm font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/vps-servers/vps-8-plus">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              {/* <!-- VPS-8+ plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">8 </span>&nbsp;vCPU
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">32 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">240 GB</span>&nbsp;nvme-SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">20 TB</span>&nbsp;Traffic
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPv4</span>&nbsp; Address
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="mx-auto flex flex-col gap-4 items-center mt-10 container md:4/4 px-4">
        <p
          class={
            "text-center mb-2 font-bold text-4xl flex gap-4 flex-col sm:flex-row sm:items-center " +
            sourceserifprofont
          }
        >
          Compare Nepal Based VPS tech specs{" "}
          <span class="underline">
            {" "}
            <Link href="#comparison">here</Link>{" "}
          </span>
        </p>
        <p
          class={
            "text-center mb-10 font-thin text-lg flex gap-1 flex-col sm:flex-row sm:items-center " +
            sourceserifprofont
          }
        >
          For Nepal Based VPS Solutions{" "}
          <Link href="/nepal-based-vps-hosting">
            <span class="underline">explore options here</span>
          </Link>
        </p>
      </div>
    </>
  );
}

export default HostingPlans;
