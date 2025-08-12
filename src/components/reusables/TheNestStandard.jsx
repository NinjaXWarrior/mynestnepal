import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";

function TheNestStandard() {
  return (
    <div className="container">
      <div className="bg-gradient-to-r from-[#FAFDFF] to-[#F5F5FF] p-7 md:p-14 rounded-md">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="flex flex-col justify-center w-full">
            <div
              className={
                "text-[14.5px] pb-4 font-[600] leading-5 tracking-wider text-[#393939] " +
                poppinsfont
              }
            >
              Your trusted hosting partner
            </div>

            <h2
              className={
                "text-3xl sm:text-5xl md:text-[64px] font-bold sm:leading-[54px] md:leading-[64px] tracking-wider max-w-[500px] pb-4 " +
                montserratfont
              }
            >
              The <span className="text-[#2447E7]">Nest</span> Standard
            </h2>

            <div
              className={
                "text-[14.5px] font-[600] leading-5 tracking-wider " +
                poppinsfont
              }
            >
              Scale the summit of hosting excellence.
            </div>
            {/* 
            <Link
              href={"tel:+977-9815-1111-99"}
              aria-label="Call us now at +977-9815-1111-99 "
              className={
                "bg-black text-white text-[14.5px] px-6 py-3 text-sm font-medium leading-5 tracking-wider rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out w-fit mt-6 " +
                poppinsfont
              }
            >
              Contact Now
            </Link> */}
            <Button
              href={"tel:+977-9815-1111-99"}
              aria-label="Call us now at +977-9815-1111-99 "
              className=" w-fit mt-6"
              variant="blackbg"
            >
              Contact Now
            </Button>
          </div>
          <div
            className={
              "flex flex-col justify-center text-sm leading-5 tracking-wider divide-y divide-gray-300 max-w-[700px] " +
              dmsansfont
            }
          >
            {[
              {
                src: "man.svg",
                text: "Automatic Data Protection - Advanced security and regular backups keep your data safe.",
              },
              {
                src: "time.svg",
                text: "Blazing fast performance - Optimized server ensures fast load times, enhancing customer experience.",
              },
              {
                src: "nine.svg",
                text: "Optimized for High Traffic - Handle spikes in traffic effortlessly without compromising performance.",
              },
              {
                src: "man.svg",
                text: "Fast and Reliable Support - Get quick assistance from our expert team whenever you need it.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={
                  "py-6 flex items-center justify-start gap-2 space-x-2 text-[14.5px] leading-5 text-[#393939] w-full " +
                  dmsansfont
                }
              >
                <Image
                  src={`/images/optimized/webhosting/${item.src}`}
                  alt="icon"
                  width={20}
                  height={20}
                  className="min-h-[18px] min-w-[18px]"
                />
                <div className="text-sm sm:text-base">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TheNestStandard;
