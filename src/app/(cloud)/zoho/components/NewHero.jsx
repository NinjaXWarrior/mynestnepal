import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./NewHero.css";

function NewHero() {
  const tools = [
    { name: "Zoho Sheet", img: "/images/zoho/zoho1.svg" },
    { name: "Zoho Writer", img: "/images/zoho/zoho2.svg" },
    { name: "Zoho Chat", img: "/images/zoho/zoho3.svg" },
    { name: "Zoho Cube", img: "/images/zoho/zoho4.svg" },
    { name: "Zoho Analytics", img: "/images/zoho/zoho5.svg" },
    { name: "Zoho Connect", img: "/images/zoho/zoho6.svg" },
  ];
  return (
    <div className="container">
      <div className="grid grid-cols-1 xl:grid-cols-2">
        <div>
          <div className="pl-6 py-6 pe-6 md:pe-0 flex flex-col justify-center w-full">
            <p className={"pb-5 font-[600] leading-4 text-sm   " + poppinsfont}>
              <span className="background-container px-3 py-2 rounded-sm  ">
                <span className=" text-[#393939]">Zoho Workplace</span>
              </span>
            </p>
            <h1
              className={
                "font-bold text-3xl md:text-4xl leading-[44px] md:leading-[50px] xl:max-w-[480px] " +
                montserratfont
              }
            >
              Efficiency & Collaboration With{" "}
              <span className="text-[#E22728]">Zoho Workplace</span>
            </h1>
            <p
              className={
                " leading-7 text-base pt-[18px] xl:max-w-[550px] " + dmsansfont
              }
            >
              Streamline communication, collaborate in real-time, boost
              efficiency with Zoho, and access data securely anywhere.
            </p>
            <ul
              className={
                "flex gap-x-8 text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
                dmsansfont
              }
            >
              <div className="flex flex-col gap-6">
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/azure/email.svg"
                    alt="Email Archiving"
                  />
                  Email Archiving
                </li>
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/azure/effortless.svg"
                    alt="Effortless Migration"
                  />
                  Effortless Migration
                </li>
              </div>
              <div className="flex flex-col gap-6">
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/azure/fort.svg"
                    alt="Fortified"
                  />
                  Fortified
                </li>
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/azure/brand.svg"
                    alt="Branded Email"
                  />
                  Branded Email
                </li>
              </div>
            </ul>
            <div className="flex mt-3 gap-6">
              <Link
                href="#plans"
                className={
                  "bg-[#DD3535] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap " +
                  dmsansfont
                }
              >
                Check Plans
              </Link>
              <div className="flex">
                <button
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
        <div className=" hidden xl:flex ">
          <div className="flex justify-center items-center relative">
            <div className="absolute -top-10 -left-8 px-4 py-4 bg-white shadow-xl rounded-full">
              <Image
                src="/images/zoho/icon.svg"
                width={54}
                height={54}
                alt="icon"
              />
            </div>

            <div className="bg-white shadow-lg px-2 py-3 absolute right-5 top-[135px] flex flex-col items-center justify-center gap-y-2 rounded-xl">
              <div>
                <Image
                  src="/images/zoho/consu.png"
                  height={80}
                  width={100}
                  alt="consu"
                />
              </div>
              <p className={"font-[700] text-lg leading-5 text-[#000000] text-center max-w-36  "+ montserratfont}>
                <span className="font-[600] text-[#2B2B2B]">Book an</span> Appointment
              </p>
              <div className=" flex justify-center items-center pt-1  ">
                <button className="bg-[#E16F6F]  font-[700]  text-[10.84px] tracking-wide leading-3 text-[#FFFFFF] px-5  py-[10px] rounded-sm hover:scale-[1.03] transition-all ease-in-out duration-300">
                Check Plans
                </button>
              </div>
            </div>

            <div className="flex flex-col  bg-gradient-to-t from-[rgba(242,242,242,1)] via-[rgba(242,242,242,1)] via-[66%] to-[rgba(251,251,251,0)] absolute  bottom-0 left-0 py-10 w-full justify-center items-center rounded-lg">
              <div>
                <p className={" font-[600] text-xl leading-8 text-center "+ poppinsfont}>
                  Stay productive with{" "}
                  <span className="text-gradient">Zoho Workplace</span>
                </p>
              </div>
              <div className="flex gap-4 mt-4">
                {tools.map((tool, index) => (
                  <div
                    key={index}
                    className="px-2 py-3 rounded-lg shadow-lg bg-[#F3F2F2] hover:bg-white duration-300 flex items-center gap-2 group cursor-pointer transition-all ease-in-out"
                  >
                    <Image
                      height={48}
                      width={48}
                      src={tool.img}
                      alt={tool.name}
                    />

                    <p
                      className={
                        "text-lg font-medium invisible group-hover:visible group-hover:w-auto w-0 transition-all duration-300 overflow-hidden whitespace-nowrap transform  group-hover:scale-100 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 " +
                        dmsansfont
                      }
                    >
                      {tool.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <Image
              src="/images/zoho/mainzoho.svg"
              height={750}
              width={780}
              alt="zoho image"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewHero;
