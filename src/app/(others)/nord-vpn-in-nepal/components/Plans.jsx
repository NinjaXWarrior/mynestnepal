"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import whmcsData from "../../../../../data/whmcs.json";

const Plans = () => {
    const [plan, setPlan] = useState({
      title: "Standard ",
      price: 0,
    });
    useMemo(() => {
      const getPrices = async () => {
        const data = whmcsData.products.product;
        data.map((item) => {
          if (item.slug === "nordvpn-standard") {
            setPlan({
              ...plan,
              price: item.pricing.NPR.annually,
            });
          }
        });
      };
      getPrices();
    }, []);

  const features = [
    "Browse, stream, and download content with a secure and private connection",
    "Watch home shows and sports from abroad",
    "Shield against hackers on unsecured networks (like public Wi-Fi)",
    "Reduce online tracking by hiding your IP address",
    "Get blazing-fast speeds with military-grade encryption",
  ];
  return (
    <div className="container" id="plans">
      <div className="bg-gradient-to-br from-[#4580FF] to-[#27C3FD] rounded-2xl ">
        <div className="max-w-6xl mx-auto pt-12 my-12 pb-2 ">
          <div className="bg-[#0C1F43] pb-10 sm:pb-12 md:pb-0 pt-10 pl-4 md:pl-10 pr-6 rounded-t-3xl flex justify-between mx-4">
            <div className="flex flex-col space-y-6">
              <h2
                className={
                  "font-[700] text-[22px] sm:text-2xl md:text-3xl lg:text-[36px] sm:!leading-[120%] text-white max-w-[486px] " +
                  montserratfont
                }
              >
                Start your online protection with{" "}
                <span className="bg-gradient-to-r from-[#6B9AFF] to-[#125CFD] bg-clip-text text-transparent">
                  NordVPN
                </span>{" "}
              </h2>
              <div className="hidden lg:block">
                <Image
                  src={"/images/optimized/nord-vpn/cursor.png"}
                  height={68}
                  width={351}
                  alt="Cursor"
                />
              </div>
            </div>
            <div className="hidden md:block">
              <Image
                src={"/images/optimized/nord-vpn/planr.png"}
                height={68}
                width={336}
                alt="NordVPN"
              />
            </div>
          </div>
          <div className="bg-white rounded-3xl relative -top-6 md:-top-10 grid grid-cols-1 md:grid-cols-7 mx-4">
            <div className="md:col-span-3 flex flex-col pl-4 md:pl-10 pt-10 ">
              <div>
                <Image
                  src={"/images/optimized/nord-vpn/himal.png"}
                  height={100}
                  width={120}
                  alt="NordVPN"
                />
              </div>
              <h3
                className={
                  "font-[700] text-[22px] sm:text-2xl md:text-3xl lg:text-[40px] leading-[100%] text-[#4580FF] pt-3 " +
                  poppinsfont
                }
              >
                {plan.title}
              </h3>
              <p
                className={
                  "font-[700] text-[42px] leading-[100%] text-[#2C2C2C] pt-5 pb-3 " +
                  dmsansfont
                }
              >
                <span className="relative">
                  <span className="text-3xl">रु.</span>{" "}
                  {(plan.price / 12).toFixed(2)}
                  <span
                    className={
                      "absolute -right-12 top-1 line-through bg-[#DEEAFF] px-2 py-1 rounded-sm font-[300] text-xs leading-5 text-[#00000099] " +
                      dmsansfont
                    }
                  >
                    20%
                  </span>
                </span>
              </p>
              <p
                className={
                  "font-[500] text-base sm:text-lg leading-[130%] text-[#565656] " +
                  dmsansfont
                }
              >
                per user/month, billed annually
              </p>
              <p
                className={
                  "font-[400] text-xs sm:text-sm leading-5 text-[#565656] w-full sm:w-auto pt-2 " +
                  dmsansfont
                }
              >
                *You pay Rs.{plan.price} today.*
              </p>
              <p
                className={
                  "font-[400] text-sm leading-[130%] text-[#565656] max-w-[268px]  " +
                  dmsansfont
                }
              >
                *Exclusive of taxes. Terms & conditions applied.*
              </p>
            </div>
            <div className="hidden lg:block absolute top-[10%] left-[40%] h-[80%] w-[2px] bg-gradient-to-b from-[#EBEDFF] via-[#2A72F2] to-[#EBEDFF]"></div>
            <div className="md:col-span-4 flex flex-col justify-between py-10 px-4 md:px-8">
              {" "}
              <ul
                className={
                  "font-[500] text-sm sm:text-base lg:text-[17px] leading-5 sm:leading-6 text-[#2C2C2C] space-y-4 max-w-xl " +
                  dmsansfont
                }
              >
                {features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 sm:gap-3">
                    <div>
                      {" "}
                      <Check
                        size={24}
                        className="text-[#2D70FF]"
                        strokeWidth={2.5}
                      />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="https://myaccount.nestwebhost.com/store/nordvpn/nordvpn-standard"
                target="_blank"
                rel="noopener noreferrer"
                className={
                  "bg-gradient-to-r from-[#4798FE] to-[#2267EE] text-[#FFFFFF] font-medium text-[14.5px] py-2 sm:py-3 rounded-md px-4 sm:px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap text-center mt-4 sm:mt-6  " +
                  dmsansfont
                }
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plans;
