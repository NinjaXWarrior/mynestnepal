import React from "react";
import { poppinsfont } from "../font/poppins";
import { sourceserifprofont } from "../font/sourceserifpro";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import Link from "next/link";

const TailoredSolutions = () => {
  return (
    <div className="bg-[#060016] my-20">
      <div className="container py-16 text-white flex items-center justify-center flex-col w-full">
        <div
          className={
            "text-white px-2 py-1 rounded-lg border border-white " + poppinsfont
          }
        >
          Why Choose Nest Nepal ?
        </div>
        <h2
          className={
            "text-center font-[700] text-3xl sm:text-4xl md:text-5xl mt-3 text-white leading-[44px] md:leading-[72px] max-w-[1200px] " +
            poppinsfont
          }
        >
          Tailored Solutions for Every Need
        </h2>
        <div
          className={
            "mt-2 text-[#707070] font-[400] max-w-[600px] text-[16px] text-center w-full leading-7 " +
            poppinsfont
          }
        >
          Whether you're a blogger, a developer, or a business owner, our
          Hosting solutions are designed to meet your unique needs.
        </div>
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 w-full gap-8">
          <div className="flex flex-col items-center justify-between gap-8 w-full">
            <div className="bg-[#130F20] rounded-[4px] border border-[#666666] w-full p-5">
              <div>
                <div className={`text-[16px] font-[400] ${poppinsfont}`}>
                  For Bloggers
                </div>
                <div
                  className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
                >
                  Empower Your Blogging Journey with Easy Management and SEO
                  Tools
                </div>
              </div>
              <div className="bg-[#171717] rounded-[4px] border border-[#666666] p-3 mt-5 grid grid-cols-7">
                <div className="col-span-2 flex items-center justify-center">
                  <div className="h-[60px] w-[60px] rounded-[50%] flex items-center justify-center border-2 border-[#666666]">
                    <Image
                      src="/images/home/wpd.png"
                      width={40}
                      height={40}
                      alt="Wordpress Hosting"
                    />
                  </div>
                </div>
                <div className="col-span-5">
                  <div className={`text-[16px] font-[400] ${poppinsfont}`}>
                    WordPress Management
                  </div>
                  <div
                    className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
                  >
                    Manage your WordPress site with specialized tools and
                    features.
                  </div>
                </div>
              </div>
              <div className="bg-[#171717] rounded-[4px] border border-[#666666] p-3 mt-5 grid grid-cols-7">
                <div className="col-span-2 flex items-center justify-center">
                  <div className="h-[60px] w-[60px] rounded-[50%] flex items-center justify-center border-2 border-[#666666]">
                    <Image
                      src="/images/home/seod.png"
                      width={40}
                      height={40}
                      alt="SEO"
                    />
                  </div>
                </div>
                <div className="col-span-5">
                  <div className={`text-[16px] font-[400] ${poppinsfont}`}>
                    SEO Optimization Tools
                  </div>
                  <div
                    className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
                  >
                    Manage your WordPress site with specialized tools and
                    features.
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-[4px] border border-[#666666] hero-migrate-datacenters-box w-full p-5">
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <div className="w-[45px] h-[45px] rounded-[50%] bg-[#171717] border-[1.4px] border-[#666666] flex items-center justify-center">
                  <Image
                    src="/images/home/c1.png"
                    width={35}
                    height={35}
                    alt="country"
                  />
                </div>
                <div className="w-[45px] h-[45px] rounded-[50%] bg-[#171717] border-[1.4px] border-[#666666] flex items-center justify-center">
                  <Image
                    src="/images/home/c2.png"
                    width={35}
                    height={35}
                    alt="country"
                  />
                </div>
                <div className="w-[45px] h-[45px] rounded-[50%] bg-[#171717] border-[1.4px] border-[#666666] flex items-center justify-center">
                  <Image
                    src="/images/home/c3.png"
                    width={35}
                    height={35}
                    alt="country"
                  />
                </div>
                <div className="w-[45px] h-[45px] rounded-[50%] bg-[#171717] border-[1.4px] border-[#666666] flex items-center justify-center">
                  <Image
                    src="/images/home/c4.png"
                    width={35}
                    height={35}
                    alt="country"
                  />
                </div>
                <div className="w-[45px] h-[45px] rounded-[50%] bg-[#171717] border-[1.4px] border-[#666666] flex items-center justify-center">
                  <Image
                    src="/images/home/c5.png"
                    width={35}
                    height={35}
                    alt="country"
                  />
                </div>
                <div className="w-[45px] h-[45px] rounded-[50%] bg-[#171717] border-[1.4px] border-[#666666] flex items-center justify-center">
                  <Image
                    src="/images/home/c6.png"
                    width={35}
                    height={35}
                    alt="country"
                  />
                </div>
                <div className="w-[45px] h-[45px] rounded-[50%] bg-[#171717] border-[1.4px] border-[#666666] flex items-center justify-center">
                  <Image
                    src="/images/home/c7.png"
                    width={35}
                    height={35}
                    alt="country"
                  />
                </div>
              </div>
              <div
                className={`text-[16px] font-[400] mt-4 flex items-center justify-center w-full text-center ${poppinsfont}`}
              >
                Our Global Network of Data Centers
              </div>
              <div
                className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 text-center ${poppinsfont}`}
              >
                Trust our global reach to deliver an unparalleled hosting
                experience, tailored to meet your audience's demands.
              </div>
            </div>
          </div>
          <div
            className="rounded-[4px] border border-[#666666] w-full px-5 pt-5 flex flex-col items-start justify-between"
            style={{
              background: "radial-gradient(circle, #271B4A, #130F20)",
            }}
          >
            <div>
              <div className={`text-[16px] font-[400] ${poppinsfont}`}>
                For Businesses
              </div>
              <div
                className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
              >
                Streamline Your Workflow with Powerful Development Tools and
                Staging Environments
              </div>
            </div>
            <div className="flex flex-col items-start justify-evenly h-full ps-3">
              <div>
                <div className={`text-[16px] font-[400] mt-6 ${poppinsfont}`}>
                  E-commerce Ready
                </div>
                <div
                  className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
                >
                  Reliable and secure hosting solutions for your online store.
                </div>
              </div>
              <div>
                <div className={`text-[16px] font-[400] mt-4 ${poppinsfont}`}>
                  Scalability
                </div>
                <div
                  className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
                >
                  Effortlessly scale your hosting to accommodate business growth
                  and increased traffic.
                </div>
              </div>

              <div>
                <div className={`text-[16px] font-[400] mt-4 ${poppinsfont}`}>
                  24/7 Support
                </div>
                <div
                  className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
                >
                  Dedicated support to ensure your business operations run
                  smoothly.
                </div>
              </div>
            </div>
            <div className="mt-4 pe-2">
              <Image
                src="/images/home/pvdark.png"
                width={500}
                height={500}
                alt="page visits"
              />
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-8 w-full">
            <div className="rounded-[4px] hero-migrate-gradient-box w-full p-5">
              <div className={`text-[18px] font-[600] ${poppinsfont}`}>
                WEBSITE MIGRATION
              </div>
              <div
                className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
              >
                Transition Your Website with Ease Using Our Services,
                Guaranteeing a Seamless and Efficient Migration
              </div>
              <Link
                href={"/migrate-to-nest-nepal"}
                className={`flex items-center justify-start gap-1 mt-3 font-[400] text-[12px] border-b-[1.5px] border-b-[#00A871] w-fit hover:scale-105 transition-all ease-in-out duration-300 ${poppinsfont}`}
              >
                Migrate Now
                <MoveUpRight size={12} />
              </Link>
            </div>
            <div className="bg-[#130F20] rounded-[4px] border border-[#666666] w-full p-5">
              <div className={`text-[16px] font-[400] ${poppinsfont}`}>
                For Developers
              </div>
              <div
                className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
              >
                Streamline Your Workflow with Powerful Development Tools and
                Staging Environments
              </div>
              <div className="bg-[#171717] rounded-[4px] border border-[#666666] p-3 mt-5">
                <div className={`text-[16px] font-[400] ${poppinsfont}`}>
                  Development Tools
                </div>
                <div
                  className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
                >
                  Access to Git, Docker, and other development tools to
                  streamline your workflow.
                </div>
                <div className="flex items-center justify-start gap-2 mt-2">
                  <div className="h-[32px] w-[32px] rounded-[50%] border border-[#666666] flex items-center justify-center">
                    <Image
                      src="/images/home/di1.png"
                      width={20}
                      height={20}
                      alt="page visits"
                    />
                  </div>
                  <div className="h-[32px] w-[32px] rounded-[50%] border border-[#666666] flex items-center justify-center">
                    <Image
                      src="/images/home/di2.png"
                      width={20}
                      height={20}
                      alt="page visits"
                    />
                  </div>
                  <div className="h-[32px] w-[32px] rounded-[50%] border border-[#666666] flex items-center justify-center">
                    <Image
                      src="/images/home/di3.png"
                      width={20}
                      height={20}
                      alt="page visits"
                    />
                  </div>
                  <div className="h-[32px] rounded-[24px] border border-[#666666] leading-[0px] flex items-center justify-center text-[12px] px-3 text-[#707070]">
                    + more
                  </div>
                </div>
              </div>
              <div className="bg-[#171717] rounded-[4px] border border-[#666666] p-3 mt-5">
                <div className={`text-[16px] font-[400] ${poppinsfont}`}>
                  Staging Environments
                </div>
                <div
                  className={`text-[#707070] text-[12px] font-[400] mt-1 leading-5 ${poppinsfont}`}
                >
                  Test your changes in a staging environment before going live.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TailoredSolutions;
