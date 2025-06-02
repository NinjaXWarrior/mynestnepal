import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const Functionality = () => {
  return (
    <div className="container my-12">
      <div className="flex flex-col items-center justify-center text-center pb-12">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] lg:leading-[50.4px] text-[#242424] max-w-[706px] " +
            montserratfont
          }
        >
          What’s So Great about our Google Cloud plans?
        </h2>
      </div>
      <div className="grid gap-8 grid-cols-1 lg:grid-rows-2 lg:grid-cols-1">
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          <div className="grid items-end border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/google-partner/grid1.png"
                height={216}
                width={290}
                alt="image1"
              />
            </div>
            <div className="p-6 flex flex-col justify-center">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Drive Digital Transformation
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 " +
                  dmsansfont
                }
              >
                Empower your business with innovative cloud solutions to
                accelerate growth and efficiency.
              </p>
            </div>
          </div>

          <div className="grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/google-partner/grid2.png"
                height={274}
                width={400}
                alt="image2"
                className="h-full w-full rounded-2xl"
              />
            </div>
            <div className="p-6 flex flex-col justify-end">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Unmatched Security and Reliability
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 " +
                  dmsansfont
                }
              >
                Robust protection for your critical cloud infrastructure.
              </p>
            </div>
          </div>

          <div className="grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/google-partner/grid3.png"
                height={206}
                width={426}
                alt="image3"
                className="h-full w-full"
              />
            </div>
            <div className="p-6 flex flex-col justify-end ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Custom Cloud Solutions
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 " +
                  dmsansfont
                }
              >
                Cloud architectures specifically tailored to meet your unique
                business needs.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
          <div className="grid border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="flex justify-center items-end rounded-t-2xl">
              <Image
                src="/images/optimized/google-partner/grid4.png"
                height={252}
                width={427}
                alt="image4"
              />
            </div>
            <div className="p-6 flex flex-col justify-end ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Foster Innovation and Growth
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] max-w-[500px] leading-6 pt-2 " +
                  dmsansfont
                }
              >
                Leverage cutting-edge cloud solutions to spark innovation and
                fuel sustainable growth.
              </p>
            </div>
          </div>

          <div className="grid items-end border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/google-partner/grid5.png"
                height={336}
                width={600}
                alt="image5"
                className="h-full w-full rounded-2xl"
              />
            </div>
            <div className="p-6 flex flex-col justify-end ">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Efficient Cost Optimization
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 pt-2 max-w-[500px] " +
                  dmsansfont
                }
              >
                Optimize cloud spending without sacrificing your performance and
                scalability.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114] grid lg:grid-cols-11">
          <div className="lg:col-span-4 flex flex-col justify-center p-6">
            <p
              className={
                "font-[600] text-lg lg:text-xl leading-8 text-[#0E0E0E] " +
                poppinsfont
              }
            >
              Expert Support and Strategic Guidance
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#393939] max-w-[345px] pt-2 " +
                dmsansfont
              }
            >
              Gain access to specialized expertise and tailored advice to guide
              your cloud journey.
            </p>
          </div>
          <div className="lg:col-span-7 flex flex-col-reverse justify-center items-center rounded-t-2xl">
            <Image
              src="/images/optimized/google-partner/grid6.png"
              height={336}
              width={600}
              alt="image6"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
