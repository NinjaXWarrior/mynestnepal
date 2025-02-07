"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { Globe, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

function Domain() {
  const [isMobile, setIsMobile] = useState(false);
  const arr = [".com", ".net", ".org", ".org", ".xyz", ".biz"];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 780) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="mb-12">
      <div className="bg-[url('/images/domains/backgrounds.png')] bg-cover bg-start">
      <div className="container grid xl:grid-cols-2 overflow-hidden relative p-10">
        <div className="flex flex-col items-start justify-center xl:px-4">
          <h1
            className={
              "font-[700] leading-[48px] xl:leading-[56px] text-4xl xl:text-5xl text-white mb-4 " +
              montserratfont
            }
          >
            Find the Perfect Domain for Your Business
          </h1>
          <p
            className={
              "text-[17px] leading-7 text-white font-[400] " + dmsansfont
            }
          >
            Kickstart your online journey with Nepal's No.1 Domain Registrar.
            Register your domain at the best prices and pair it with our
            top-rated web hosting plans to create a professional online
            presence.
          </p>
        </div>

        <div className="hidden xl:flex items-end justify-evenly">
          <Image
            src="/images/domains/laptopgirl.png"
            height={525}
            width={521}
            alt="laptopgirl"
          />
        </div>
      </div>
      </div>

      <div>
        <div
        style={{
          boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.05)",
        }}
        className="bg-white md:px-6 py-6 rounded-lg xl:w-5/6 mx-auto xl:relative top-0 xl:top-[-80px]">
          <div className="flex px-4 py-2 mx-4 xl:mx-6 mt-4">
            <div
              className={
                "px-4 rounded-lg py-2 flex justify-between border w-full outline-none " +
                dmsansfont
              }
            >
              <input
                type="text"
                placeholder="Enter Your Name Here..."
                className="outline-none w-full"
              />
            </div>
            <div className="ml-4">
              <button
                type="button"
                className={
                  "bg-black text-white px-4 md:px-14 py-4 rounded-lg font-[600] text-base leading-4 whitespace-nowrap " +
                  dmsansfont
                }
              >
                {isMobile ? <Search /> : "Search"}
              </button>
            </div>
          </div>
          <div
            className={
              "flex justify-center flex-wrap font-semibold text-[#393939] text-xl gap-6 mt-3 " +
              dmsansfont
            }
          >
            {arr.map((data, index) => (
              <div
                key={index}
                className={
                  "flex flex-col items-center border-[1.5px] rounded-lg border-black py-2 text-center " +
                  dmsansfont
                }
              >
                <p className="px-7 font-[600] text-[#393939] ">{data}</p>
                <span className="text-xs line-through font-[300]">Rs.1999</span>
                <span className="font-[600] text-[#393939] text-sm">
                  Rs.1499
                </span>
              </div>
            ))}
          </div>
          <div
            className={
              "mt-6 flex justify-center text-[16px] leading-5 " + dmsansfont
            }
          >
            <span className="text-[#E3E3E3] flex items-center justify-center px-2">
              <Globe size={16} />
            </span>
            <h1 className="font-[400]">
              Already have a Domain?{" "}
              <div className="font-[500] underline inline">
                <Link href="#">Transfer it now</Link>
              </div>
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Domain;
