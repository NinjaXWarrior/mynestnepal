import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import React from "react";

const Core = () => {
  return (
    <div className="container my-12 pb-12 " id="values">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grid lg:grid-rows-12 gap-6">
          <div className="lg:row-span-2">
            <h2
              className={
                "font-semibold text-[22px] sm:text-3xl md:text-4xl lg:text-5xl leading-[44px] text-[#2F2F2F] " +
                montserratfont
              }
            >
              Our Core Values
            </h2>
            <h3
              className={
                "font-[400] sm:font-medium text-sm sm:text-lg leading-6 text-[#282828] md:pt-4 max-w-[610px] "
              }
            >
              At Nest Nepal, we're all about honesty, trustworthiness, and
              personal connections. No corporate mumbo jumbo here, just genuine
              values.
            </h3>
          </div>

          <div className="bg-[#FFF9E0] relative  xl:h-112! lg:overflow-hidden lg:row-span-6 rounded-lg">
            <div className="p-6 pb-0 flex flex-col gap-2 ">
              <p
                className={
                  "font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl leading-8  "
                }
              >
                A Better Place For All
              </p>
              <p
                className={
                  "font-[400] text-sm max-w-[300px] sm:text-base  "
                }
              >
                We’re committed to building a digital ecosystem that’s
                inclusive, empowering, and accessible to everyone.
              </p>
            </div>
            <div className=" lg:h-[329px]  pointer-events-none absolute bottom-0 xl:bottom-25 right-8 max-h-full justify-end items-end ">
              <Image
                src="/images/optimized/about/aboutus.png"
                alt="values"
                width={538}
                height={329}
                className="lg:scale-115 hidden lg:block"
              />
            </div>
          </div>


          <div className="bg-[#EAFFE2] rounded-lg  relative lg:row-span-4">
            <div className="absolute top-20 right-0 hidden xl:block">
              <Image
                src="/images/optimized/about/hand.png"
                width={333}
                height={117}
                alt=""
              />
            </div>
            <div className="absolute top-4 left-1/3 lg:block hidden">
              <Image
                src="/images/optimized/about/lock.png"
                width={105}
                height={105}
                alt=""
              />
            </div>
            <div className="flex flex-col  items-start justify-end h-full gap-2 p-6">
              <p
                className={
                  "font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl lg:text-[30px] "
                }
              >
                Reliability and Security
              </p>
              <p
                className={
                  "font-[400] text-sm sm:text-base max-w-[383px]"
                }
              >
                We provide rock-solid digital secure infrastructure you can
                count on—day in, day out.
              </p>
            </div>
          </div>
        </div>


        <div className="grid  gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#D3E5FF] grid grid-cols-1  relative rounded-lg">
              <div className="absolute -left-0 hidden lg:block">
                <Image
                  src="/images/optimized/about/search.png"
                  width={380}
                  height={275}
                  alt="paper"
                  className=""
                />
              </div>
              <div className="hidden lg:block"></div>
              <div className="flex flex-col justify-end p-6 pt-0">
                <p
                  className={
                    "font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl lg:text-[30px] "
                  }
                >
                  Create Clarity
                </p>
                <p
                  className={
                    "font-[400] text-sm sm:text-base pt-2 " +
                    dmsansfont
                  }
                >
                  We simplify technology with easy to understand, use, and trust
                  solutions.
                </p>
              </div>
            </div>

            <div className="bg-[#FFE4E4] rounded-lg relative">
              <div className="absolute bottom-0 -left-5 hidden lg:block">
                <Image
                  src="/images/optimized/about/aboutgirl.png"
                  width={258}
                  height={356}
                  alt="About nest nepal"
                  className="xl:w-[258px] xl:h-[356px] lg:w-[200px] lg:h-[275px] object-contain"
                />
              </div>
              <div className="flex flex-col justify-center lg:items-end p-6 w-full lg:text-right">
                <p
                  className={
                    "font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl lg:text-[30px] "
                  }
                >
                  Stay Curious
                </p>
                <p
                  className={
                    "font-[400] text-sm sm:text-base  lg:max-w-[140px] pt-2 " +
                    dmsansfont
                  }
                >
                  Curiosity fuels our innovation and smarter solutions every
                  day.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#E1DEFF] rounded-lg relative h-fit lg:h-full">
            <div className="absolute bottom-0 right-0 hidden lg:block">
              <Image
                src="/images/optimized/about/us.png"
                width={650}
                height={340}
                alt=""
              />
            </div>
            <div className="flex flex-col justify-center p-6 lg:block w-full">
              <p
                className={
                  "font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl lg:text-[30px] "
                }
              >
                Innovation and Growth
              </p>
              <p
                className={
                  "font-[400] text-sm sm:text-base  lg:max-w-[240px] pt-2 "
                }
              >
                We embrace change and push boundaries to unlock new
                opportunities for our clients and our team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Core;
