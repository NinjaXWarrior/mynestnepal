import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
export default function VisualStudioLayout() {
  return (
    <div className="grid lg:grid-cols-12 gap-5 p-5 container">
      <div className="lg:col-span-6 flex flex-col justify-center">
        <div className="py-4 leading-5">
          <span className={"bg-[#E4DCFF] text-[#7166D7] px-4 py-2 text-sm font-semibold rounded-md "+ poppinsfont}>
            Visual Studio
          </span>
        </div>
        <h1 className={"font-bold  text-4xl leading-[50px] lg:max-w-lg "+ montserratfont}>
          <span className="text-[#7166D7]">Visual Studio</span>: The Complete
          Toolkit For Developers
        </h1>
        <p className={" leading-6 tracking-wider text-sm py-5 md:max-w-xl "+ dmsansfont}>
          Unlock your coding potential with Visual Studio: multi-platform tools,
          integrated Git, advanced debugging, and extensive extensions for
          faster app development.
        </p>
        <ul className={"flex gap-x-8 text-sm leading-5 tracking-wider text-[#242424] pb-4 md:max-w-2xl "+ dmsansfont}>
          <div>
            <li className="flex py-4 gap-x-1">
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
            <li className="flex py-4 gap-x-1">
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
        <div className="flex my-4 xl:mx-2 leading-4">
          <button
            className={
              "bg-[#0A5DA9] text-white text-nowrap font-medium md:text-sm py-3 rounded-sm px-6 " +
              dmsansfont
            }
          >
            Check Plans
          </button>
          <div className="flex">
            <button
              className={
                "text-sm text-[#242424] tracking-wider text-nowrap ml-2 xl:ml-8 flex items-center md:mr-2 gap-4 " +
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
          <div className="absolute top-7 left-7">
            <Image
              width={264}
              height={117}
              src="/images/cloud-hosting/visualstudio/border.svg"
              alt="visual"
              className="object-contain"
            />
          </div>

          <div className="absolute top-40 -left-10">
            <Image
              width={80}
              height={80}
              src="/images/cloud-hosting/visualstudio/visualstudio.svg"
              alt="visual"
              className="object-contain"
            />
          </div>

          <div className="flex items-end px-3 h-full relative">
            <Image
              width={254}
              height={415}
              src="/images/cloud-hosting/visualstudio/girl.svg"
              alt="A woman holding a laptop"
              className="object-contain"
            />
          </div>
        </div>

        <div className="grid gap-5">
          <div className="bg-[#E2DCFF] p-5 rounded-xl text-center hidden lg:flex flex-col">
            <div className="hidden lg:flex items-center justify-center w-full h-full ">
              <Image
                width={122}
                height={87}
                src="/images/cloud-hosting/visualstudio/vs2.svg"
                alt="A woman holding a laptop"
                className="object-contain"
              />
            </div>

            <div className="hidden lg:flex items-center justify-center w-full h-full ">
              <Image
                width={192}
                height={113}
                src="/images/cloud-hosting/visualstudio/laptop.svg"
                alt="A woman holding a laptop"
                className="object-contain"
              />
            </div>
          </div>
          <div className="bg-[#E2DCFF] w-full p-5 rounded-lg  flex relative ">
            <div className="lg:max-w-40">
              <h2 className={" font-[600] text-lg leading-6 " + montserratfont}>Book an <span className="font-bold">Appointment</span></h2>
              <p className={"text-xs  py-2 leading-4 font-[500] "+ dmsansfont}>
                Speak with our experts about your goals
              </p>
              <button className={"bg-gradient-to-r from-[#6F65D5] to-[#9C81FF] font-bold   text-white py-2 px-4 rounded-sm mt-2 text-[10.84px] hover:bg-purple-700 "+ dmsansfont}>
                Check Plans
              </button>
            </div>
            <div className="  absolute top-16 left-40 hidden xl:flex pr-2 ">
              <Image
                width={150}
                height={108}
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
