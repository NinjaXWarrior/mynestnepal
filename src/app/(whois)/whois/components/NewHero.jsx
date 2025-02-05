"use client"
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { Search } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

function hero() {
  const [isMobile, setIsMobile] = useState(false);
//   const arr = [".com", ".net", ".org", ".org", ".xyz", ".biz"];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 780) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };

    // Set the initial value
    handleResize();

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // Clean up the event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="container">
      <div className="bg-[url('/images/whois/backing.png')] h-[600px] bg-cover relative ">
        <div className="grid grid-cols-1 lg:grid-cols-10 h-full">
          <div className=" md:col-span-4  items-end h-full w-full hidden 2xl:flex  ">
            <Image
              width={732}
              height={570}
              alt="this is hero"
              src="/images/whois/whoiswho.svg"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col lg:items-end justify-center h-full w-full text-white gap-4 lg:absolute lg:right-[14%] md:top-10  lg:col-span-6 px-6 ">
            <h1 className={" font-[700]  text-4xl lg:text-5xl leading-[45px]  xl:text-left lg:w-2/5 "+ montserratfont}>
              WHOIS Lookup By Nest Nepal
            </h1>
            <p className={"lg:w-2/5 text-lg  font-[400] leading-5 "+ dmsansfont
            }>
              Easily check domain ownership, registration details, and more with
              Nest Nepal’s WHOIS Lookup. Get all the details you need in one
              place, without any hassles.
            </p>
          </div>
        </div>
      </div>

      <div>
        <div className="bg-white md:px-6 py-6 rounded-lg shadow-lg lg:w-5/6 mx-auto relative top-[-80px]">
          <div className="flex px-4 py-2 sm:mx-6 mt-4">
            <div
              className={
                "px-4 sm:px-8 rounded-lg py-2 flex justify-between border w-full outline-none " +
                dmsansfont
              }
            >
              <input
                type="text"
                placeholder="Enter Your Name Here..."
                className="outline-none mr-4 w-full"
              />
            </div>
            <div className="ml-4">
              <button
                type="button"
                className={
                  "bg-black text-white px-4 md:px-14 py-4 rounded-sm font-[700] text-lg leading-4 whitespace-nowrap " +
                  dmsansfont
                }
              >
                {isMobile ? <Search /> : "Search"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default hero;
