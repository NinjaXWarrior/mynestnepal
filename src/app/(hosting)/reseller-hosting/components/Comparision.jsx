// import { sourceserifprofont } from "@/components/font/sourceserifpro";
// import Link from "next/link";
// import React from "react";

// function Comparision() {
//   return (
//     <section class="px-4 lg:px-12 my-20 container md:4/4  mx-auto">
//       <div>
//         <p
//           class={
//             "font-bold text-4xl md:text-6xl mb-8 md:text-center leading-[42px] md:leading-[72px] " +
//             sourceserifprofont
//           }
//         >
//           Compare all the plans in Reseller Hosting
//         </p>
//       </div>

//       <div class="overflow-auto" id="comparison">
//         <table
//           class="comparision-table table-auto w-4/4 mx-auto p-10 border border-collapse text-center min-w-max"
//           cellpadding="20px"
//         >
//           <thead>
//             <tr>
//               <th class="divide-y"></th>
//               <th>
//                 <p class="mb-5">Rh-15</p>
//                 <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
//                   <span class="text-lg">रू.</span>
//                   1,199
//                   <span class="text-xl font-[Poppins] font-normal"> /mo</span>
//                 </p>
//                 <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
//                   With a 1-yr term (50% savings)
//                 </p>
//                 <p class="text-xs mb-2 font-normal text-gray-500">
//                   Renews at same price
//                 </p>
//                 <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-15">
//                   <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
//                     Add to cart
//                   </button>{" "}
//                 </Link>
//               </th>
//               <th>
//                 <p class="mb-5">Rh-30</p>
//                 <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
//                   <span class="text-lg">रू.</span>
//                   1,999
//                   <span class="text-xl font-[Poppins] font-normal"> /mo</span>
//                 </p>
//                 <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
//                   With a 1-yr term (50% savings)
//                 </p>
//                 <p class="text-xs mb-2 font-normal text-gray-500">
//                   Renews at same price
//                 </p>
//                 <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-30">
//                   <button
//                     class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300"
//                     id="addToCart"
//                   >
//                     Add to cart
//                   </button>
//                 </Link>
//               </th>
//               <th>
//                 <p class="mb-5">Rh-50</p>
//                 <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
//                   <span class="text-lg">रू.</span>
//                   2,999
//                   <span class="text-xl font-[Poppins] font-normal"> /mo</span>
//                 </p>
//                 <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
//                   With a 1-yr term (50% savings)
//                 </p>
//                 <p class="text-xs mb-2 font-normal text-gray-500">
//                   Renews at same price
//                 </p>
//                 <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-50">
//                   <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
//                     Add to cart
//                   </button>
//                 </Link>
//               </th>
//               <th>
//                 <p class="mb-5">Rh-100</p>
//                 <p class="text-5xl font-bold font-['source_serif_pro'] gap-3">
//                   <span class="text-lg">रू.</span>
//                   4,599
//                   <span class="text-xl font-[Poppins] font-normal"> /mo</span>
//                 </p>
//                 <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
//                   With a 1-yr term (50% savings)
//                 </p>
//                 <p class="text-xs mb-2 font-normal text-gray-500">
//                   Renews at same price
//                 </p>
//                 <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-100">
//                   <button class="w-full text-center p-2 border-2 border-black hover:bg-black hover:text-white transition ease-in-out duration-300">
//                     Add to cart
//                   </button>
//                 </Link>
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td class="text-right text-sm font-medium">
//                 No. of cPanel <br />
//                 Accounts
//               </td>
//               <td class="text-sm">15</td>
//               <td class="text-sm">30</td>
//               <td class="text-sm">50</td>
//               <td class="text-sm">100</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">
//                 nvme-SSD Space <br /> (in GB)
//               </td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">Websites</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">Monthly Bandwidth</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">
//                 Private Nameservers
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">Email Accounts</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">Offsite Backup</td>
//               <td class="text-sm">Daily</td>
//               <td class="text-sm">Daily</td>
//               <td class="text-sm">Daily</td>
//               <td class="text-sm">Daily</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">WHM</td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">cPanel</td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">
//                 Automatic <br />
//                 Malware Scanner
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">
//                 LiteSpeed <br />
//                 Web Server
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">
//                 Immunify360 <br />
//                 Protection
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">
//                 Free SSL <br />
//                 Certificate
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-check-lg"></i>
//               </td>
//             </tr>

//             <tr>
//               <td class="text-right text-sm font-medium">
//                 Innode
//                 <br /> Limit
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-dash-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-dash-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-dash-lg"></i>
//               </td>
//               <td class="text-sm">
//                 <i className="bi bi-dash-lg"></i>
//               </td>
//             </tr>

//             <tr>
//               <td class="text-right text-sm font-medium">
//                 No. of <br /> Migrations
//               </td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//               <td class="text-sm">Unlimited</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">
//                 Physical Memory <br /> (LVE RAM)
//               </td>
//               <td class="text-sm">2GB</td>
//               <td class="text-sm">2GB</td>
//               <td class="text-sm">2GB</td>
//               <td class="text-sm">2GB</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">IOPS</td>
//               <td class="text-sm">2048</td>
//               <td class="text-sm">2048</td>
//               <td class="text-sm">2048</td>
//               <td class="text-sm">2048</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">I/O</td>
//               <td class="text-sm">20MB/s</td>
//               <td class="text-sm">20MB/s</td>
//               <td class="text-sm">20MB/s</td>
//               <td class="text-sm">20MB/s</td>
//             </tr>
//             <tr>
//               <td class="text-right text-sm font-medium">vCPU Cores</td>
//               <td class="text-sm">2</td>
//               <td class="text-sm">2</td>
//               <td class="text-sm">2</td>
//               <td class="text-sm">2</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </section>
//   );
// }

