"use client";
import Image from "next/image";
import { useState } from "react";
import Modal from "@/components/reusables/Modal";
import Button from "@/components/reusables/Button";
import { Check } from "lucide-react";

const checkItems = [
  "Email Retention & e-Discovery",
  "Simplified Migration",
  "Unparalleled Security & Privacy",
];
function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("cloud-hosting");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section className=" relative  flex flex-col justify-center items-center">
        <Image
          quality={90}
          className="w-full h-full object-cover z-[1] "
          fill
          src="/images/optimized/zohomail/hero_cover.webp"
          alt="cover"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14 container items-center pt-8 pb-12 lg:pb-10 lg:pt-10 overflow-clip lg:min-h-[90vh] 2xl:min-h-[75vh] relative z-[2]  ">
          <div className="flex flex-col justify-center w-full col-span-1 gap-4">
            <h1
              className={
                "font-[700] text-[32px] md:text-[46px] xl:text-[56px] leading-[110%] tracking-[-3%]   "
              }
            >
              {/* Reliable and Scalable Python Hosting in Nepal */}
              Fast. Ad-Free. Secure Zoho Mail in Nepal
            </h1>

            <p
              className={
                " text-[14px] md:text-[18px] leading-[150%] tracking-normal font-[400] "
              }
            >
              Fast, secure and ad-free business email hosting with Zoho Mail.
              Streamline team communication, protect your data, and manage your
              professional domain effortlessly.
            </p>

            <ul className=" space-y-4">
              {checkItems.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-x-3 items-center font-[400] text-[16px]  "
                >
                  <button className=" bg-[#3269BB] text-white rounded-full text-black  p-1 ">
                    <Check className="size-[11px] stroke-3" />
                  </button>

                  <span className=" ">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex  flex-row mt-3 gap-3 sm:gap-6">
              <Button
                className="bg-[#3269BB] text-white  font-medium "
                aria-label="Check available plans"
                variant="default"
                href="#plans"
              >
                {/* Check Plans */}
                {/* Check Plans */}
                Check Plans
              </Button>

              <Button
                aria-label="Get a quotation"
                className=" border-0   font-medium"
                variant="outline"
                onClick={() => setIsModalOpen(true)}
              >
                Get a Quotation
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#FDF2CC] rounded-lg xl:flex flex-col hidden relative ">
              <div className="px-3 py-3 rounded-full bg-white absolute shadow-xl -top-12 -left-12">
                {" "}
                <Image
                  src="/images/optimized/zohomail/ring.svg"
                  height={75}
                  width={75}
                  alt="ring"
                />
              </div>
              <div className="flex items-start justify-center absolute top-10 w-full h-full ">
                <Image
                  src="/images/optimized/zohomail/text.svg"
                  width={290}
                  height={108}
                  alt="text"
                  className=""
                />
              </div>
              <div className="flex  justify-center absolute items-end w-full h-full ">
                <Image
                  src="/images/optimized/zohomail/herogirl.png"
                  width={265}
                  height={400}
                  alt="hero girl"
                />
              </div>
            </div>
            <div className=" hidden xl:flex  flex-col  gap-4  ">
              <div className="bg-[#FFF6D9] rounded-lg pt-6">
                <div className=" h-full w-full rounded-xl">
                  <div className=" flex justify-center">
                    <Image
                      src="/images/optimized/zohomail/zoho.png"
                      height={275}
                      width={265}
                      alt="hello"
                    />
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-[#FFF6D9] w-full pl-6 rounded-md grid md:grid-cols-2 gap-2 row-span-1 h-full">
                  <div className="lg:max-w-45 py-4 flex flex-col items-start justify-center">
                    <h2 className={"font-semibold text-lg leading-6 "}>
                      Book an{" "}
                      <span className="font-bold text-2xl">Appointment</span>
                    </h2>
                    <p
                      className={
                        "text-[15px] text-[#393939] pt-3 pb-2 leading-5 font-medium "
                      }
                    >
                      Speak with our experts about your goals
                    </p>
                    <div>
                      {" "}
                      <Button
                        onClick={() => setIsModalOpen(true)}
                        aria-label="Open modal to check available plans"
                        className="bg-[#2E6BC3] text-white"
                        size="sm"
                      >
                        Schedule Now
                      </Button>
                    </div>
                  </div>
                  <div className="justify-end items-end hidden xl:flex ">
                    <Image
                      width={190}
                      height={123}
                      src="/images/optimized/zohomail/consu.png"
                      alt="obj"
                      className="bg-blend-normal"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
