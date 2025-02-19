import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function BiginBenefits() {
  return (
    <div className="container my-14 ">
      <div className="text-center">
        <p className={"font-bold text-3xl md:text-4xl tracking-wide mt-8 "+ montserratfont}>
          Benefits of Bigin
        </p>
        <p className={"text-[#707070] mt-6 max-w-4xl mx-auto "+ poppinsfont}>
          Maximize your website's efficiency, security, and flexibility with our
          innovative web hosting solutions. Designed for optimal performance and
          reliability, tailored to your specific needs.
        </p>
      </div>

      <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 rounded-xl mt-12 "+ poppinsfont}>
        <div className="bg-[#0ECA6D] rounded-lg pt-8 flex  ">
          <div className="flex flex-col items-center justify-start w-full">
            <p className="text-white font-bold text-2xl leading-10  p-4 ">
              Contact & Deal Management
            </p>
          </div>

          <div className="flex items-end justify-end w-full h-full">
            <Image
              src="/images/bigin/hand.svg"
              height={330}
              width={251}
              alt="Phone"
            />
          </div>
        </div>

        <div className="bg-[#0ECA6D] p-10 rounded-lg flex flex-col ">
          <div className="flex flex-col items-start justify-start w-full">
          <p className="text-white font-[700] text-2xl ">
            Seamless Integration.
          </p>
          </div>
          <div className="flex items-center justify-center ">
            <Image
              src="/images/bigin/puzzle.svg"
              height={247}
              width={229}
              alt="Puzzle"
            />
          </div>
        </div>

        
        <div className="bg-[#0ECA6D]  rounded-lg flex flex-col text-center">
          <div className="flex flex-col items-center justify-start w-full">
            <p className="text-white font-[700] text-2xl mt-6 ">
              Automation & Workflow Efficiency
            </p>
          </div>
          <div className="flex items-end justify-end ">
            <Image
              src="/images/bigin/tree.svg"
              height={314}
              width={306}
              alt="Automation"
            />
          </div>
        </div>

        <div className="bg-[#0ECA6D] pt-10 rounded-lg flex flex-col items-center justify-center text-center">
          <div className="flex justify-center">
          <p className="text-white  text-2xl font-[700] ">
            Mobile CRM Access
          </p>
          </div>
          <div className="flex justify-center items-end">
            <Image
              src="/images/bigin/girl.svg"
              height={338}
              width={221}
              alt="Mobile"
            />
          </div>
        </div>

        
        <div className="col-span-1 sm:col-span-2 bg-[#0ECA6D] rounded-lg flex  ">
          <div className="flex flex-col items-center w-full p-8  ">
            <p className="text-white  text-2xl  font-[700] ">
              Synergize via built-in integrations with third-party apps
            </p>
            <p className="text-white font-[500] mt-4 ">
              You can also pair up with 5,000+ apps through Zapier and Zoho
              Flow.
            </p>
          </div>
          <div className="flex justify-end items-end w-full h-full">
            <Image
              src="/images/bigin/google.svg"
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
