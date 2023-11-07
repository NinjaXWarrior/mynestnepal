import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Comparision() {
  return (
    <>
      <section class="px-4 lg:px-12 pt-2  mt-20 mb-20 pb-5 container  mx-auto">
        <div>
          <p
            class={
              "font-bold text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
              sourceserifprofont
            }
          >
            Compare All Nepal Based VPS Hosting Packages, Price & Features
          </p>
        </div>

        <div class="overflow-auto" id="comparison">
          <table
            class="comparision-table table-auto w-full mx-auto p-10 border border-collapse text-center min-w-max"
            cellpadding="20px"
          >
            <thead>
              <tr>
                <th class="divide-y"></th>
                <th>
                  <p class="mb-5">NP-1</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] gap-3 mb-3">
                    <span class="text-lg">रू.</span>
                    1,399
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-1">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>{" "}
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-2</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    2,799
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-2">
                    <button
                      class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                      id="addToCart"
                    >
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-3</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    4,199
                    <span class="text-xl font-[Poppins] font-normal"> /mo</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-3">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-4</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    5,999
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-4">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-5</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    8,999
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-5">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
                <th>
                  <p class="mb-5">NP-6</p>
                  <p class="text-5xl font-bold font-['source_serif_pro'] mb-3 gap-3">
                    <span class="text-lg">रू.</span>
                    11,999
                    <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                  </p>

                  <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/nepal-based-vps-hosting/np-6">
                    <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                      Add to cart
                    </button>
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="text-right text-sm font-medium">vCore(s)</td>
                <td>1</td>
                <td>2</td>
                <td>3</td>
                <td>4</td>
                <td>6</td>
                <td>8</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium"> RAM </td>
                <td>2 GB </td>
                <td>4 GB </td>
                <td>6 GB</td>
                <td>8 GB</td>
                <td>12 GB</td>
                <td>16 GB</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  nvme-SSD Disk Space
                </td>
                <td>25 GB </td>
                <td>50 GB </td>
                <td>80 GB</td>
                <td>100 GB</td>
                <td>150 GB</td>
                <td>300 GB</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">IPv4 Address </td>
                <td>1</td>
                <td>1</td>
                <td>1</td>
                <td>1</td>
                <td>1</td>
                <td>1</td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">
                  Unmetered Bandwidth{" "}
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
                <td>
                  <i className="bi bi-check-lg"></i>
                </td>
                <td>
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>
              <tr>
                <td class="text-right text-sm font-medium">Root Access</td>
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
                <td>
                  <i className="bi bi-check-lg"></i>
                </td>
                <td>
                  <i className="bi bi-check-lg"></i>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default Comparision;
