import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Image from "next/image";
import Link from "next/link";

const WeDoHosting = () => {
  return (
    <div className="container py-12 ">
      <div className="bg-gradient-to-r from-[#247CEF] to-[#1057DD] rounded-2xl">
        <div className="grid grid-cols-1 xl:grid-cols-2 lg:min-h-[420px]">
          <div className="text-white flex flex-col justify-center p-6 sm:p-14">
            <p
              className={
                "pb-5 font-[500] text-xs md:text-sm leading-4 " + poppinsfont
              }
            >
              <span className="bg-[#4695FF] text-[#F3F3F3] px-3 py-2 rounded-md ">
                Hosting in Nepal
              </span>
            </p>
            <h2
              className={
                "font-[700] text-3xl md:text-4xl lg:text-[50px] leading-[44px] md:leading-[50px] max-w-xl " +
                montserratfont
              }
            >
              Hosting? Yup, We Do That Too.
            </h2>
            <p
              className={
                "font-[400] leading-7 text-base pt-[18px] lg:max-w-xl " +
                poppinsfont
              }
            >
              Choose Nest Nepal, the best web hosting in Nepal to go with your
              website migration, for lightning-fast speed with a global CDN,
              99.9% uptime and daily backups and DDoS protection.
            </p>
            <div className="flex mt-4 gap-6 ">
              {/* <Link
                href="/cloud-hosting/#plans"
                aria-label="View cloud hosting plans"
                className={
                  "bg-white text-[#276EF0] lg:text-nowrap font-[600] text-[16px] py-3 px-6 rounded-md hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Hosting Plans
              </Link> */}
              <Button
                href="/cloud-hosting/#plans"
                aria-label="View cloud hosting plans"
                className="bg-white text-[#276EF0]"
              >
                Check Hosting Plans
              </Button>
            </div>
          </div>
          <div className="xl:flex hidden relative">
            <div className="xl:absolute inset-0 right-0 -top-[51px]">
              <Image
                src="/images/optimized/migration/hostinggirl.png"
                width={900}
                height={452}
                alt="hosting girl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeDoHosting;
