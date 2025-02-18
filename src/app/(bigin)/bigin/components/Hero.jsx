import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";

function Hero() {
  return (
    <div className="pt-12 relative ">
      <div className="container grid grid-cols-1 lg:grid-cols-2 xl:mb-[336px]">
        <div className="flex flex-col justify-center gap-6   items-end max-w-[630px] ">
          <div className={"flex flex-col gap-6 " + poppinsfont}>
            <h1 className="font-[800] text-[40px] leading-10 tracking-[-1.8px]">
              <span className="text-[#0ECA6D]">Bigin</span> – The Simple But
              Powerful CRM for Small Businesses
            </h1>
            <p className="font-[400] text-sm leading-6 text-[#222222] ">
              Looking for a simple CRM setup in Nepal? Bigin by Zoho is perfect
              for your startup business. Simplify your sales, track your leads &
              automate your workflows. Get expert setup & support from Nest
              Nepal today!
            </p>
          </div>
          <ul
            className={
              "flex gap-x-28 text-[15px] leading-5 tracking-wider  text-[#242424] pt-4 pb-5 lg:max-w-2xl " +
              dmsansfont
            }
          >
            <div className="flex flex-col gap-6">
              <li className="flex gap-x-1">
                <Image
                  width={18}
                  height={18}
                  src="/images/bigin/easy.svg"
                  alt="easy to use"
                />
                Easy-to-use
              </li>
              <li className="flex gap-x-1">
                <Image
                  width={18}
                  height={18}
                  src="/images/bigin/affordable.svg"
                  alt="seamless"
                />
                Affordable
              </li>
            </div>
            <div className="flex flex-col gap-6">
              <li className="flex gap-x-1">
                <Image
                  width={18}
                  height={18}
                  src="/images/bigin/seamless.svg"
                  alt="affordable"
                />
                Seamless Integration
              </li>
              <li className="flex gap-x-1">
                <Image
                  width={18}
                  height={18}
                  src="/images/bigin/best.svg"
                  alt="best for startup"
                />
                Best For Startups
              </li>
            </div>
          </ul>
          <div className="flex gap-5  z-[1] ">
            <div>
              <button
                className={
                  "bg-gradient-to-r from-[#0BB360] to-[#0ECA6D] rounded-sm text-white  md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                  dmsansfont
                }
              >
                Check Plans
              </button>
            </div>
            <div>
              <button
                className={
                  "md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] flex items-center justify-center hover:scale-[1.03] transition-all duration-300 ease-in-out " +
                  dmsansfont
                }
              >
                Get a quotation
                <MoveUpRight className="ms-3" size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="z-[1] flex items-center justify-center py-2">
          <iframe
            src="https://player.vimeo.com/video/797311730"
            width="640"
            height="360"
            frameborder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowfullscreen
            className="rounded-3xl"
          ></iframe>
        </div>
      </div>
      <div className="absolute xl:top-72 bottom-0 left-0 z-0">
        <Image
          src="/images/bigin/nextpipe.png"
          width={1880}
          height={400}
          alt="pipe "
          className="hidden xl:flex"
        />
      </div>
    </div>
  );
}

export default Hero;
