"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";

function NewHero() {
  return (
    <div className="container my-14">
      <div className="bg-[url('/images/migrate/cloudbg.png')] bg-cover bg-no-repeat h-[500px] md:h-[600px] grid-cols-1 grid lg:grid-cols-2">
        <div className="flex flex-col justify-center items-center h-full text-white">
          <div className="max-w-xl text-center lg:text-start ">
            <h1
              className={" font-[700] text-5xl leading-[59px] " + montserratfont}
            >
              Migrate to Nest: Your New Digital Home Awaits!
            </h1>
            <p
              className={
                " font-[500] text-base py-6 leading-5 max-w-lg pr-5 " + dmsansfont
              }
            >
              Nest Nepal is here to make your website migration process smooth,
              hassle-free, and, best of all, completely free of charge.
            </p>
            <div className="flex  items-center mt-3 gap-6">
              <button
                className={
                  "bg-gradient-to-r bg-white text-black lg:text-nowrap  text-base font-[500] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Contact Us
              </button>
              <div className="">
                <button
                  className={
                    "text-[14.5px] text-[#FFFFFF] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
        <div className="xl:flex items-end justify-center hidden ">
          <Image
            height={600}
            width={550}
            alt=""
            src="/images/migrate/speakergirl.png"
          />
        </div>
      </div>
    </div>
  );
}

export default NewHero;
