"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { cn } from "@/lib/utils";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function NewHero() {
  return (
    // <div className="container my-14">
    //   <div className="bg-[url('/images/migrate/cloudbg.png')] bg-cover bg-no-repeat h-[500px] md:h-[600px] grid-cols-1 grid lg:grid-cols-2">
    //     <div className="flex flex-col justify-center items-center h-full text-white">
    //       <div className="max-w-xl text-center lg:text-start ">
    //         <h1
    //           className={" font-[700] text-5xl leading-[59px] " + montserratfont}
    //         >
    //           Migrate to Nest: Your New Digital Home Awaits!
    //         </h1>
    //         <p
    //           className={
    //             " font-[500] text-base py-6 leading-5 max-w-lg pr-5 " + dmsansfont
    //           }
    //         >
    //           Nest Nepal is here to make your website migration process smooth,
    //           hassle-free, and, best of all, completely free of charge.
    //         </p>
    //         <div className="flex  items-center mt-3 gap-6">
    //           <button
    //             className={
    //               "bg-gradient-to-r bg-white text-black lg:text-nowrap  text-base font-[500] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
    //               dmsansfont
    //             }
    //           >
    //             Contact Us
    //           </button>
    //           <div className="">
    //             <button
    //               className={
    //                 "text-[14.5px] text-[#FFFFFF] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
    //                 dmsansfont
    //               }
    //             >
    //               WhatsApp Us
    //               <span className="">
    //                 <MoveUpRight size={14} />
    //               </span>
    //             </button>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //     <div className="xl:flex items-end justify-center hidden ">
    //       <Image
    //         height={600}
    //         width={550}
    //         alt=""
    //         src="/images/migrate/speakergirl.png"
    //       />
    //     </div>
    //   </div>
    // </div>
    <div className="container my-12">
      <div className="relative">
        <div className="static md:absolute top-2 md:top-10 md:right-[50%] md:translate-x-[50%] md:bottom-[50%] md:translate-y-[50%] flex flex-col items-center justify-center gap-5 w-full xl:w-auto max-w-3xl p-5 xl:p-0 bg-white">
          <div
            className={cn(
              "text-3xl md:text-4xl text-[#141415] font-[800] md:max-w-lg text-center leading-10 md:leading-[52px]",
              montserratfont
            )}
          >
            Migrate to Nest: Your New Digital Home Awaits!
          </div>
          <div
            className={cn(
              "text-[16px] text-center md:max-w-lg font-[400] leading-7",
              dmsansfont
            )}
          >
            Nest Nepal is here to make your website migration process smooth,
            hassle-free, and, best of all, completely free of charge.
          </div>
          <div>
            <div className="flex mt-3 gap-6">
              <Link
                href="#domains"
                className={
                  "bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Domains
              </Link>
              <div className="flex">
                <button
                  // onClick={() => setIsModalOpen(true)}
                  className={
                    "text-[14.5px] text-[#242424] tracking-wider md:text-nowrap flex items-center gap-4 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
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
        <div className="absolute bottom-[50%] translate-y-[50%] left-0 hidden xl:block">
          <Image src="/images/migrate/itemsl.svg" width={300} height={300} />
        </div>
        <div className="absolute bottom-[50%] translate-y-[50%] right-0 hidden xl:block">
          <Image src="/images/migrate/itemsr.svg" width={300} height={300} />
        </div>
        <Image
          src="/images/migrate/gridbg.svg"
          width={2000}
          height={2000}
          className="hidden md:block"
        />
      </div>
    </div>
  );
}

export default NewHero;
