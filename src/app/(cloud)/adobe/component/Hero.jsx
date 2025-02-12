import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";

function Hero() {
  return (
    <div className="mb-12">
      <div className='bg-[url("/images/cloud-hosting/adobeplan/adobebg.png")] bg-cover bg-center'>
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="text-white flex flex-col justify-center items-center w-full  ">
            <div className="w-full flex flex-col py-12 text-left">
              <div
                className={
                  "bg-[#FFD6D6B2] text-[#77362C] px-3 py-2 rounded-md mb-5 font-medium leading-4 text-xs w-fit " +
                  poppinsfont
                }
              >
                Adobe Creative Cloud
              </div>
              <h1
                className={
                  "font-bold text-3xl md:text-4xl leading-[44px] md:leading-[50px] max-w-[600px] " +
                  montserratfont
                }
              >
                Explore the <span className="text-[#FFD6D6B2]">Power</span> of{" "}
                <span className="text-[#FFD6D6B2]">Adobe</span>: Creative
                Solutions for Every Need
              </h1>
              <p
                className={
                  "leading-7 text-base pt-[18px] lg:max-w-[600px] " +
                  dmsansfont
                }
              >
                Unleash creativity with Adobe's powerful tools: design,
                streamline, and collaborate with ease. Edit like a pro with
                Premiere & After Effects.
              </p>
              <ul
                className={
                  "flex gap-x-8 text-[15px] leading-5 tracking-wider text-white pt-6 pb-5 lg:max-w-2xl " +
                  dmsansfont
                }
              >
                <div className="flex flex-col gap-6">
                  <li className="flex gap-x-1">
                    <Image
                      width={18}
                      height={18}
                      src="/images/cloud-hosting/adobeplan/email.svg"
                      alt="email"
                      className=""
                    />
                    Email Archiving
                  </li>
                  <li className="flex gap-x-1">
                    <Image
                      width={18}
                      height={18}
                      src="/images/cloud-hosting/adobeplan/effortless.svg"
                      alt="email"
                    />
                    Effortless Migration
                  </li>
                </div>
                <div className="flex flex-col gap-6">
                  <li className="flex gap-x-1">
                    <Image
                      width={18}
                      height={18}
                      src="/images/cloud-hosting/adobeplan/fort.svg"
                      alt="email"
                      className=""
                    />{" "}
                    Fortified
                  </li>
                  <li className="flex gap-x-1 ">
                    <Image
                      width={18}
                      height={18}
                      src="/images/cloud-hosting/adobeplan/brand.svg"
                      alt="email"
                    />
                    Branded Email
                  </li>
                </div>
              </ul>
              <div className="flex mt-3 gap-6">
                <button
                  className={
                    "bg-white text-black lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  Learn More
                </button>
                <div className="flex">
                  <button
                    className={
                      "text-[14.5px] text-white tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
          </div>
          <div className="hidden lg:flex items-center justify-evenly py-12">
            <Image
              height={509}
              width={600}
              alt="photoshop"
              src="/images/cloud-hosting/adobeplan/photoshop.png"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
