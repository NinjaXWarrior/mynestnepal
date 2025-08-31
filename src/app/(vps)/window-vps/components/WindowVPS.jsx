import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function WindowVPS() {
  return (
    <>
      <div className="container my-12">
        <h2
          className={`text-center text-[28px] md:text-[36px] lg:text-[40px] font-[700] leading-[36px] md:leading-[44px] mb-4 text-black ${montserratfont}`}
        >
          Benefits of Windows VPS Hosting with Nest Nepal
        </h2>

        <p
          className={`text-center text-[14px] md:text-[16px] lg:text-lg font-[400] leading-[24px] max-w-2xl mx-auto text-[#707070] mb-12 ${poppinsfont}`}
        >
          A reliable and efficient choice for businesses, developers, and
          enterprises needing robust hosting solutions in their personal OS.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#D5D5FF] rounded-[20px] grid xl:grid-cols-2 relative">
            <div className="p-6">
              <h3
                className={`text-lg md:text-[24px] font-[700] leading-[140%] text-black mb-2 ${poppinsfont}`}
              >
                Reliable Infrastructure & Support
              </h3>
              <p
                className={`text-sm md:text-[16px] font-[400] leading-[140%] text-black ${dmsansfont}`}
              >
                Enjoy 24/7 hosting support in Nepal and a server uptime
                guarantee from a trusted Nepali hosting company.
              </p>
            </div>
            <div className="hidden xl:flex justify-end items-end mt-4 md:mt-0 absolute right-0 bottom-0">
              <Image
                src="/images/optimized/window-vps/window2.png"
                alt="Reliable Support"
                width={450}
                height={488}
                className="object-contain rounded-b-[20px]"
              />
            </div>
          </div>

          <div className="bg-[#FFF5E6] rounded-[20px] flex flex-col">
            <div className="p-6">
              <h3
                className={`text-lg md:text-[24px] font-[700] leading-[140%] text-black mb-2 ${poppinsfont}`}
              >
                Full Control and Customization
              </h3>
              <p
                className={`text-sm md:text-[16px] font-[400] leading-[140%] text-black max-w-[408px] ${dmsansfont}`}
              >
                Get complete root access with Linux VPS, NVMe VPS, or SSD VPS
                servers.
              </p>
            </div>
            <div className="hidden xl:flex justify-end items-end mt-4 md:mt-0">
              <Image
                src="/images/optimized/window-vps/window3.png"
                alt="Customization"
                width={578}
                height={488}
                className="object-contain rounded-b-[20px]"
              />
            </div>
          </div>

          <div className="bg-[#E6F3FF] rounded-[20px] flex flex-col">
            <div className="p-6">
              <h3
                className={`text-lg md:text-[24px] font-[700] leading-[140%] text-black mb-2 ${poppinsfont}`}
              >
                Affordable & Scalable Options
              </h3>
              <p
                className={`text-sm md:text-[16px] font-[400] leading-[140%] text-black max-w-[435px] ${dmsansfont}`}
              >
                From affordable to premium cloud VPS hosting, easily scale your
                resources as your traffic grows.
              </p>
            </div>
            <div className="hidden xl:flex justify-end items-end mt-4 md:mt-0">
              <Image
                src="/images/optimized/window-vps/window4.png"
                alt="Scalability"
                width={650}
                height={488}
                className="object-contain rounded-b-[20px]"
              />
            </div>
          </div>

          <div className="bg-[#D5F6C2] rounded-[20px] grid xl:grid-cols-2 relative">
            <div className="p-6">
              <h3
                className={`text-lg md:text-[24px] font-[700] leading-[140%] text-black mb-2 ${poppinsfont}`}
              >
                Enhanced Security and Data Protection
              </h3>
              <p
                className={`text-sm md:text-[16px] font-[400] leading-[140%] text-black ${dmsansfont}`}
              >
                Keep your data safe with our government-integrated data center
                in Nepal and secure local web servers.
              </p>
            </div>
            <div className="hidden xl:flex justify-end items-end mt-4 md:mt-0 absolute right-0 bottom-0">
              <Image
                src="/images/optimized/window-vps/window1.png"
                alt="Security"
                width={490}
                height={488}
                className="object-contain rounded-b-[20px]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default WindowVPS;