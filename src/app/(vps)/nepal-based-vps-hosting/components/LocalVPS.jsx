import Image from "next/image";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { dmsansfont } from "@/components/font/dmsans";

export default function LocalVPSHosting() {
  return (
    <div className="container my-14">
      <div className="text-center">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl md:text-4xl leading-tight tracking-wide " +
            montserratfont
          }
        >
          Benefits of Local VPS Hosting with Nest Nepal
        </h2>
        <p
          className={
            "mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#707070] max-w-3xl mx-auto " +
            poppinsfont
          }
        >
          Exclusive access to locally allocated resources and more for better
          performance, security, and scalability of your website or application.
        </p>
      </div>

      <div className="grid lg:grid-cols-6 gap-8 mt-16">
        <div className="col-span-6 md:col-span-4 bg-gradient-to-r from-[#CAE4FF] to-[#F0F7FF] shadow-2xl rounded-[22px] p-6 flex flex-col sm:flex-row relative lg:h-[350px] justify-between">
          <div className="flex-1">
            <h3
              className={
                "text-[#0B76C9] font-bold text-lg sm:text-xl lg:text-2xl mb-2 " +
                poppinsfont
              }
            >
              Full Control & Customization
            </h3>
            <p
              className={
                "text-sm sm:text-base text-[#0B76C9] max-w-sm " + dmsansfont
              }
            >
              Configure your Windows VPS server exactly how you need it with
              full access.
            </p>
          </div>
          <div className="hidden lg:flex">
            <Image
              src="/images/optimized/nepal-vps/local1.png"
              alt="Full Control"
              width={450}
              height={250}
              className="rounded-lg absolute right-8 -top-5"
            />
          </div>
        </div>

        <div className="col-span-6 md:col-span-2 row-span-2 bg-white rounded-[22px] flex flex-col shadow-2xl">
          <div className="p-6">
            <h3
              className={
                "text-[#000] font-bold text-lg sm:text-xl lg:text-2xl mb-2 " +
                poppinsfont
              }
            >
              Automatic Data Protection
            </h3>
            <p
              className={
                "text-sm sm:text-base text-[#000] mt-2 max-w-sm " + dmsansfont
              }
            >
              Protect your data with robust security measures, firewalls, and
              secure cloud data center infrastructure.
            </p>
          </div>
          <div className="hidden lg:flex items-end justify-end mt-auto rounded-b-[22px]">
            <Image
              src="/images/optimized/nepal-vps/local2.png"
              alt="Data Protection"
              width={260}
              height={260}
              className="h-full w-full rounded-b-[20px]"
            />
          </div>
        </div>

        <div className="col-span-6 md:col-span-2 bg-white rounded-[22px] shadow-2xl flex flex-col">
          <div className="p-6">
            <h3
              className={
                "text-[#000] font-bold text-lg sm:text-xl lg:text-2xl mb-2 " +
                poppinsfont
              }
            >
              Cost Effective Solution
            </h3>
            <p
              className={
                "text-sm sm:text-base text-[#000] max-w-sm " + dmsansfont
              }
            >
              Configure your Windows VPS server exactly how you need it with
              full access.
            </p>
          </div>
          <div className="hidden lg:flex items-end">
            <Image
              src="/images/optimized/nepal-vps/local3.png"
              alt="Cost Effective"
              width={300}
              height={180}
              className="rounded-lg h-full w-full"
            />
          </div>
        </div>

        <div className="col-span-6 md:col-span-2 bg-[#0078D4] rounded-[22px] flex flex-col shadow-2xl relative ">
          <div className="p-6 ">
            <h3
              className={
                "text-[#fff] font-bold text-lg sm:text-xl lg:text-2xl mb-2 " +
                poppinsfont
              }
            >
              Windows Compatibility
            </h3>
            <p
              className={
                "text-sm sm:text-base text-[#fff] max-w-sm " + dmsansfont
              }
            >
              Protect your data with robust security measures, firewalls, and
              secure cloud data center infrastructure.
            </p>
          </div>
          <div className="hidden lg:flex absolute -bottom-16 left-14 drop-shadow-2xl shadow-[#ffffff]">
            <Image
              src="/images/optimized/nepal-vps/local4.png"
              alt="Windows Compatibility"
              width={360}
              height={120}
              className="mb-4 h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
