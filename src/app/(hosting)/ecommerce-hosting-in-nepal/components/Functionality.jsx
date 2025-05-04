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
          All <span className="text-[#3759F7]">eCommerce Hosting</span> plans
          consist of
        </p>
        <p
          className={
            "font-[400] text-xl leading-[100%] text-[#242424] mt-5 " +
            dmsansfont
          }
        >
          Get all these features with our eCommerce hosting plans.
        </p>
      </div>
      <div className="grid gap-8 grid-cols-1 lg:grid-cols-1">
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col items-center">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Fast Loading Speeds
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] leading-6 max-w-md pt-2 text-center " +
                  dmsansfont
                }
              >
                Optimized server performance for quick page load times,
                enhancing user experience
              </p>
            </div>
            <div className="flex justify-center items-end">
              <Image
                src="/images/optimized/ecom-hosting/grid1.png"
                height={216}
                width={450}
                alt="image1"
              />
            </div>
          </div>

          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col items-center">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 text-center " +
                  poppinsfont
                }
              >
                Scalable Storage and Bandwidth
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] leading-6 max-w-md pt-2 text-center " +
                  dmsansfont
                }
              >
                Easily handle traffic spikes and grow your business without
                downtime
              </p>
            </div>
            <div className="flex justify-center items-end">
              <Image
                src="/images/optimized/ecom-hosting/grid2.png"
                height={274}
                width={380}
                alt="image2"
                className="rounded-2xl"
              />
            </div>
          </div>

          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col items-center ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 text-center " +
                  poppinsfont
                }
              >
                24/7 Customer Support
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] leading-6 max-w-md pt-2 text-center " +
                  dmsansfont
                }
              >
                Round-the-clock customer support to address any technical issues
                or concerns promptly.
              </p>
            </div>
            <div className="flex justify-end items-end w-full rounded-t-2xl">
              <Image
                src="/images/optimized/ecom-hosting/grid3.png"
                height={206}
                width={430}
                alt="image3"
                className="rounded-2xl"
              />
            </div>
          </div>
          <div className="xl:col-span-3 bg-[#F7F7F7] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008] grid xl:grid-cols-10">
            <div className="lg:col-span-3 flex flex-col justify-center p-6">
              <div>
                <p
                  className={
                    "font-[600] text-lg lg:text-xl leading-8 text-[#0E0E0E] text-center lg:text-left " +
                    poppinsfont
                  }
                >
                  Advanced Security
                </p>
                <p
                  className={
                    "font-[300] text-base text-[#393939] max-w-md pt-2 text-center lg:text-left " +
                    dmsansfont
                  }
                >
                  Security measures including SSL certificates, firewalls, and
                  backups to protect sensitive customer data.
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col-reverse justify-center items-end">
              <Image
                src="/images/optimized/ecom-hosting/grid4.png"
                height={477}
                width={850}
                alt="image6"
                className="rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2">
          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col items-center ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 text-center " +
                  poppinsfont
                }
              >
                99% Uptime Guaranteed
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] max-w-lg leading-6 pt-2 text-center " +
                  dmsansfont
                }
              >
                Reliable hosting infrastructure with a high uptime guarantee to
                ensure your store is always accessible
              </p>
            </div>
            <div className="flex justify-center items-end rounded-t-2xl">
              <Image
                src="/images/optimized/ecom-hosting/grid5.png"
                height={252}
                width={340}
                alt="image4"
                className="image4"
              />
            </div>
          </div>

          <div className="bg-[#F7F7F7] grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_4px_21px_0px_#00000008]">
            <div className="p-6 flex flex-col items-center">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 text-center " +
                  poppinsfont
                }
              >
                Daily Automated Backups
              </p>
              <p
                className={
                  "font-[300] text-base text-[#393939] leading-6 pt-2 max-w-lg text-center " +
                  dmsansfont
                }
              >
                Nest Nepal's daily automated backups guarantee data security,
                providing peace of mind for seamless recovery.
              </p>
            </div>
            <div className="flex justify-center items-end rounded-t-2xl">
              <Image
                src="/images/optimized/ecom-hosting/grid6.png"
                height={336}
                width={440}
                alt="image5"
                className="rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
