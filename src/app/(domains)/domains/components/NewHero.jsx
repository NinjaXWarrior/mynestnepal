"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { Globe, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "./NewHero.css";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";

function Domain() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("domains");

  const [isMobile, setIsMobile] = useState(false);
  const arr = [".com", ".net", ".org", ".org", ".xyz", ".biz"];
  const domainsArr = [
    {
      name: ".com",
      price: "1,799",
      prevPrice: "1,899",
    },
    {
      name: ".net",
      price: "2,099",
      prevPrice: "2,299",
    },
    {
      name: ".org",
      price: "1,799",
      prevPrice: "2,000",
    },
    {
      name: ".xyz",
      price: "300",
      prevPrice: "400",
    },
    {
      name: ".biz",
      price: "799",
      prevPrice: "999",
    },
    {
      name: ".info",
      price: "799",
      prevPrice: "999",
    },
  ];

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
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="mb-12">
        <div className="container grid xl:grid-cols-10 overflow-hidden relative p-10">
          <div className="flex flex-col items-start justify-center xl:px-4 col-span-6">
            <p className={"pb-6 font-medium leading-4 text-xs " + poppinsfont}>
              <span className="bg-gradient-to-r from-[#2145ED1A] to-[#4767FE1A] px-3 py-2 rounded-md  ">
                <span className="domain-text-gradient">
                  Best Domains in Nepal
                </span>
              </span>
            </p>
            <h1
              className={
                "font-[800] leading-[48px] xl:leading-[56px] text-4xl xl:text-5xl text-[#242424] mb-4 max-w-2xl " +
                montserratfont
              }
            >
              Choose a Best Name for your Business
            </h1>
            <p
              className={
                "text-[17px] leading-7 text-[#565656] font-[400] max-w-2xl " +
                dmsansfont
              }
            >
              Kickstart your online journey with Nepal's No.1 Domain Registrar.
              Register your domain at the best prices and pair it with our
              top-rated web hosting plans to create a professional online
              presence.
            </p>
            <div className="flex mt-5 gap-6">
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
                  onClick={() => setIsModalOpen(true)}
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

          <div className="hidden xl:flex items-end justify-evenly col-span-4">
            <Image
              src="/images/domains/domhero.png"
              height={2000}
              width={2000}
              alt="laptopgirl"
            />
          </div>
        </div>

        <div>
          <div
            style={{
              boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.05)",
            }}
            className="bg-white md:px-6 py-6 rounded-lg xl:w-4/6 mx-auto xl:relative top-0 xl:top-[-160px]"
          >
            <form
              id="check"
              method="post"
              action="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query"
              className="flex px-4 py-2 mx-4 xl:mx-6 mt-4"
            >
              <div
                className={
                  "px-4 rounded-md py-2 flex justify-between border w-full outline-none " +
                  dmsansfont
                }
              >
                <input
                  type="text"
                  name="query"
                  placeholder="Enter Your Name Here..."
                  className="outline-none w-full"
                  required
                />
              </div>
              <div className="ml-4">
                <button
                  type="submit"
                  className={
                    "bg-gradient-to-r from-[#2044ED] to-[#4969FF] text-white px-4 md:px-14 py-4 rounded-md font-[500] hover:scale-[1.03] transition-all ease-in-out duration-300 text-base leading-4 whitespace-nowrap " +
                    dmsansfont
                  }
                >
                  {isMobile ? <Search /> : "Search"}
                </button>
              </div>
            </form>
            <div
              className={
                "flex justify-center flex-wrap font-semibold text-[#393939] text-xl gap-6 mt-3 " +
                dmsansfont
              }
            >
              {domainsArr.map((data, index) => (
                <div
                  key={index}
                  className={
                    "flex flex-col items-center border-[1.5px] rounded-lg border-black py-2 text-center " +
                    dmsansfont
                  }
                >
                  <p className="px-7 font-[600] text-[#393939] ">{data.name}</p>
                  <span className="text-xs line-through font-[300]">
                    Rs.{data.prevPrice}
                  </span>
                  <span className="font-[600] text-[#393939] text-sm">
                    Rs.{data.price}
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
                  <Link href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer">
                    Transfer it now
                  </Link>
                </div>
              </h1>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Domain;
