import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Damion } from "next/font/google";
import Image from "next/image";

const Functionality = () => {
  return (
    <div className="container py-12">
      <div
        className={
          "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " +
          montserratfont
        }
      >
        <h2>Why Choose Bigin with Nest Nepal?</h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] pt-3 sm:pt-5 " +
            poppinsfont
          }
        >
          All of our Bigin plans consist of the following features.
        </h3>
      </div>
      <div className="grid gap-6 grid-cols-1 xl:grid-rows-2 lg:grid-cols-1">
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          <div className="grid bg-[#F8F4E8] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="justify-center items-center rounded-t-2xl hidden lg:flex">
              <Image
                src="/images/optimized/zoho-bigin/grid1.png"
                height={217}
                width={333}
                alt="Pipeline Management"
                className="w-full h-full rounded-2xl"
              />
            </div>
            <div className="p-6 flex flex-col justify-end items-center text-center">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Pipeline Management{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 " +
                  dmsansfont
                }
              >
                Easy deal tracking with drag-and-drop, multi-sales pipeline
                management.
              </p>
            </div>
          </div>

          <div className="grid bg-[#F8F4E8] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="justify-center items-centerrounded-t-2xl hidden lg:flex">
              <Image
                src="/images/optimized/zoho-bigin/grid2.png"
                height={220}
                width={296}
                alt="Multichannel Communications"
              />
            </div>
            <div className="p-6 flex flex-col justify-end items-center text-center">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Multichannel Communications{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 " +
                  dmsansfont
                }
              >
                Communicate with customers directly from the CRM & various
                social media channels.
              </p>
            </div>
          </div>

          <div className="grid bg-[#F8F4E8] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="justify-center items-centerrounded-t-2xl hidden lg:flex">
              <Image
                src="/images/optimized/zoho-bigin/grid3.png"
                height={230}
                width={366}
                alt="Contact & Deal Management"
              />
            </div>
            <div className="p-6 flex flex-col justify-end items-center text-center">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Contact & Deal Management{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 " +
                  dmsansfont
                }
              >
                Store & manage all customer interactions and their customization
                in one place.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#2CF984] xl:bg-[url('/images/optimized/zoho-bigin/greenbg.png')] bg-cover border-[1px] p-6 sm:p-8 border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114] flex flex-col justify-center items-center">
          <p
            className={
              "font-[600] text-lg lg:text-xl leading-8 text-[#0E0E0E] " +
              poppinsfont
            }
          >
            Seamless Integration
          </p>
          <p
            className={
              "font-[300] text-sm sm:text-base text-center text-[#393939] max-w-[482px] pt-2 " +
              dmsansfont
            }
          >
            Easy deal tracking with drag-and-drop, multi-sales pipeline
            management.
          </p>
        </div>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          <div className="grid lg:grid-cols-2 bg-[#F8F4E8] rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border-[1px] border-[#F5F5F5]">
            <div className="p-6 flex flex-col justify-center  text-center lg:text-left items-center lg:items-start">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Workflow Automation{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 md:max-w-[245px] pt-2 " +
                  dmsansfont
                }
              >
                Reduce manual work with predefined workflows & follow-ups
              </p>
            </div>
            <div className="justify-center items-center rounded-t-2xl hidden lg:flex py-2">
              <Image
                src="/images/optimized/zoho-bigin/grid4.png"
                height={302}
                width={240}
                alt="Workflow Automation"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 bg-[#F8F4E8] rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border-[1px] border-[#F5F5F5]">
            <div className="justify-center md:justify-end items-center rounded-t-2xl hidden lg:flex py-2">
              <Image
                src="/images/optimized/zoho-bigin/grid5.png"
                height={253}
                width={347}
                alt="Remote Access"
              />
            </div>
            <div className="p-6 flex flex-col justify-center text-center lg:text-left items-center lg:items-start">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Remote Access{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 md:max-w-[204px] pt-2 " +
                  dmsansfont
                }
              >
                Manage deals and contacts anywhere with our Cloud-Based Access
                and mobile app.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
