import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function HostingPlans() {
  return (
    <>
      <section class="px-6  mt-10 flex justify-between items-start">
        <div class="container mx-auto">
          <div class="mx-auto flex flex-col gap-4 items-center">
            <p
              class={
                "text-center font-bold text-4xl md:text-6xl flex gap-4 flex-col sm:flex-row sm:items-center " +
                sourceserifprofont
              }
              id="plans"
            >
              Best Nepal Based VPS Hosting
            </p>
            <p
              class="text-center text-sm font-['source_serif_pro'] flex gap-4 flex-col sm:flex-row sm:items-center text-gray-500"
              id="plans"
            >
              Get a Lightning Fast Speed with Nepal Based Web Hosting Plans.
              With Our VPS Hosting Plans, You can deploy your Own Web
              Application and Make sure its hosted at home.
            </p>
          </div>

          <div class="grid md:grid-cols-6 border divide-x mt-16">
            {/* <!-- NP-1 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">NP-1</h2>

              <p class="text-2xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                1,399
                <span class="text-xl font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-1">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              {/* <!-- NP-1 plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 </span>&nbsp;vCore(s)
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
                        <span class="font-semibold">25 GB</span>&nbsp;SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPV4</span>&nbsp;Address
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unmetered</span>&nbsp;
                        Bandwidth
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Root Access</span>&nbsp;
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!-- NP-2 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">NP-2</h2>

              <p class="text-2xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                2,799
                <span class="text-xl font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-2">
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
                        <span class="font-semibold">2 </span>&nbsp;vCore(s)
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
                        <span class="font-semibold">50 GB</span>&nbsp;SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPV4</span>&nbsp;Address
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unmetered</span>&nbsp;
                        Bandwidth
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Root Access</span>&nbsp;
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* <!-- NP-3 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">NP-3</h2>

              <p class="text-2xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                4,199
                <span class="text-xl font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-3">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              {/* <!-- NP-3 plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">3 </span>&nbsp;vCore(s)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">6 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">80 GB</span>&nbsp;SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPV4</span>&nbsp;Address
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unmetered</span>&nbsp;
                        Bandwidth
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Root Access</span>&nbsp;
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* <!-- NP-4 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">NP-4</h2>

              <p class="text-2xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                5,999
                <span class="text-xl font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-4">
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
                        <span class="font-semibold">4 </span>&nbsp;vCore(s)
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
                        <span class="font-semibold">100 GB</span>&nbsp;SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPV4</span>&nbsp;Address
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unmetered</span>&nbsp;
                        Bandwidth
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Root Access</span>&nbsp;
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* <!-- NP-5 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">NP-5</h2>

              <p class="text-2xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                8,999
                <span class="text-xl font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-5">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              {/* <!-- NP-5 plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">6 </span>&nbsp;vCore(s)
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">12 GB</span>&nbsp;RAM
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">150 GB</span>&nbsp;SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPV4</span>&nbsp;Address
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unmetered</span>&nbsp;
                        Bandwidth
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Root Access</span>&nbsp;
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* <!-- NP-6 plan starts here --> */}
            <div class="p-4">
              <h2 class="text-lg font-medium mb-6">NP-6</h2>

              <p class="text-2xl font-bold font-['source_serif_pro'] flex items-center gap-3 mb-6">
                <span class="text-md">रू.</span>
                11,999
                <span class="text-xl font-[Poppins] font-normal"> /mo</span>
              </p>

              <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-6">
                {" "}
                <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                  Add to cart
                </button>
              </Link>

              {/* <!-- NP-6 plan features start here --> */}
              <div class="mt-8 space-y-8">
                <div>
                  <ul class="space-y-3 mt-4">
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">8 </span>&nbsp;vCore(s)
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
                        <span class="font-semibold">300 GB</span>&nbsp;SSD
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">1 IPV4</span>&nbsp;Address
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Unmetered</span>&nbsp;
                        Bandwidth
                      </p>
                    </li>
                    <li class="flex items-center gap-3">
                      <i class="bi bi-check2"></i>
                      <p class="text-sm">
                        <span class="font-semibold">Root Access</span>&nbsp;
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
          <Link href="#comparison" class="underline">
            here
          </Link>
        </p>
        <p
          class={
            "text-center  font-thin text-lg flex gap-1 flex-col sm:flex-row sm:items-center " +
            sourceserifprofont
          }
        >
          Windows Licence Cost{" "}
          <span class="font-bold">Rs.1,200 per 2 Core</span>
        </p>
        <p
          class={
            "text-center mb-10 font-thin text-lg flex gap-1 flex-col sm:flex-row sm:items-center " +
            sourceserifprofont
          }
        >
          For International VPS Solutions{" "}
          <Link href="/vps-hosting">
            <span class="underline">explore options here</span>
          </Link>
        </p>
      </div>
    </>
  );
}

export default HostingPlans;
