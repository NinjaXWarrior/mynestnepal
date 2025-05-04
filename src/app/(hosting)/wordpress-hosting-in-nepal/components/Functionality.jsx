import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Damion } from "next/font/google";
import Image from "next/image";
import React from "react";

const Functionality = () => {
  return (
    <div className="container my-12">
      <div className="flex flex-col items-center justify-center text-center pb-12">
        <p
          className={
            "font-[700] text-3xl md:text-4xl lg:text-[40px] lg:leading-[50.4px] text-[#242424] " +
            montserratfont
          }
        >
          All <span className="text-[#3759F7]">WordPress Hosting</span> plans
          consist of
        </p>
        <p
          className={
            "font-[400] text-xl leading-[100%] text-[#242424] mt-5 " +
            dmsansfont
          }
        >
          Get all these features with our wordPress hosting plans.
        </p>
      </div>
      <div className="grid gap-8">
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Uninterrupted Performance
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] leading-6 max-w-sm pt-2 " +
                  dmsansfont
                }
              >
                Ensure zero downtime with a guaranteed 99.9% uptime for a smooth
                UX & better SEO.
              </p>
            </div>
            <div className="flex justify-center items-center">
              <Image
                src="/images/optimized/wordpress-hosting/grid1.png"
                height={216}
                width={400}
                alt="image1"
                className="w-full"
              />
            </div>
          </div>
          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                High-Performing Websites
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] leading-6 max-w-sm pt-2 " +
                  dmsansfont
                }
              >
                Blazing-fast page speed with NVMe SSD storage, LiteSpeed web
                servers & more.
              </p>
            </div>
            <div className="flex justify-center items-center">
              <Image
                src="/images/optimized/wordpress-hosting/grid2.png"
                height={274}
                width={450}
                alt="image2"
                className="h-full w-full rounded-2xl"
              />
            </div>
          </div>
          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                1 Click Wordpress Installation
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] leading-6 max-w-sm pt-2 " +
                  dmsansfont
                }
              >
                WordPress hosting features a user-friendly one-click
                installation for easy setup.
              </p>
            </div>
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/wordpress-hosting/grid3.png"
                height={206}
                width={426}
                alt="image3"
                className="h-full w-full rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                WordPress Specific Support
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] max-w-lg leading-6 pt-2  " +
                  dmsansfont
                }
              >
                Focus on growing your site while we handle the technical side
                with 24/7 support from platform experts.
              </p>
            </div>
            <div className="flex justify-center items-end rounded-t-2xl">
              <Image
                src="/images/optimized/wordpress-hosting/grid4.png"
                height={252}
                width={420}
                alt="image4"
                className=""
              />
            </div>
          </div>

          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Enhanced Site Security
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] leading-6 pt-2 max-w-lg " +
                  dmsansfont
                }
              >
                Data safety and worry-free website management with free SSL
                certificates, automated backups, DDoS protection, and more.
              </p>
            </div>
            <div className="flex justify-end items-end rounded-t-2xl">
              <Image
                src="/images/optimized/wordpress-hosting/grid5.png"
                height={336}
                width={700}
                alt="image5"
                className="rounded-2xl"
              />
            </div>
          </div>
          <div className="xl:col-span-3 bg-[#F7F7F7] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008] grid xl:grid-cols-10">
            <div className="lg:col-span-3 flex flex-col justify-center p-6">
              <div>
                <p
                  className={
                    "font-[600] text-lg lg:text-xl leading-8 text-[#0E0E0E] max-w-[275px] " +
                    poppinsfont
                  }
                >
                  Scalable For Anyone
                </p>
                <p
                  className={
                    "font-[300] text-base text-[#393939] max-w-sm pt-2 " +
                    dmsansfont
                  }
                >
                  Keep your website performing at its best, whether you’re a
                  blogger, business, or eCommerce site. Keep your website
                  performing at its best,
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col-reverse justify-end items-end">
              <Image
                src="/images/optimized/wordpress-hosting/grid6.png"
                height={477}
                width={957}
                alt="image6"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
