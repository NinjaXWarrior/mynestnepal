import Image from "next/image";

import { poppinsfont } from "@/components/font/poppins";
import "@/components/css/main.css";

function WebHostingInNepal() {
  return (
    <section className="px-4 lg:px-16 my-12">
      <div className="container flex flex-col items-center justify-center">
        <div className="relative">
          <h2
            className={
              "text-center font-bold sm:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 max-w-[650px] sm:leading-[44px] md:leading-[72px] " +
              poppinsfont
            }
          >
            How will Nest Nepal Help you{" "}
            <span className="text-gradient-hosting">Grow</span> your{" "}
            <span className="text-gradient-hosting">Business ?</span>
          </h2>
          <Image
            src={"/images/optimized/business/stroke.png"}
            width={200}
            height={200}
            alt="stroke"
            className="absolute m-auto -bottom-6 right-12 hidden md:block"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-8 mt-16">
          <div
            className={
              "p-8 flex flex-row flex-wrap gap-4 md:gap-0 " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className="basis-full md:basis-2/12 flex items-center justify-center md:justify-start">
              <Image
                src="/images/optimized/hero/wh1.png"
                alt="Priority Support"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-full md:basis-10/12">
              <div className="w-full flex flex-col items-center text-center md:text-start md:items-start justify-center">
                <p className="font-semibold text-[18px] text-[#242424]">
                  Priority Support
                </p>
                <div className="text-[#393939] font-[400] text-sm sm:text-base mt-3">
                  Nest Nepal's Priority Support ensures swift, personalized
                  assistance for seamless hosting, prioritizing speedy
                  resolutions for uninterrupted online presence.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 flex flex-row flex-wrap gap-4 md:gap-0 " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className="basis-full md:basis-2/12 flex items-center justify-center md:justify-start">
              <Image
                src="/images/optimized/hero/wh2.png"
                alt="Light-Speed Web Server"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-full md:basis-10/12">
              <div className="w-full flex flex-col items-center text-center md:text-start md:items-start justify-center">
                <p className="font-semibold text-[18px] text-[#242424]">
                  Light-Speed Web Server
                </p>
                <div className="text-[#393939] font-[400] text-sm sm:text-base mt-3">
                  Elevate your website speed with Nest Nepal's Light-Speed Web
                  Server. Enjoy rapid performance and enhanced user experience
                  for a seamless online presence.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 flex flex-row flex-wrap gap-4 md:gap-0 " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className="basis-full md:basis-2/12 flex items-center justify-center md:justify-start">
              <Image
                src="/images/optimized/hero/wh3.png"
                alt="SSl certificate"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-full md:basis-10/12">
              <div className="w-full flex flex-col items-center text-center md:text-start md:items-start justify-center">
                <p className="font-semibold text-[18px] text-[#242424]">
                  Free SSL Certificate
                </p>
                <div className="text-[#393939] font-[400] text-sm sm:text-base mt-3">
                  Secure your website with Nest Nepal's Free SSL Certificate.
                  Enhance online security effortlessly, at no extra cost.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 flex flex-row flex-wrap gap-4 md:gap-0 " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className="basis-full md:basis-2/12 flex items-center justify-center md:justify-start">
              <Image
                src="/images/optimized/hero/wh6.png"
                alt="Scalable solution"
                height={72}
                width={72}
              />
            </div>
            <div className="basis-full md:basis-10/12">
              <div className="w-full flex flex-col items-center text-center md:text-start md:items-start justify-center">
                <p className="font-semibold text-[18px] text-[#242424]">
                  Scalable Solutions
                </p>
                <div className="text-[#393939] font-[400] text-sm sm:text-base mt-3">
                  Whether you're a small startup or a large enterprise, our
                  hosting solutions would be scalable to accommodate your
                  growing.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 flex flex-row flex-wrap gap-4 md:gap-0 " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className="basis-full md:basis-2/12 flex items-center justify-center md:justify-start">
              <Image
                src="/images/optimized/hero/wh5.png"
                alt="Competitive Pricing"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-full md:basis-10/12">
              <div className="w-full flex flex-col items-center text-center md:text-start md:items-start justify-center">
                <p className="font-semibold text-[18px] text-[#242424]">
                  Competitive Pricing
                </p>
                <div className="text-[#393939] font-[400] text-sm sm:text-base mt-3">
                  While offering premium hosting services, I would strive to
                  maintain competitive pricing to provide value for money.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 flex flex-row flex-wrap gap-4 md:gap-0 " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className="basis-full md:basis-2/12 flex items-center justify-center md:justify-start">
              <Image
                src="/images/optimized/hero/wh4.png"
                alt=" Daily Backup"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-full md:basis-10/12">
              <div className="w-full flex flex-col items-center text-center md:text-start md:items-start justify-center">
                <p className="font-semibold text-[18px] text-[#242424]">
                  Daily Backup
                </p>
                <div className="text-[#393939] font-[400] text-sm sm:text-base mt-3">
                  Ensure peace of mind with Nest Nepal's Daily Backup. Safeguard
                  your data effortlessly with our automatic daily backup
                  service.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WebHostingInNepal;
