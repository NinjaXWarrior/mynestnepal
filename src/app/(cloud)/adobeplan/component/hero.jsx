import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
function page() {
  return (
    <div className="container">
      <div
        className='grid grid-cols-1 lg:grid-cols-[54%_46%] bg-[url("/images/cloud-hosting/adobeplan/adobebg.png")] bg-cover bg-center
         h-[600px] '
      >
        <div className="text-white flex flex-col justify-center items-center w-full  ">
          <div className="lg:w-11/12 flex flex-col gap-y-5  pl-6 text-left">
            <div>
              <span className={"font-semibold bg-[#FFD6D6B2] text-[#77362C] px-3 py-2 leading-10 text-sm " + poppinsfont}>
                Adobe for teams
              </span>
            </div>
            <h1 className={" font-bold text-4xl "+ montserratfont}>
              Explore the <span className="text-[#83001A]">Power</span> of{" "}
              <span className="text-[#83001A]">Adobe</span>: Creative Solutions
              for Every Need
            </h1>
            <p className={" text-sm tracking-wider leading-6 "+ dmsansfont}>
            Unleash creativity with Adobe’s powerful tools: design, streamline, and collaborate with ease. Edit like a pro with Premiere & After Effects. 
            </p>
            <ul
              className={
                "flex gap-x-10 text-sm leading-5 tracking-wider text-white pb-4 md:max-w-2xl  "+ dmsansfont
              }
            >
              <div>
                <li className="flex py-4 gap-x-2">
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
              <div>
                <li className="flex py-4 gap-x-1 ">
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
            <div className="flex">
              <button
                className={
                  "bg-white text-black text-nowrap font-medium md:text-sm py-3  px-6 " +
                  dmsansfont
                }
              >
                Contact Us  
              </button>
              <div className="flex">
                <button
                  className={
                    "text-sm text-white tracking-wider text-nowrap ml-2 xl:ml-8 flex items-center md:mr-2 gap-4 " +
                    dmsansfont
                  }
                >
                  WhatsApp Us
                  <span className="">
                    <MoveUpRight size={14} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:flex  items-center justify-start pr-6 ">
          <Image
            height={509}
            width={600}
            alt="photoshop"
            src="/images/cloud-hosting/adobeplan/photoshop.png"
          />
        </div>
      </div>
    </div>
  );
}

export default page;
