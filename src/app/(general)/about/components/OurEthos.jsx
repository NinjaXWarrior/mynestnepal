import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Core = () => {
  return (
    <div className="consistent my-8 lg:mb-18" id="values">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6">
        <div className="grid lg:grid-rows-12 gap-3 sm:gap-6">
          <div className="lg:row-span-2">
            <h2 className="font-bold text-[22px] sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-[#2F2F2F]">
              Our Core Values
            </h2>
            <h3
              className={
                "font-[400] sm:font-[500] text-xs sm:text-base leading-5 sm:leading-6 text-[#282828] mt-2 md:pt-4 max-w-[610px] " +
                dmsansfont
              }
            >
              At Nest Nepal, we're all about honesty, trustworthiness, and
              personal connections. No corporate mumbo jumbo here, just genuine
              values.
            </h3>
          </div>

          <div className="card-bg lg:row-span-6 text-white overflow-hidden flex flex-col">
            <div className="p-4 sm:p-6 flex flex-col gap-1">
              <p className="font-bold text-base sm:text-xl md:text-2xl lg:text-3xl leading-tight">
                A Better Place For All
              </p>
              <p className="font-[400] text-xs sm:text-base">
                We're committed to building a digital ecosystem that's
                inclusive, empowering, and accessible to everyone.
              </p>
            </div>
            <div className="mt-auto hidden lg:block">
              <Image
                className="w-full h-auto object-cover "
                src="/images/about/first.png"
                alt="values"
                width={720}
                height={329}
              />
            </div>
          </div>

          <div className="card-bg relative lg:row-span-4">
            <div className="absolute top-10 2xl:top-20 right-0 hidden xl:block z-0">
              <Image
                className="z-0"
                src="/images/optimized/about/hand.png"
                width={333}
                height={117}
                alt=""
              />
            </div>
            <div className="absolute top-4 left-1/3 lg:block hidden">
              <Image
                className="z-0"
                src="/images/optimized/about/lock.png"
                width={105}
                height={105}
                alt=""
              />
            </div>
            <div className="flex flex-col z-10 text-white items-start justify-end h-full gap-2 p-6">
              <p
                className={
                  "font-bold z-10 text-lg sm:text-xl md:text-2xl lg:text-3xl lg:text-[30px]  "
                }
              >
                Reliability and Security
              </p>
              <p className="font-[400] text-xs sm:text-base">
                We provide rock-solid digital secure infrastructure you can
                count on—day in, day out.
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-rows-2 gap-3 sm:gap-6 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
            <div className="card-bg overflow-hidden grid grid-cols-1 lg:grid-rows-2 relative rounded-lg">
              <div className="absolute -left-10 hidden lg:block">
                <Image
                  src="/images/about/second.png"
                  width={380}
                  height={275}
                  alt="paper"
                  className="lg:h-[320px] object-contain"
                />
              </div>
              <div className="hidden lg:block"></div>
              <div className="flex  z-10 flex-col justify-end p-6">
                <p
                  className={
                    "font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl lg:text-[30px]  "
                  }
                >
                  Create Clarity
                </p>
                <p className="font-[400] text-xs sm:text-base pt-1 sm:pt-2">
                  We simplify technology with easy to understand, use, and trust
                  solutions.
                </p>
              </div>
            </div>

            <div className="card-bg relative">
              <div className="absolute bottom-0 -left-5 hidden lg:block">
                <Image
                  src="/images/optimized/about/aboutgirl.png"
                  width={280}
                  height={356}
                  alt=""
                  className="lg:h-[350px] 2xl:h-full object-contain"
                />
              </div>
              <div className="relative z-[10] flex flex-col justify-center lg:items-end p-4 sm:p-6 w-full lg:text-right">
                <p
                  className={
                    "font-bold text-base sm:text-xl md:text-2xl lg:text-[30px] " +
                    poppinsfont
                  }
                >
                  Stay Curious
                </p>
                <p
                  className={
                    "font-[400] text-xs sm:text-base lg:max-w-[140px] pt-1 sm:pt-2 " +
                    dmsansfont
                  }
                >
                  Curiosity fuels our innovation and smarter solutions every
                  day.
                </p>
              </div>
            </div>
          </div>

          <div className="card-bg relative h-fit lg:h-full">
            <div className="absolute bottom-0 right-0 hidden lg:block">
              <Image
                src="/images/optimized/about/rocket4.png"
                width={514}
                height={340}
                alt=""
              />
            </div>
            <div className="relative z-[10] flex flex-col justify-center p-4 sm:p-6 lg:block w-full">
              <p
                className={
                  "font-bold text-base sm:text-xl md:text-2xl lg:text-[30px] " +
                  poppinsfont
                }
              >
                Innovation and Growth
              </p>
              <p
                className={
                  "font-[400] text-xs sm:text-base lg:max-w-[240px] pt-1 sm:pt-2 " +
                  dmsansfont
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
