import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";

function Comparison() {
  return (
    <section class="px-4 lg:px-12 pt-16 pb-5 container  mx-auto">
      <div>
        <p
          class={
            "font-bold text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          The Resources Determined Perfectly for the Hosting Plan you Choose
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
                <p class="mb-5">WordPress Basic</p>
                <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                  <span class="text-lg">रू.</span>
                  2,499
                  <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                </p>
                <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                  With a 3-yr term (30% savings)
                </p>
                <p class="text-xs mb-2 font-normal text-gray-500">
                  Renews at same price
                </p>
                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-basic&billingcycle=triennially">
                  <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                    Add to cart
                  </button>{" "}
                </Link>
              </th>
              <th>
                <p class="mb-5">WordPress Regular</p>
                <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                  <span class="text-lg">रू.</span>
                  4,999
                  <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                </p>
                <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                  With a 3-yr term (30% savings)
                </p>
                <p class="text-xs mb-2 font-normal text-gray-500">
                  Renews at same price
                </p>
                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-regular&billingcycle=triennially">
                  <button
                    class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
                    id="addToCart"
                  >
                    Add to cart
                  </button>
                </Link>
              </th>
              <th>
                <p class="mb-5">WordPress Ideal</p>
                <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
                  <span class="text-lg">रू.</span>
                  9,999
                  <span class="text-xl font-[Poppins] font-normal"> /yr</span>
                </p>
                <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                  With a 3-yr term (30% savings)
                </p>
                <p class="text-xs mb-2 font-normal text-gray-500">
                  Renews at same price
                </p>
                <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/wordpress-cloud-hosting/wordpress-ideal&billingcycle=triennially">
                  <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
                    Add to cart
                  </button>
                </Link>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="text-right text-sm font-medium">Data Center</td>
              <td>London</td>
              <td>London</td>
              <td>London</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Physical RAM </td>
              <td>2 GB </td>
              <td>4 GB </td>
              <td>6 GB</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">CPU Cores </td>
              <td>2 vCPU </td>
              <td>3 vCPU </td>
              <td>4 vCPU</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">SSD Storage </td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">
                Number of Websites{" "}
              </td>
              <td>1</td>
              <td>3</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Bandwidth</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Database</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Email Account</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">
                Quota Per Email Account
              </td>
              <td>Unlimited</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td class="text-right text-sm font-medium">Free SSL</td>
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
                Litespeed Webserver{" "}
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
              <td class="text-right text-sm font-medium">Free Migration </td>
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
                WP Cache Optimization{" "}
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
                Daily Automated Backups{" "}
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
  );
}

export default Comparison;
