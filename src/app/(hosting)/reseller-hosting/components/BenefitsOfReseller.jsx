import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BenefitsOfReseller() {
  return (
    <div className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] grid grid-cols-12 items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <div
          className={
            "px-3 col-span-12 md:col-span-3 text-center md:text-start text-[40px] font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All Reseller Hosting Plans consists of
        </div>
        <div className="flex col-span-12 md:col-span-9 flex-row flex-wrap p-3 gap-y-6 mt-6">
          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[40px] w-[40px] mb-3"
              src="/images/reseller-hosting/i1.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              SSD Storage
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Elevate speed using lightning-quick SSD storage solutions for
              enhanced performance.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[40px] w-[40px] mb-3"
              src="/images/reseller-hosting/i2.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Malware Scanner
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Safeguard websites with advanced malware scanning for enhanced
              security.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[40px] w-[40px] mb-3"
              src="/images/reseller-hosting/i3.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              SSL Certificate
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Ensure secure transactions and data integrity with included SSL
              certificates.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[40px] w-[40px] mb-3"
              src="/images/reseller-hosting/i4.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Email Accounts
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Create professional email accounts for seamless communication and
              collaboration.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[40px] w-[40px] mb-3"
              src="/images/reseller-hosting/i5.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Free Backup
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Safeguard data effortlessly with complimentary backup services for
              added peace of mind.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3 items-center">
            <Image
              className="h-[40px] w-[40px] mb-3"
              src="/images/reseller-hosting/i6.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Free Migration
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Smoothly transition to our platform with expert-guided,
              hassle-free migration support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfReseller;
