import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BiginBenefits() {
  return (
    <div className="container my-12">
      <div className="text-center">
        <h2
          className={
            "font-[700] sm:font-bold text-[22px] sm:text-3xl md:text-4xl tracking-wide mt-8 " +
            montserratfont
          }
        >
          Benefits of Bigin
        </h2>
        <h3
          className={
            "text-[#707070] text-sm sm:text-base mt-3 sm:mt-6 max-w-4xl mx-auto " +
            poppinsfont
          }
        >
          Maximize your website's efficiency, security, and flexibility with our
          innovative web hosting solutions. Designed for optimal performance and
          reliability, tailored to your specific needs.
        </h3>
      </div>
      <div
        className={
          "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 rounded-xl mt-12 " +
          poppinsfont
        }
      >
        <div className="bg-[#0ECA6D] rounded-xl flex overflow-hidden">
          <div className="flex flex-col items-center justify-start w-full pt-8 px-8">
            <p className="text-white font-bold text-lg sm:text-2xl sm:leading-10">
              Contact & Deal Management
            </p>
          </div>

          <div className="flex items-end justify-end w-full h-full pt-5 md:pt-0">
            <Image
              src="/images/optimized/zoho-bigin/hand.png"
              height={330}
              width={251}
              alt="hand"
            />
          </div>
        </div>
        <div className="bg-[#0ECA6D] p-8 rounded-xl flex flex-col">
          <div className="flex flex-col items-center justify-center w-full text-center">
            <p className="text-white font-[700] text-lg sm:text-2xl">
              Seamless Integration.
            </p>
          </div>
          <div className="flex items-center justify-center mt-5">
            <Image
              src="/images/optimized/zoho-bigin/puzzle.png"
              height={247}
              width={229}
              alt="Puzzle"
            />
          </div>
        </div>

        <div className="bg-[#0ECA6D] rounded-xl flex flex-col overflow-hidden">
          <div className="flex flex-col items-center justify-center w-full pt-8 px-8 text-center">
            <p className="text-white font-[700] text-lg sm:text-2xl">
              Automation & Workflow Efficiency
            </p>
          </div>
          <div className="flex items-end justify-end mt-5">
            <Image
              src="/images/optimized/zoho-bigin/tree.png"
              height={314}
              width={306}
              alt="Automation"
            />
          </div>
        </div>

        <div className="bg-[#0ECA6D] rounded-xl flex flex-col items-center justify-center text-center overflow-hidden">
          <div className="flex flex-col items-center w-full text-center justify-center pt-8 px-8">
            <p className="text-white text-lg sm:text-2xl font-[700]">
              Mobile CRM Access
            </p>
          </div>
          <div className="flex justify-center items-end mt-5">
            <Image
              src="/images/optimized/zoho-bigin/girl.png"
              height={338}
              width={221}
              alt="Mobile"
            />
          </div>
        </div>
        <div className="col-span-1 sm:col-span-2 bg-[#0ECA6D] rounded-xl flex flex-col md:flex-row">
          <div className="flex flex-col items-center w-full p-8">
            <p className="text-white text-lg sm:text-2xl font-[700]">
              Synergize via built-in integrations with third-party apps
            </p>
            <p className="text-white font-[500] text-sm sm:text-base mt-2 sm:mt-4">
              You can also pair up with 5,000+ apps through Zapier and Zoho
              Flow.
            </p>
          </div>
          <div className="flex justify-end items-end w-full h-full">
            <Image
              src="/images/optimized/zoho-bigin/google.png"
              height={270}
              width={380}
              alt="Google"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BiginBenefits;
