import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BenefitsOfEcom() {
  return (
    <div className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] grid grid-cols-12 items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <h2
          className={
            "px-3 col-span-12 md:col-span-3 text-center md:text-start text-[40px] font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All E-commerce Hosting Plans consists of
        </h2>
        <div className="flex col-span-12 md:col-span-9 flex-row flex-wrap p-3 gap-y-6 mt-6">
          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b1.png"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Scalable Storage & Bandwidth
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Easily handle traffic spikes and grow your business without
              downtime or performance issues.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b2.png"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              24/7 Customer Support
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Round-the-clock customer support to address any technical issues
              or concerns promptly.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b3.png"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Fast Loading speeds
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Optimized server performance for quick page load times, enhancing
              user experience and boosting SEO rankings.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b4.png"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Advanced Security
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Security measures including SSL certificates, firewalls, and
              backups to protect sensitive customer data.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b5.png"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Daily Automated backups
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Nest Nepal's daily automated backups guarantee data security,
              providing peace of mind for seamless recovery.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3 items-center">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b6.png"
              width={100}
              height={100}
            />
            <h3 className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              99.9% Uptime Guaranteed
            </h3>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Reliable hosting infrastructure with a high uptime guarantee to
              ensure your store is always accessible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfEcom;
