import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
export default function Hero() {
  return (
    <div className="grid lg:grid-cols-12 gap-5 p-5 container py-12">
      <div className="lg:col-span-6 flex flex-col justify-center">
        <p className={"pb-5 font-[600]  text-[14px] " + poppinsfont}>
          <span className="bg-[#E4DCFF] px-4 py-2 leading-5 rounded-sm ">
            <span className="text-[#7166D7]">Visual Studio</span>
          </span>
        </p>
        <h1
          className={
            "font-bold text-3xl md:text-4xl md:leading-[50px] lg:max-w-md " +
            montserratfont
          }
        >
          <span className="text-[#7166D7]">Visual Studio</span>: The Complete
          Toolkit for Developers
        </h1>
        <p
          className={
            "leading-7 text-[#242424] text-base pt-[18px] lg:max-w-[590px] " +
            dmsansfont
          }
        >
          Unlock your coding potential with Visual Studio: multi-platform tools,
          integrated Git, advanced debugging, and extensive extensions for
          faster app development.
        </p>
        <ul
          className={
            "flex gap-x-8 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
            dmsansfont
          }
        >
          <div className="flex flex-col gap-6">
            <li className="flex gap-x-1">
              <Image
                width={18}
                height={18}
                src="/images/cloud-hosting/azure/email.svg"
                alt="Email Archiving"
              />
              Email Archiving
            </li>
            <li className="flex gap-x-1">
              <Image
                width={18}
                height={18}
                src="/images/cloud-hosting/azure/effortless.svg"
                alt="Effortless Migration"
              />
              Effortless Migration
            </li>
          </div>
          <div className="flex flex-col gap-6">
            <li className="flex gap-x-1">
              <Image
                width={18}
                height={18}
                src="/images/cloud-hosting/azure/fort.svg"
                alt="Fortified"
              />
              Fortified
            </li>
            <li className="flex gap-x-1">
              <Image
                width={18}
                height={18}
                src="/images/cloud-hosting/azure/brand.svg"
                alt="Branded Email"
              />
              Branded Email
            </li>
          </div>
        </ul>
        <div className="flex mt-3 gap-6">
          <Link
            href="#plans"
            className={
              "bg-gradient-to-r from-[#7267D8] to-[#9980FC] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
              dmsansfont
            }
          >
            Check Plans
          </Link>
          <div className="flex">
            <button
              className={
                "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                dmsansfont
              }
            >
              Get a quotation
              <span className="">
                <MoveUpRight size={14} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-gradient-to-b from-[#9C88FF] to-[#D3BEF0] rounded-xl h-[502px]   hidden xl:flex flex-col relative">
          <div className="absolute flex left-8 top-5 ">
            <Image
              width={290}
              height={125}
              src="/images/cloud-hosting/visualstudio/border.svg"
              alt="visual"
              className="object-contain"
            />
          </div>

          <div className="absolute top-40 -left-10">
            <Image
              width={90}
              height={80}
              src="/images/cloud-hosting/visualstudio/visualstudio.svg"
              alt="visual"
              className="object-contain"
            />
          </div>

          <div className="flex items-end absolute left-3 h-full z-[1]">
            <Image
              width={260}
              height={415}
              src="/images/cloud-hosting/visualstudio/girl.svg"
              alt="A woman holding a laptop"
              className="object-contain"
            />
          </div>
        </div>

        <div className="hidden xl:grid gap-5 ">
          <div className="bg-[#E2DCFF] p-5 rounded-xl text-center hidden lg:flex flex-col">
            <div className="flex items-center justify-center w-full h-full ">
              <Image
                width={122}
                height={87}
                src="/images/cloud-hosting/visualstudio/vs2.svg"
                alt="A woman holding a laptop"
                className="object-contain"
              />
            </div>

            <div className=" flex items-center justify-center w-full h-full ">
              <Image
                width={192}
                height={113}
                src="/images/cloud-hosting/visualstudio/laptop.svg"
                alt="A woman holding a laptop"
                className="object-contain"
              />
            </div>
          </div>
          <div className="bg-[#E2DCFF] w-full pl-6 rounded-md grid grid-cols-1 lg:grid-cols-2 gap-2 row-span-1 pb-4 h-full">
            <div className="flex flex-col items-center justify-center pl-4">
              <div className="lg:max-w-48 pt-3  ">
                <h2
                  className={
                    "font-semibold text-lg leading-6 " + montserratfont
                  }
                >
                  Book an{" "}
                  <span className="font-bold text-2xl">Appointment</span>
                </h2>
                <p
                  className={
                    "text-sm text-[#393939] pt-3 pb-2 leading-5 font-medium " +
                    dmsansfont
                  }
                >
                  Speak with our experts about your goals
                </p>
                <div>
                  {" "}
                  <button
                    className={
                      "bg-gradient-to-r from-[#6F65D5] to-[#9C81FF] hover:scale-[1.03] transition-all ease-in-out duration-300 font-[500] tracking-wide text-white py-3 px-5 rounded-sm mt-2 text-[13px] " +
                      dmsansfont
                    }
                  >
                    Check Plans
                  </button>{" "}
                </div>
              </div>
            </div>
            <div className="justify-center items-end hidden xl:flex">
              <Image
                width={190}
                height={123}
                src="/images/cloud-hosting/visualstudio/consu.svg"
                alt="obj"
                className=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
