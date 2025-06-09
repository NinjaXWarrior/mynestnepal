import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Functionality = () => {
  return (
    <div className="container py-12" id="plans">
      <div
        className={
          "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " +
          montserratfont
        }
      >
        <h2>What’s So Great About Our AWS Plans?</h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] pt-3 sm:pt-5 " +
            poppinsfont
          }
        >
          Enjoy the following features with every AWS plan
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="grid lg:grid-rows-10 gap-8">
          <div className="lg:row-span-6 p-6 flex flex-col justify-between rounded-2xl shadow-[0px_4px_21px_2px_#00000014]">
            <div className="">
              <p
                className={
                  "font-[600] text-lg sm:text-xl leading-[130%] " + poppinsfont
                }
              >
                World’s Largest Cloud Community
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[381px] pt-2 " +
                  dmsansfont
                }
              >
                Tap into a global network of customers, partners, and experts to
                accelerate your success
              </p>
            </div>
            <div className="hidden lg:flex">
              <Image
                src="/images/optimized/aws/grid1.png"
                height={440}
                width={522}
                alt="World’s Largest Cloud Community"
              />
            </div>
          </div>
          <div className="lg:row-span-4 p-6 grid grid-cols-1 lg:grid-cols-2 rounded-2xl shadow-[0px_4px_21px_2px_#00000014]">
            <div className="">
              <p
                className={
                  "font-[600] text-lg sm:text-xl leading-[130%] lg:text-nowrap " +
                  poppinsfont
                }
              >
                Built-In Security You Can Rely On{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[381px] pt-2 " +
                  dmsansfont
                }
              >
                Protect your data with industry-leading security, trusted by the
                world’s most sensitive organizations.{" "}
              </p>
            </div>
            <div className="lg:flex justify-center items-end hidden">
              <Image
                src="/images/optimized/aws/grid4.png"
                height={240}
                width={240}
                alt="Built-In Security You Can Rely On"
              />
            </div>
          </div>
        </div>
        <div className="grid lg:grid-rows-10 gap-8">
          <div className="lg:row-span-6 grid lg:grid-rows-10 gap-8">
            <div className="row-span-6 grid grid-cols-1 lg:grid-cols-2 p-6 rounded-2xl shadow-[0px_4px_21px_2px_#00000014]">
              <div className="">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-[130%] " +
                    poppinsfont
                  }
                >
                  Expertise You Can Count On{" "}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[313px] pt-2 " +
                    dmsansfont
                  }
                >
                  With unmatched operational expertise and a proven track
                  record, we ensure your business runs smoothly, reliably, and
                  at scale.
                </p>
              </div>
              <div className="hidden lg:flex justify-center items-end">
                <Image
                  src="/images/optimized/aws/grid2.png"
                  height={256}
                  width={280}
                  alt="Expertise You Can Count On"
                />{" "}
              </div>
            </div>
            <div className="flex lg:justify-start lg:items-center lg:row-span-4 p-6 rounded-2xl shadow-[0px_4px_21px_2px_#00000014]">
              <div className="">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-[130%] " +
                    poppinsfont
                  }
                >
                  Drive Transformation & Innovation
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[381px] pt-2 " +
                    dmsansfont
                  }
                >
                  Leverage cutting-edge solutions to accelerate your business
                  growth and stay ahead of the competition.
                </p>
              </div>
              <div className="hidden lg:flex ">
                <Image
                  src="/images/optimized/aws/grid3.png"
                  height={110}
                  width={229}
                  alt="Drive Transformation & Innovation"
                />{" "}
              </div>
            </div>
          </div>
          <div className="lg:row-span-4 p-6  rounded-2xl shadow-[0px_4px_21px_2px_#00000014] relative">
            <div className="">
              <p
                className={
                  "font-[600] text-lg sm:text-xl leading-[130%] " + poppinsfont
                }
              >
                Unmatched Cloud Capabilities{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base leading-[130%] text-[#393939] max-w-[321px] pt-2 " +
                  dmsansfont
                }
              >
                Access the widest range of services to build, scale, optimize
                your applications and turn your ideas into reality.
              </p>
            </div>
            <div className=" hidden xl:flex absolute bottom-5 right-2">
              <Image
                src="/images/optimized/aws/grid6.png"
                height={295}
                width={410}
                alt="Unmatched Cloud Capabilities"
              />{" "}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
