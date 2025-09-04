import Image from "next/image";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { dmsansfont } from "@/components/font/dmsans";

function GlobalVPS() {
  return (
    <div className="container my-12">
      <h2
        className={`text-center text-[28px] md:text-[36px] lg:text-[40px] font-[700] leading-[36px] md:leading-[44px] mb-4 text-black ${montserratfont}`}
      >
        Benefits of Global VPS Hosting with Nest Nepal
      </h2>
      <p
        className={`text-center text-[14px] md:text-[16px] lg:text-lg font-[400] leading-[24px] max-w-[791px] mx-auto text-black mb-12 ${poppinsfont}`}
      >
        Exclusive access to allocated resources and more for better performance,
        security, and scalability of your website or application.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-[#E3EFFF] rounded-[20px] grid grid-cols-1 lg:grid-cols-8">
          <div className="py-6 px-6 lg:col-span-5 flex flex-col justify-center">
            <h3
              className={`text-lg md:text-[24px] lg:text-[40px] font-[700] leading-[140%] text-[#3481E6] mb-2 ${poppinsfont}`}
            >
              Reliable Global Support
            </h3>
            <p
              className={`text-sm md:text-[16px] font-[400] leading-[140%] text-[#3481E6] ${dmsansfont}`}
            >
              Access 24/7 hosting support and global server monitoring to ensure
              uptime and smooth operation.
            </p>
            <div className="mt-7">
              <Image
                src="/images/optimized/international-vps/line.png"
                alt="Reliable Global Support"
                width={322}
                height={405}
              />
            </div>
          </div>
          <div className="lg:col-span-3 hidden lg:flex justify-end items-end mt-4 lg:mt-0">
            <Image
              src="/images/optimized/international-vps/new1.png"
              alt="Reliable Global Support"
              width={405}
              height={405}
              className="rounded-b-[20px]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#237BEE] rounded-[20px] grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-6 flex flex-col justify-center">
            <h3
              className={`text-lg md:text-[24px] lg:text-[50px] font-[700] leading-[140%] text-white mb-2 ${poppinsfont}`}
            >
              Enhanced Security
            </h3>
            <div>
              <Image
                src="/images/optimized/international-vps/line2.png"
                alt="Enhanced Security"
                width={300}
                height={405}
              />
            </div>
          </div>
          <div className="hidden lg:flex justify-end items-end mt-4 lg:mt-0">
            <Image
              src="/images/optimized/international-vps/new2.png"
              alt="Enhanced Security"
              width={328}
              height={405}
            />
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 gap-6">
          <div className="bg-[#6AB2FF] rounded-[20px] p-6 flex flex-col justify-between">
            <div>
              <h3
                className={`text-lg md:text-[24px] lg:text-[40px] font-[700] leading-[140%] text-white mb-2 ${poppinsfont}`}
              >
                Dedicated Resources
              </h3>
              <p
                className={`text-sm md:text-[16px] font-[400] leading-[140%] text-white ${dmsansfont}`}
              >
                Easily scale your resources up or down based on traffic
              </p>
            </div>
            <div className="mt-2">
              <Image
                src="/images/optimized/international-vps/new3.png"
                alt="Dedicated Resources"
                width={312}
                height={405}
              />
            </div>
          </div>

          <div className="bg-[#ECF4FF] rounded-[20px] flex flex-col justify-between">
            <div className="p-6">
              <h3
                className={`text-lg md:text-[24px] lg:text-[40px] font-[700] leading-[140%] text-[#267BE9] mb-2 ${poppinsfont}`}
              >
                Lite-Speed Performance
              </h3>
            </div>
            <div className="mt-2 flex justify-end items-end">
              <Image
                src="/images/optimized/international-vps/new4.png"
                alt="Lite-Speed Performance"
                width={566}
                height={405}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 bg-[#2362B3] rounded-[20px]">
          <div className="p-6">
            <h3
              className={`text-lg md:text-[24px]  xl:text-[40px] font-[700] leading-[140%] text-white mb-2 ${poppinsfont}`}
            >
              Scalability
            </h3>
            <p
              className={`text-sm md:text-[16px] font-[400] leading-[140%] text-white ${dmsansfont}`}
            >
              Easily scale your resources up or down based on traffic and
              business needs with flexible global VPS hosting.
            </p>
          </div>
          <div className="mt-2 hidden lg:flex justify-end items-end ps-6">
            <Image
              src="/images/optimized/international-vps/new5.png"
              alt="Scalability"
              width={300}
              height={405}
            />
          </div>
        </div>

        <div className="lg:col-span-4 bg-[#E3EFFF] rounded-[20px]">
          <div className="p-6">
            <h3
              className={`text-lg md:text-[24px] lg:text-[40px] font-[700] leading-[140%] text-[#3481E6] mb-2 ${poppinsfont}`}
            >
              OS Choices
            </h3>
            <p
              className={`text-sm md:text-[16px] font-[400] leading-[140%] text-[#3481E6] ${dmsansfont}`}
            >
              Choose the operating system that suits your project, including
              Linux VPS, Windows VPS, or custom OS setups.
            </p>
          </div>
          <div className="mt-2 hidden lg:flex justify-end items-end ps-6">
            <Image
              src="/images/optimized/international-vps/new6.png"
              alt="OS Choices"
              width={440}
              height={405}
              className="rounded-b-[20px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default GlobalVPS;