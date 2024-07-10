import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BenefitsOfNepalVPS() {
  return (
    <div className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] grid grid-cols-12 items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <h2
          className={
            "px-3 col-span-12 md:col-span-3 text-center md:text-start text-[40px] font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All Windows VPS Hosting Plans consists of
        </h2>
        <div className="flex col-span-12 md:col-span-9 flex-row flex-wrap p-3 gap-y-6 mt-6">
          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b1.png"
              alt="Swift Server"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Swift Server
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Lightspeed server that delivers blazing-fast performance with
              seamless connectivity for users.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b2.png"
              alt="IPv4 Address"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              IPv4 Address
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              VPS hosting offers a dedicated IPV4 address, crucial for hosting
              and making your website accessible online.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b3.png"
              alt="Root Access"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Root Access
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              VPS hosting grants server control, letting you manage and
              customize your hosting environment efficiently.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b4.png"
              alt="NvMe SSD"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              NvMe SSD
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              VPS hosting can employ NVMe SSD storage, providing faster data
              access and enhanced performance than HDDs.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b5.png"
              alt="vCores"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              vCores
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Allocate virtual CPU cores (vCores) with VPS hosting for efficient
              application performance and resource handling.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3 items-center">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b6.png"
              alt="Resources"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Resources
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              VPS hosting allocates exclusive resources like RAM, CPU, and
              storage to your virtual server.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfNepalVPS;
