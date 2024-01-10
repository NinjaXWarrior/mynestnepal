import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BenefitsOfReseller() {
  return (
    <div className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] flex flex-row flex-wrap items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <div
          className={
            "px-3 text-[40px] basis-full md:basis-3/4 xl:basis-1/5 font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All G-Suite Plans consists of
        </div>
        <div className="basis-full md:basis-4/5 flex flex-row flex-wrap p-3 gap-y-6 mt-6">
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
              Get Unlimited SSD Storage in any Reseller Plan you choose.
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
              Get Automatic Malware Scanner and stay protected.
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
              Get Free and Unlimited SSL Certificates for all Customers.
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
              Get Unlimited Email Accounts in each cPanel.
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
              Don't Worry about the Data Loss, We have Daily Off-Site Backup.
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
              Want to transfer your data to our platform? Don't worry, we
              provide Unlimited Free Migration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfReseller;
