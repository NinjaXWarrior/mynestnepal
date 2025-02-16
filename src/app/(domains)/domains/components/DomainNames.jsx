"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";
function DomainNames() {
  const domains = [
    {
      desc: "Get the highly reputed name",
      price: "1,799",
      img: "images/domains/com.svg",
      renew: "*Renews at Rs.1,799/year",
      was: "was Rs. 1,899/ yr",
      width: 150,
      height: 50,
    },
    {
      desc: "Get the highly reputed name",
      price: "2,099",
      img: "images/domains/net.png",
      renew: "*Renews at Rs.2,099/year",
      was: "was Rs. 2,299/ yr",
      width: 125,
      height: 50,
    },
    {
      desc: "Get the highly reputed name",
      price: "1,799",
      img: "images/domains/org.webp",
      renew: "*Renews at Rs.1,799/year",
      was: "was Rs. 2,000/ yr",
      width: 75,
      height: 50,
    },
    {
      desc: "Showcase your expertise and professionalism with a .pro domain.",
      price: "300",
      img: "images/domains/xyz.png",
      renew: "*Renews at Rs.1999/year",
      was: "was Rs. 400/ yr",
      width: 100,
      height: 50,
    },
    {
      desc: "Secure a .io domain to elevate your tech website’s presence.",
      price: "799",
      img: "images/domains/biz.svg",
      renew: "*Renews at Rs.2250/year",
      was: "was Rs. 999/ yr",
      width: 100,
      height: 50,
    },
    {
      desc: "Stand out with the distinctive .icu domain extension.",
      price: "799",
      img: "images/domains/info.avif",
      renew: "*Renews at Rs.3500/year",
      was: "was Rs. 999/ yr",
      width: 100,
      height: 50,
    },
    {
      desc: "Build a resourceful and engaging website with a .info domain.",
      price: "1,275",
      img: "images/domains/me.avif",
      renew: "*Renews at Rs.2,499/year",
      was: "was Rs. 1,499/ yr",
      width: 75,
      height: 50,
    },
    {
      desc: "A versatile and universal alternative to .com.",
      price: "1,199",
      img: "images/domains/in.svg",
      renew: "*Renews at Rs.1,199/year",
      was: "was Rs. 1,499/ yr",
      width: 75,
      height: 50,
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
                  width={domain.width}
                  height={domain.height}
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
