import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const why = () => {
  return (
    <div className="bg-gradient-to-r from-[#C9D5EB] from-60% to-[#FFFFFF] my-10 ">
      <div className="grid grid-cols-1 xl:grid-cols-2 mx-4 py-6 lg:py-0 ">
        <div className="hidden xl:flex justify-end items-end h-full  ">
          <Image
            width={700}
            height={400}
            src="/images/cloud-hosting/azure/asia.svg"
            alt="lt"
          />
        </div>
        <div className="pt-16 lg:max-w-lg ">
          <Image
            className=" object-contain "
            src="/images/cloud-hosting/azure/nest.png"
            alt=""
            height={25.02}
            width={191}
          />
          <p
            className={
              " font-bold text-[52px] leading-[64.95px] pt-6 pb-4 text-black xl:max-w-96 " +
              poppinsfont
            }
          >
            Why go with
            <span className="text-[#1818B3]"> Nest Nepal</span>?
          </p>
          <p
            className={
              "  text-sm leading-6 pb-5 w-full xl:max-w-xl " + poppinsfont
            }
          >
            Choose Nest Nepal, the best web hosting in Nepal, for lightning-fast
            speed with a global CDN, 99.9% uptime, robust security with daily
            backups and DDoS protection, and 24/7 expert support for a seamless
            experience.
          </p>
          <button
            className={
              "bg-[#111111] px-12 py-2 text-white hover:scale-[1.03] duration-300 transition-all ease-in-out  " +
              dmsansfont
            }
          >
            Get Help
          </button>
        </div>
      </div>
    </div>
  );
};

export default why;