// export default Comparision;

"use client";

import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";
import React from "react";
import { useRef } from "react";

function Comparison() {
  const divRef = useRef(null);

  const scrollToElement = () => {
    if (divRef.current !== null) {
      divRef.current.scrollIntoView({ behavior: "smooth" });
      console.log("scrolling");
    }
  };

  return (
    <>
      <section
        class="flex flex-col items-center justify-center w-full px-4 lg:px-12 pt-2 pb-5 mt-16 mb-10 container mx-auto"
        id="comparision"
      >
        <div onMouseEnter={() => scrollToElement()}>
          <p
            class={
              "font-bold text-4xl mb-16 md:mb-10 md:text-center leading-[42px] md:leading-[50px] text-[#242424] max-w-[800px] " +
              sourceserifprofont
            }
          >
            The Resources Determined Perfectly for the{" "}
            <span className="text-[#1818B3]">Hosting Plans</span> you Choose
          </p>
        </div>

        <div
          ref={divRef}
          className="max-h-[900px] overflow-y-hidden overflow-x-scroll xl:overflow-x-hidden border border-blue-500 rounded-[24px] grid grid-rows-1 w-full"
        >
          <div className="border border-b-blue-500">
            <table
              class="border-separate border-none comparision-table table-auto w-full px-8 pt-2 pb-2 text-center min-w-max"
              cellpadding="20px"
            >
              <thead>
                <tr>
                  <th class="divide-y font-[600] text-[25px]">
                    Plans & Features
                  </th>
                  <th>
                    <p class="mb-2">Rh-15</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      1,199
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (50% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Rh-30</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      1,999
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (50% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Rh-50</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      2,999
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (50% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                  </th>
                  <th>
                    <p class="mb-2">Rh-100</p>
                    <p class="text-4xl font-bold gap-3">
                      <span class="text-lg">रू.</span>
                      4,599
                      <span class="text-xl font-[Poppins] font-normal">
                        {" "}
                        /mo
                      </span>
                    </p>
                    <p class="mt-2 mb-2 font-medium bg-[#FFEEA9] text-xs px-1 w-fit">
                      With a 1-yr term (50% savings)
                    </p>
                    <p class="text-xs mb-2 font-normal text-gray-500">
                      Renews at same price
                    </p>
                  </th>
                </tr>
              </thead>
            </table>
          </div>
          <div className="max-h-[600px] overflow-scroll">
            <table
              class="border-separate border-none comparision-table table-auto w-full px-8 text-center min-w-max"
              cellpadding="20px"
            >
              <tbody className="w-full">
                <tr>
                  <td class="text-right text-sm font-medium">
                    No. of cPanel <br />
                    Accounts
                  </td>
                  <td class="text-sm">15</td>
                  <td class="text-sm">30</td>
                  <td class="text-sm">50</td>
                  <td class="text-sm">100</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    nvme-SSD Space <br /> (in GB)
                  </td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Websites</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Monthly Bandwidth
                  </td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Private Nameservers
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
                  <td class="text-right text-sm font-medium">Email Accounts</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">Offsite Backup</td>
                  <td class="text-sm">Daily</td>
                  <td class="text-sm">Daily</td>
                  <td class="text-sm">Daily</td>
                  <td class="text-sm">Daily</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">WHM</td>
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
                  <td class="text-right text-sm font-medium">cPanel</td>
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
                    Automatic <br />
                    Malware Scanner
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
                    LiteSpeed <br />
                    Web Server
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
                    Immunify360 <br />
                    Protection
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
                    Free SSL <br />
                    Certificate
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
                    Innode
                    <br /> Limit
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                  <td class="text-sm">
                    <i className="bi bi-dash-lg"></i>
                  </td>
                </tr>

                <tr>
                  <td class="text-right text-sm font-medium">
                    No. of <br /> Migrations
                  </td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                  <td class="text-sm">Unlimited</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">
                    Physical Memory <br /> (LVE RAM)
                  </td>
                  <td class="text-sm">2GB</td>
                  <td class="text-sm">2GB</td>
                  <td class="text-sm">2GB</td>
                  <td class="text-sm">2GB</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">IOPS</td>
                  <td class="text-sm">2048</td>
                  <td class="text-sm">2048</td>
                  <td class="text-sm">2048</td>
                  <td class="text-sm">2048</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">I/O</td>
                  <td class="text-sm">20MB/s</td>
                  <td class="text-sm">20MB/s</td>
                  <td class="text-sm">20MB/s</td>
                  <td class="text-sm">20MB/s</td>
                </tr>
                <tr>
                  <td class="text-right text-sm font-medium">vCPU Cores</td>
                  <td class="text-sm">2</td>
                  <td class="text-sm">2</td>
                  <td class="text-sm">2</td>
                  <td class="text-sm">2</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="border border-t-blue-500">
            <table
              class="border-separate border-none comparision-table table-auto w-full px-8 pb-2 pt-2 text-center min-w-max"
              cellpadding="20px"
            >
              <tfoot>
                <tr>
                  <th></th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-15">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Add to cart
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-30">
                      <button
                        class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300"
                        id="addToCart"
                      >
                        Add to cart
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-50">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Add to cart
                      </button>
                    </Link>
                  </th>
                  <th>
                    <Link href="https://myaccount.nestwebhost.com/index.php?rp=/store/reseller-hosting/rh-100">
                      <button class="w-[75%] text-center p-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition ease-in-out duration-300">
                        Add to cart
                      </button>
                    </Link>
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

export default Comparison;
