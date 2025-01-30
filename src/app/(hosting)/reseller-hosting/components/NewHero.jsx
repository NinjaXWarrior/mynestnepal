import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import "./NewHero.css";
function Page() {
  return (
    <div>
      <div className="grid xl:grid-cols-[30%_70%] grid-cols-1 gap-3 container my-10">
        <div className="bg-[#E7EAFF] text-black px-8 py-8 flex flex-col justify-center w-full  rounded-md ">
          <p className={" text-xs leading-4 font-medium " + poppinsfont}>
            <span className="bg-[#B4BDFF33] px-4 py-2 rounded-md  ">

              <span className="text-gradient">Reseller Hosting</span>
            </span>
          </p>
          <h1
            className={
              " text-4xl font-bold  leading-[48px] my-5 xl:max-w-[305px] " +
              montserratfont
            }
          >
            Your <span className="te-gradient">Brand, </span>
            Your <span className="te-gradient">Margin !</span>
          </h1>
          <p
            className={
              " leading-5 text-black tracking-wide text-sm  pb-2  " +
              dmsansfont
            }
          >
            White-label reseller solutions, scalable plans, advanced security, and 24/7 expert support for your business.
          </p>
          <ul
            className={
              "flex gap-x-8 text-sm leading-5 tracking-wider text-black pb-4 md:max-w-2xl " +
              dmsansfont
            }
          >
            <div>
              <li className="flex py-5 gap-x-1">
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
            <div>
              <li className="flex py-5 gap-x-1">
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
          <div className="flex my-2  ">
            <button
              className={
                "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium  leading-5 py-3 px-6 rounded-sm  " +
                dmsansfont
              }
            >
              Check Plans
            </button>
            <div className="flex">
              <button
                className={
                  "text-black tracking-wider text-[15.12px] md:text-nowrap ml-2 xl:ml-8 flex items-center md:mr-2 gap-4 " +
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
        <div>
          <div className="xl:bg-[url('/images/reseller-hosting/cloudbg.png')]  bg-cover  rounded-md  h-[470px]  ">
            <div className=" xl:flex hidden justify-center items-end h-full ">
              <Image
                width={820}
                height={443}
                src={"/images/reseller-hosting/herogirl.png"}
                alt="hero girl"
                className=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
