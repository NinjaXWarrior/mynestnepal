import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const NewHero = () => {
  return (
    <section class="bg-[#3166C2] text-[rgb(255,255,255)] bg-gradient-to-r from-[#2441A4] to-[#2441A4] relative">
      <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
        <div className="md:container flex flex-row w-full items-center">
          <div className="flex flex-col items-start justify-center xl:ms-16 basis-full xl:basis-3/5">
            <p
              class={
                "uppercase font-bold tracking-wider lg:text-left " + poppinsfont
              }
            >
              Cloud HOSTING | managed cloud Host IN NEPAL
            </p>
            <p
              class={
                "w-full mt-3 mb-3 font-[700] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic " +
                sourceserifprofont
              }
            >
              Performance you’ve ever wanted & Price you’ll never get.
            </p>
            <div className={"text-[#C6C6C6] grid grid-cols-2 text-[16px]"}>
              <div
                className={
                  "flex items-center justify-start mt-3 " + poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                Powerful computing capabilities
              </div>
              <div
                className={
                  "flex items-center justify-start mt-3 " + poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                Exclusive CPU, RAM, and storage resources
              </div>
              <div
                className={
                  "flex items-center justify-start mt-3 " + poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                99.99% uptime guarantee
              </div>
              <div
                className={
                  "flex items-center justify-start mt-3 " + poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                100% support guarantee
              </div>
            </div>
            <div className={"mt-8 font-[600] text-[24px] " + poppinsfont}>
              We Provide -
            </div>
            <div className="mt-4 grid grid-cols-2 w-full md:w-auto md:grid-cols-4">
              <div
                className={
                  "box-glow me-4 md:ms-0 w-auto md:me-8 h-[120px] md:w-[120px] rounded-[20px] bg-white text-[#3166C2] font-[500] flex flex-col items-center justify-center " +
                  poppinsfont
                }
              >
                <div>
                  <Image
                    src="/images/cloud-hosting/scalability.png"
                    width={70}
                    height={70}
                    className="px-3 pb-3"
                  />
                </div>
                <div className="text-center text-[14px] leading-5">
                  High Speed Storage SSDs
                </div>
              </div>
              <div
                className={
                  "box-glow ms-4 md:ms-0 w-auto md:me-8 h-[120px] md:w-[120px] rounded-[20px] bg-white text-[#3166C2] font-[500] flex flex-col items-center justify-center " +
                  poppinsfont
                }
              >
                <div>
                  <Image
                    src="/images/cloud-hosting/cost.png"
                    width={70}
                    height={70}
                    className="px-3 pb-3"
                  />
                </div>
                <div className="text-center text-[14px] leading-5">
                  Enhanced Security
                </div>
              </div>
              <div
                className={
                  "box-glow me-4 md:ms-0 w-auto mt-6 md:mt-0 md:me-8 h-[120px] md:w-[120px] rounded-[20px] bg-white text-[#3166C2] font-[500] flex flex-col items-center justify-center " +
                  poppinsfont
                }
              >
                <div>
                  <Image
                    src="/images/cloud-hosting/reliability.png"
                    width={70}
                    height={70}
                    className="px-3 pb-3"
                  />
                </div>
                <div className="text-center text-[14px] leading-5">
                  {" "}
                  Dedicated IP Address
                </div>
              </div>
              <div
                className={
                  "box-glow ms-4 md:ms-0 w-auto mt-6 md:mt-0 md:me-8 h-[120px] md:w-[120px] rounded-[20px] bg-white text-[#3166C2] font-[500] flex flex-col items-center justify-center " +
                  poppinsfont
                }
              >
                <div>
                  <Image
                    src="/images/cloud-hosting/accessibility.png"
                    width={70}
                    height={70}
                    className="px-3 pb-3"
                  />
                </div>
                <div className="text-center text-[14px] leading-5">
                  24x7 Support Guranteed
                </div>
              </div>
            </div>
          </div>
          {/* no padding */}
          <div className="xl:flex items-center justify-center hidden relative pe-16 basis-2/5">
            <Image src="/images/vps/main.png" width={400} height={400} />
            {/* last right 28 */}
            <div className="bg-white rounded-2xl text-black p-5 absolute right-10 bottom-20 box-glow flex flex-col">
              <div className="font-[400] text-[#4D4D4D] text-[14px]">
                Available Only at{" "}
              </div>
              <div className="font-['Yeseva_One'] font-[700] text-[32px] text-[#F58400] mt-1">
                <span className="text-[24px]">Rs.</span> 2,499/yr
              </div>
              <Link href="#plans" className="mt-4 w-full">
                <button className="bg-[#3166C2] h-[38px] rounded-[10px] text-white text-[12px] w-full hover:bg-[#2a487b] transition-all duration-200 ease-in-out">
                  Host website
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewHero;
