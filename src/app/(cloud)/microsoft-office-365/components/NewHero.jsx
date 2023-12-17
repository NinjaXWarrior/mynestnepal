import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const NewHero = () => {
  return (
    <section class="bg-[#3166C2] text-[rgb(255,255,255)] bg-gradient-to-r from-[#F3F3F3] to-[#F3F3F3] relative">
      <div className="px-8 lg:px-16 pt-14 pb-14 md:py-10">
        <div className="md:container flex flex-row w-full items-center">
          {/* no padding */}
          <div className="xl:flex items-center justify-center hidden relative pe-16 basis-2/5">
            <Image src="/images/microsoft/main.png" width={400} height={400} />
            {/* last right 28 */}
            <div className="bg-white rounded-2xl text-black p-5 absolute right-20 bottom-6 box-glow flex flex-col">
              <div
                className={
                  "font-[600] text-[#4D4D4D] text-[10px] ps-1 " + poppinsfont
                }
              >
                Available Only at{" "}
              </div>
              <div className="font-[600] text-[40px] text-[#407BFF] leading-10">
                Rs. 499
              </div>
              <div
                className={
                  "w-full text-right font-[600] text-[10px] text-[#8E8E8E] " +
                  poppinsfont
                }
              >
                per month
              </div>
              <div className="text-[#FFC46C] font-[400] text-[24px] text-center mt-1">
                <s>Rs.999</s>
              </div>
              <Link href="#plans" className="mt-3 w-full">
                <button className="bg-[#3166C2] h-[38px] rounded-[10px] text-white text-[12px] w-full hover:bg-[#2a487b] transition-all duration-200 ease-in-out">
                  Get a quotation
                </button>
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-start justify-center basis-full xl:basis-3/5 ps-0 xl:ps-10">
            <p
              class={
                "text-[#808080] uppercase font-bold tracking-wider lg:text-left " +
                poppinsfont
              }
            >
              Microsoft 365
            </p>
            <div
              class={
                "text-[#3686F7] w-full mt-3 mb-3 font-[700] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] md:text-left lg:text-left relative leading-[48px] non-italic " +
                sourceserifprofont
              }
            >
              Collaborate, Create &
              <div className="flex items-center w-full justify-start">
                <div>connect with</div>
                <Image
                  src="/images/microsoft/logo.png"
                  width={125}
                  height={125}
                  className="ms-5"
                />
              </div>
            </div>
            <div
              className={"text-[#C6C6C6] grid grid-cols-2 text-[16px] gap-x-4"}
            >
              <div
                className={
                  "text-[#747474] flex items-center justify-start mt-3 " +
                  poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                Get Real-time Collaboration
              </div>
              <div
                className={
                  "text-[#747474] flex items-center justify-start mt-3 " +
                  poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                Witness the power of Cloud-Powered Storage
              </div>
              <div
                className={
                  "text-[#747474] flex items-center justify-start mt-3 " +
                  poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                Get Constantly Updated Apps
              </div>
              <div
                className={
                  "text-[#747474] flex items-center justify-start mt-3 " +
                  poppinsfont
                }
              >
                <Image
                  src="/images/other/tick.png"
                  height={20}
                  width={20}
                  className="me-2"
                />
                Integrated Security and Compliance
              </div>
            </div>
            <div
              className={
                "text-[#595959] mt-8 font-[600] text-[24px] " + poppinsfont
              }
            >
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
                  Productive Collaboration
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
                  Incresed Security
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
                  Improved Performance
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
        </div>
      </div>
    </section>
  );
};

export default NewHero;
