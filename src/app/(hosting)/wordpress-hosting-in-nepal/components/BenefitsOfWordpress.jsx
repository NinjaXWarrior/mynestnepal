import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BenefitsOfWordpress() {
  return (
    <div className="container mb-12">
      <div className="bg-[#F5F5F5] rounded-[24px] flex flex-row flex-wrap items-center justify-center px-2 md:px-6 py-10 md:py-12">
        <div
          className={
            "px-3 text-[40px] basis-full md:basis-3/4 xl:basis-1/5 font-[500] leading-[48px] " +
            poppinsfont
          }
        >
          All Unlimited Hosting Plans consists of
        </div>
        <div className="basis-full md:basis-4/5 flex flex-row flex-wrap p-3 gap-y-6 mt-6">
          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b1.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Easy upgrade option
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Nest Nepal's easy upgrade option offers seamless, user-friendly
              enhancements for a better living experience.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b2.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              24/7 network security
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Nest Nepal ensures 24/7 network security for robust protection and
              uninterrupted connectivity in your home.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b3.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Lightspeed network server
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Lightspeed Network Server delivers blazing-fast performance, with
              seamless connectivity for users.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b4.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Free SSL <br /> certificate
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Enjoy a secure online experience with Nest Nepal's free SSL
              certificate for encrypted, trustworthy connections.
            </p>
          </div>

          <div className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6 p-3">
            <Image
              className="h-[32px] w-[32px] mb-3"
              src="/images/web-hosting/b5.png"
              width={100}
              height={100}
            />
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              Daily automated backups
            </p>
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
            <p className={"font-[500] text-[14px] mb-1 " + poppinsfont}>
              1 click install of over 150 free apps
            </p>
            <p
              className={
                "pt-4 text-[14px] font-[400] leading-[18px] " + poppinsfont
              }
            >
              Nest Nepal simplifies with a 1-click install, offering over 150
              free apps for instant functionality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BenefitsOfWordpress;
