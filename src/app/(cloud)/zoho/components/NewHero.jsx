import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./NewHero.css";

function NewHero() {
  const tools = [
    { name: "Zoho Sheet", img: "/images/zoho/zoho1.png" },
    { name: "Zoho Writer", img: "/images/zoho/zoho2.png" },
    { name: "Zoho Chat", img: "/images/zoho/zoho3.png" },
    { name: "Zoho Cube", img: "/images/zoho/zoho4.png" },
    { name: "Zoho Analytics", img: "/images/zoho/zoho5.png" },
    { name: "Zoho Connect", img: "/images/zoho/zoho6.png" },
  ];
  return (
    <div className="container">
      <div className="grid grid-cols-1 xl:grid-cols-2">
        <div>
          <div className="pl-6 py-6 pe-6 md:pe-0 flex flex-col justify-center w-full">
            <p className={"pb-5 font-[600] leading-4 text-sm   " + poppinsfont}>
              <span className="bg-gradient-to-r from-[#FFDFDF] via-[#FFBAB7] to-[#FFECEC] px-3 py-2 rounded-sm  ">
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
            {/* <div className="absolute -top-6 -left-11">
                <Image src="/zohot.svg" height={86} width={86} alt="mainzoho" />
              </div> */}
            {/* <div className="flex flex-col  rounded-lg shadow-lg space-y-1 absolute z-10 -right-8 top-56  bg-white backdrop-blur-lg px-4 py-2"> */}
            {/* <div>
                <div className="flex justify-center items-center">
                  <Image src="/zohoconc.png" height={54} width={75} alt="zohoicon" />
                </div>
                <div className="">
                  <Image src="/images/zoho/consu.svg" height={80} width={150} alt="consu" />
                  </div>
                <div className={"flex flex-col "+ dmsansfont}>
                   
                  <p className="font-[700] text-lg leading-4 text-[#393939] text-center">
                    <span className="font-[600]">Book an</span> Appointment
                  </p>

                  <div className=" flex justify-center items-center">
                    <button className="bg-[#E16F6F]  font-[600] text-[10px] leading-3 text-[#FFFFFF] px-4 py-2 rounded-sm hover:scale-[1.03] transition-all ease-in-out duration-300">
                      Schedule Now
                    </button>
                  </div>
                </div>
              </div> */}
            <div className="bg-white shadow-lg px-2 py-3 absolute right-4 flex flex-col items-center justify-center gap-y-2 rounded-xl">
              <div>
              <Image src="/images/zoho/consu.png" height={80} width={90} alt="consu" />
              </div>
              <p className="font-[700] text-lg leading-4 text-[#393939] text-center max-w-36  ">
                <span className="font-[600]">Book an</span> Appointment
              </p>
              <div className=" flex justify-center items-center pt-2  ">
                <button className="bg-[#E16F6F]  font-[600]  text-[10px] leading-3 text-[#FFFFFF] px-4 py-2 rounded-sm hover:scale-[1.03] transition-all ease-in-out duration-300">
                  Schedule Now
                </button>
              </div>
            </div>

            <div className="flex flex-col bg-gradient-to-t from-[#F2F2F2] to-66% to-[#FBFBFB00] absolute bottom-0 left-0 py-8 min-w-[620px] 2xl:min-w-[697px] justify-center items-center rounded-lg">
              <div>
                <p className="font-poppins font-[600] text-xl leading-8 text-center">
                  Stay productive with{" "}
                  <span className="text-gradient">Zoho Workplace</span>
                </p>
              </div>
              <div className="flex gap-4 mt-4 ">
                {tools.map((tool, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg shadow-md bg-[#F3F2F2] hover:bg-white duration-300 flex items-center gap-2 group cursor-pointer  "
                  >
                    <Image
                      height={48}
                      width={48}
                      src={tool.img}
                      alt={tool.name}
                    />

                    <p
                      className={
                        "text-lg font-medium text-gray-900 hidden group-hover:block  transition-all ease-in-out  " +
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
              width={750}
              alt="zoho"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewHero;
