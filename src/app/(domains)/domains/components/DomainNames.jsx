"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";
function DomainNames() {
  const domains = [
    {
      desc: "Establish credibility with widely recognized domain names.",
      price: "1,499 ",
      img: "images/domains/com.svg",
      renew: "*Renews at Rs.1,499/year",
      was: "was Rs. 1,699/ yr",
    },
    {
      desc: "Highlight your technology project using .cloud.",
      price: "1,499 ",
      img: "images/domains/cloud.svg",
      renew: "*Renews at Rs.1,499/year",
      was: "was Rs. 1,699/ yr",
    },
    {
      desc: "Launch your online store and start selling with a .shop domain.",
      price: "1,499",
      img: "images/domains/shop.svg",
      renew: "*Renews at Rs.1,499/year",
      was: "was Rs. 1,699/ yr",
    },
    {
      desc: "Showcase your expertise and professionalism with a .pro domain.",
      price: "1,499 ",
      img: "images/domains/pro.svg",
      renew: "*Renews at Rs.1,499/year",
      was: "was Rs. 1,699/ yr",
    },
    {
      desc: "Secure a .io domain to elevate your tech website’s presence.",
      price: "1,499 ",
      img: "images/domains/io.svg",
      renew: "*Renews at Rs.1,499/year",
      was: "was Rs. 1,699/ yr",
    },
    {
      desc: "Stand out with the distinctive .icu domain extension.",
      price: "1,499 ",
      img: "images/domains/icu.svg",
      renew: "*Renews at Rs.1,499/year",
      was: "was Rs. 1,699/ yr",
    },
    {
      desc: "Build a resourceful and engaging website with a .info domain.",
      price: "1,499 ",
      img: "images/domains/info.svg",
      renew: "*Renews at Rs.1,499/year",
      was: "was Rs. 1,699/ yr",
    },
    {
      desc: "A versatile and universal alternative to .com.",
      price: "1,499",
      img: "images/domains/online.svg",
      renew: "*Renews at Rs.1,499/year",
      was: "was Rs. 1,699/ yr",
    },
  ];
  return (
    <div className="container my-12" id="domains">
      <div>
        <h1
          className={
            "text-4xl font-[700] leading-[50px] text-[#242424] text-center " +
            montserratfont
          }
        >
          Domain Names – Register, Renew & Transfer !
        </h1>
        <p
          className={
            " font-[400] text-lg leading-6 text-center text-[#707070] mt-2 " +
            poppinsfont
          }
        >
          Choose the perfect domain name for your business and stand out online!
        </p>
      </div>
      <div className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
          {domains.map((domain, index) => (
            <div
              key={index}
              className=" flex flex-col items-center justify-center rounded-xl px-6 py-3 hover:-translate-y-2 border-[1px] border-[#D5DFFF] transition-all ease-in-out duration-300 "
            >
              <div className="w-full">
                <Image
                  src={`/${domain.img}`}
                  alt={domain.name}
                  width={135}
                  height={50}
                  className="mb-4"
                />
                <div className="">
                  <p
                    className={
                      "text-[#2F1C6A] font-[400] max-w-64 leading-6 text-[14.5px] my-2  " +
                      dmsansfont
                    }
                  >
                    {domain.desc}
                  </p>
                  <div className="flex items-end">
                    <span className="font-[700] text-[30px] leading-5 ">
                      &#x930;&#x941;.{" "}
                    </span>
                    <p
                      className={
                        "text-5xl leading-[48px] font-[700] mt-3 " + dmsansfont
                      }
                    >
                      {domain.price}
                    </p>
                    <span
                      className={
                        "font-[400] text-base leading-7 text-[#242424] " +
                        dmsansfont
                      }
                    >
                      /yr
                    </span>
                  </div>
                  <p
                    className={
                      "text-xs line-through text-[#707070] leading-6 tracking-wide font-[500] mt-1 " +
                      dmsansfont
                    }
                  >
                    {domain.was}
                  </p>
                  <Link
                    href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"
                    className={
                      "flex items-center justify-center bg-gradient-to-r from-[#1F43ED] to-[#4969FF] text-white font-[700] text-sm leading-4 py-3 px-4 mt-4 rounded-md hover:scale-[1.03] duration-300 transition-all ease-in-out w-full " +
                      dmsansfont
                    }
                  >
                    <span>Add to cart</span>
                  </Link>
                  <p
                    className={
                      "text-center text-[#707070] font-[400] text-xs leading-6 mt-2 pb-2 " +
                      dmsansfont
                    }
                  >
                    {domain.renew}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DomainNames;
