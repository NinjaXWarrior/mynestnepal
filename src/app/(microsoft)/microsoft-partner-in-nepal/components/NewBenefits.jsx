import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function NewBenefits() {
  return (
    <section className="bg-gradient-to-r from-[#0A2A6C] to-[#021B79] text-white py-12 ">
      <div className="container">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p
              className={
                "text-lg text-white flex items-center gap-2 " + montserratfont
              }
            >
              <span className="w-3 h-3 rounded-full bg-[#1754B3]"></span>
              Benefits
            </p>
            <h2
              className={
                "text-xl md:text-3xl lg:text-[40px] font-bold mt-2 md:!leading-10 " + poppinsfont
              }
            >
              Benefits of Microsoft <br className="hidden md:flex" /> Partner In Nepal
            </h2>
          </div>

          <div className="flex-1 hidden xl:flex items-end ml-6">
            <div className="w-full h-[2px] bg-white/20 flex items-end"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <Image
              src="/images/optimized/microsoft-partner/benefits1.png"
              alt="Local Expertise"
              width={40}
              height={40}
              className="mb-4"
            />
            <p
              className={
                "text-lg text-[#ffffff] lg:text-[24px] sm:max-w-[200px] font-semibold " +
                montserratfont
              }
            >
              Local Expertise with Global Credentials
            </p>
            <p
              className={
                "text-sm md:text-base opacity-80 mt-2 md:mt-28 sm:max-w-[250px] " +
                dmsansfont
              }
            >
              Microsoft partners in Nepal provide region-specific solutions by
              fusing in-depth product knowledge.
            </p>
          </div>

          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <Image
              src="/images/optimized/microsoft-partner/benefits2.png"
              alt="Microsoft Reseller"
              width={40}
              height={40}
              className="mb-4"
            />
            <p
              className={
                "text-lg text-[#ffffff] lg:text-[24px] sm:max-w-[200px] font-semibold " +
                montserratfont
              }
            >
              Genuine Microsoft Reseller in Nepal
            </p>
            <p
              className={
                "text-sm md:text-base opacity-80 mt-2 md:mt-28 sm:max-w-[250px] " +
                dmsansfont
              }
            >
              Microsoft partners in Nepal provide region-specific solutions by
              fusing in-depth product knowledge.
            </p>
          </div>

          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <Image
              src="/images/optimized/microsoft-partner/benefits3.png"
              alt="Microsoft Resources"
              width={40}
              height={40}
              className="mb-4"
            />
            <p
              className={
                "text-lg text-[#ffffff] sm:max-w-[200px] lg:text-[24px] font-semibold " +
                montserratfont
              }
            >
              Priority Access to Microsoft Resources
            </p>
            <p
              className={
                "text-sm md:text-base opacity-80 mt-2 md:mt-28 sm:max-w-[250px] " +
                dmsansfont
              }
            >
              Microsoft partners in Nepal provide region-specific solutions by
              fusing in-depth product knowledge.
            </p>
          </div>

          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <Image
              src="/images/optimized/microsoft-partner/benefits4.png"
              alt="IT Consultation"
              width={40}
              height={40}
              className="mb-4"
            />
            <p
              className={
                "text-lg text-[#ffffff] sm:max-w-[200px] lg:text-[24px] font-semibold " +
                montserratfont
              }
            >
              Customized & Personalised IT Consultation
            </p>
            <p
              className={
                "text-sm md:text-base opacity-80 mt-2 md:mt-28 sm:max-w-[250px] " +
                dmsansfont
              }
            >
              Microsoft partners in Nepal provide region-specific solutions by
              fusing in-depth product knowledge.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row justify-between items-center bg-white/10 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="">
              <Image
                src="/images/optimized/microsoft-partner/benefits5.png"
                alt="Product Logo 1"
                width={240}
                height={40}
              />
            </div>
            <div className="flex items-center">
              <p
                className={
                  "text-lg md:text-2xl font-semi-bold " + montserratfont
                }
              >
                Check out our range of products.
              </p>
            </div>
          </div>
          <div className="mt-6 md:mt-0 flex items-center gap-4">
            <Link
              href="#services"
              className="flex items-center gap-3 bg-white text-[#2379F1] font-medium px-6 py-3 rounded-full shadow-md hover:scale-[1.03] transition-all ease-in-out duration-300 "
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#2379F1]">
                <ArrowRight size={24} className="text-white" />
              </span>
              <span
                className={"text-[#2379F1] text-lg font-bold " + dmsansfont}
              >
                Check Features
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
