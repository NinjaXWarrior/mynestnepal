"use client";

import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const features = [
  {
    src: "/images/optimized/home/grid1.png",
    alt: "Secured Cloud Solutions",
    title: "Secured Cloud Solutions",
    subtitle: "Hosting & Cloud Platforms",
  },
  {
    src: "/images/optimized/home/grid2.png",
    alt: "Domain Registration",
    title: "Domain Registration",
    subtitle: "Find Desired Domain Names",
  },
  {
    src: "/images/optimized/home/grid3.png",
    alt: "Software Services",
    title: "Software Services",
    subtitle: "Partners with Tech Giants",
  },
  {
    src: "/images/optimized/home/grid4.png",
    alt: "Data Center Options",
    title: "Data Center Options",
    subtitle: "Local and Global Locations",
  },
];
function NextHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("web-hosting");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="container my-3">
        <div className="grid xl:grid-cols-2">
          <div className="flex flex-col justify-center">
            <div>
              {/* <div
                className={
                  "mb-5 font-[600] leading-4 text-xs bg-[#E5EEFF] text-[#2E76F3] px-3 py-2 rounded-md w-fit " +
                  poppinsfont
                }
              >
                <span>Hosting in Nepal</span>
              </div> */}
              <p className={"pb-5 font-[600] leading-4 text-xs " + poppinsfont}>
                <span className="bg-[#E5EEFF] text-[#2E76F3] px-3 py-2 leading-4 rounded-md  ">
                  Hosting in Nepal
                </span>
              </p>

              <h1
                className={
                  "font-[700] text-[#242424] text-3xl md:text-4xl lg:text-[50px] leading-[44px] md:leading-[120%] lg:max-w-[530px] " +
                  montserratfont
                }
              >
                Soar the Summit of Digital Excellence with Nest Nepal
              </h1>
              <p
                className={
                  "text-[#393939] leading-7 text-base pt-[18px] lg:max-w-xl " +
                  dmsansfont
                }
              >
                Empowering Nepali businesses with Web solutions, domains &
                software Services—Nest Nepal is The trusted partner for The
                Growth of your online Presence, performance, & productivity.
              </p>
              {/* <div className="flex gap-6 mt-6 items-center">
                <div className="flex flex-col justify-center h-full">
                  <p
                    className={
                      "text-[#242424] font-[700] text-[50px] leading-[100%] " +
                      dmsansfont
                    }
                  >
                    4.6
                  </p>
                  <p
                    className={
                      "font-[600] text-base text-[#122345] " + poppinsfont
                    }
                  >
                    Excellent
                  </p>
                </div>
                <div>
                  <Image
                    width={200}
                    height={75}
                    src="/images/optimized/home/trustpilot.png"
                    alt="trustpilot"
                  />
                </div>
              </div> */}
              <section className="rounded-xl">
                <div className="mx-auto py-6">
                  <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
                    {features.map(({ src, alt, title, subtitle }) => (
                      <div key={title} className="flex space-x-4 items-center lg:col-span-4">
                        <div className="bg-[#4291FC] min-h-[44px] min-w-[44px] rounded-2xl flex items-center justify-center">
                          <div className="">
                            <Image
                              src={src}
                              alt={alt}
                              width={24}
                              height={24}
                              className="object-contain"
                            />
                          </div>
                        </div>
                        <div className={"" + dmsansfont}>
                          <h3 className="text-base font-[600] text-[#122345]">
                            {title}
                          </h3>
                          <p className="text-[#091329CC] font-[400] text-[15px] mt-1">
                            {subtitle}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
              <div
                className={
                  "flex flex-col sm:flex-row text-center gap-4 font-[600] text-base mt-3 " +
                  dmsansfont
                }
              >
                <Link
                  href="#plans"
                  className="px-8 py-3 font-[500] text-[14.5px] bg-gradient-to-r from-[#4798FE] to-[#2267EE] text-white rounded-lg hover:scale-[1.03] transition-all duration-300 ease-in-out"
                >
                  Check Plans
                </Link>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className=" flex items-center gap-4 px-8 py-3 font-[500] text-[14.5px] justify-center border border-[#EBEBEB] text-[#565656] rounded-lg hover:scale-[1.03] transition-all duration-300 ease-in-out"
                >
                  Get a quotation
                  <span className="">
                    <MoveUpRight size={14} />
                  </span>
                </button>
              </div>
            </div>
          </div>
          <div className="">
            <div className="xl:flex hidden items-center h-full w-full">
              <Image
                width={2000}
                height={2000}
                src="/images/optimized/home/newheroimage.png"
                alt="hero girl"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NextHero;
