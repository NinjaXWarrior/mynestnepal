import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Unlock = () => {
  return (
    <div className="container my-12">
      <div className="pb-8">
        <h2
          className={
            "font-[700] text-[22px] md:text-[40px] sm:leading-[130%] text-[#303030] text-center " +
            montserratfont
          }
        >
          Why Choose NordVPN With Nest Nepal?
        </h2>
        <p
          className={
            "text-sm md:text-lg font-[500] text-[#202020] sm:leading-[140%] text-center py-2 md:py-4 " +
            dmsansfont
          }
        >
          Get all these powerful features with our NordVPN plans.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="md:col-span-3 bg-[#4580FF] rounded-2xl flex flex-col justify-between">
          <div className="p-6">
            <p
              className={
                "font-semibold text-lg md::text-xl lg:text-[22px] sm:leading-[100%] text-[#FFFFFF] " +
                poppinsfont
              }
            >
              Enterprise-Grade Security Made Simple{" "}
            </p>
            <p
              className={
                "font-normal text-sm sm:text-base sm:leading-6 text-[#FFFFFF] pt-2 " +
                dmsansfont
              }
            >
              NordVPN protects your data with powerful encryption and advanced
              protocols.
            </p>
          </div>
          <div className="">
            <Image
              src="/images/optimized/nord-vpn/unlock/grid1.png"
              alt="Enterprise-Grade Security Made Simple"
              height={600}
              width={600}
              className="h-full w-full rounded-b-2xl"
            />
          </div>
        </div>
        <div className="md:col-span-2 bg-[#FFFFFF] border border-[#EFEFEF] rounded-2xl flex flex-col justify-between">
          <div className="p-6 border-b border-[#EFEFEF]">
            <p
              className={
                "font-semibold text-lg md::text-xl lg:text-[22px] sm:leading-[100%] text-[#4288FF] " +
                poppinsfont
              }
            >
              Optimized Server Performance{" "}
            </p>
            <p
              className={
                "font-normal text-sm sm:text-base sm:leading-6 text-[##091329CC] pt-2 " +
                dmsansfont
              }
            >
              Enjoy ultra-low latency and fast connection times across a global
              network of optimized servers.
            </p>
          </div>
          <div className="flex justify-center py-4">
            <Image
              src="/images/optimized/nord-vpn/unlock/grid2.png"
              alt="Optimized Server Performance"
              height={258}
              width={258}
            />
          </div>
          <div></div>
        </div>
        <div className="md:col-span-2 bg-[#FFFFFF] border border-[#EFEFEF] rounded-2xl flex flex-col justify-between">
          <div className="p-6 border-b border-[#EFEFEF]">
            <p
              className={
                "font-semibold text-lg md::text-xl lg:text-[22px] sm:leading-[100%] text-[#4288FF] " +
                poppinsfont
              }
            >
              Fast, Reliable, and Private
            </p>
            <p
              className={
                "font-normal text-sm sm:text-base sm:leading-6 text-[##091329CC] pt-2 " +
                dmsansfont
              }
            >
              Reliable and efficient email communication for businesses of all
              sizes.
            </p>
          </div>
          <div className="flex justify-center py-4">
            <Image
              src="/images/optimized/nord-vpn/unlock/grid3.png"
              alt="Fast, Reliable, and Private"
              height={228}
              width={258}
            />
          </div>
          <div></div>
        </div>
        <div className="md:col-span-3 bg-[#FFFFFF] border border-[#EFEFEF] rounded-2xl flex flex-col justify-between">
          <div className="p-6 border-b border-[#EFEFEF]">
            <p
              className={
                "font-semibold text-lg md:text-xl lg:text-[22px] sm:leading-[100%] text-[#4288FF] " +
                poppinsfont
              }
            >
              One Account. Total Protection.
            </p>
            <p
              className={
                "font-normal text-sm sm:text-base sm:leading-6 text-[##091329CC] pt-2 " +
                dmsansfont
              }
            >
              Whether you're traveling, working remotely, or managing a global
              team, get secure access to worldwide content and tools.
            </p>
          </div>
          <div className="pt-4">
            <Image
              src="/images/optimized/nord-vpn/unlock/grid4.png"
              alt="One Account. Total Protection."
              height={600}
              width={600}
              className="h-full w-full"
            />
          </div>
        </div>
        <div className="md:col-span-3 bg-[#4580FF] rounded-2xl flex flex-col justify-between min-h-[340px]">
          {" "}
          <div className="p-6">
            <p
              className={
                "font-semibold text-lg md::text-xl lg:text-[22px] sm:leading-[100%] text-[#FFFFFF] " +
                poppinsfont
              }
            >
              Freedom to Work and Browse From Anywhere
            </p>
            <p
              className={
                "font-normal text-sm sm:text-base sm:leading-6 text-[#FFFFFF] pt-2 " +
                dmsansfont
              }
            >
              Whether you're traveling, working remotely, or managing a global
              team, get secure access to worldwide content and tools.
            </p>
          </div>
          <div className="">
            <Image
              src="/images/optimized/nord-vpn/unlock/grid5.png"
              alt="Freedom to Work and Browse From Anywhere"
              height={600}
              width={600}
              className="h-full w-full"
            />
          </div>
        </div>
        <div className="md:col-span-2 bg-[#FFFFFF] border border-[#EFEFEF] rounded-2xl flex flex-col justify-between">
          <div className="p-6 border-b border-[#EFEFEF]">
            <p
              className={
                "font-semibold text-lg md::text-xl lg:text-[22px] sm:leading-[100%] text-[#4288FF] " +
                poppinsfont
              }
            >
              Built for Modern Threats
            </p>
            <p
              className={
                "font-normal text-sm sm:text-base sm:leading-6 text-[##091329CC] pt-2 " +
                dmsansfont
              }
            >
              Get Threat Protection, Meshnet features, and more to guard against
              today’s most common online risks
            </p>
          </div>
          <div className="pt-4">
            <Image
              src="/images/optimized/nord-vpn/unlock/grid6.png"
              alt="Built for Modern Threats"
              height={600}
              width={600}
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unlock;
