"use client";
import Modal from "@/components/reusables/Modal";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const checkItems = [
  "Competitive Salary & Benefits",
  "Career Growth Opportunities",
  "Inclusive & Collaborative Culture",
];

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("zoho-crm");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="lg:min-h-[95vh]  relative">
        <Image
          quality={90}
          className="w-full h-full object-cover z-[1] "
          fill
          src="/images/optimized/career/contact_cover.png"
          alt="cover"
        />
        <div className="container relative z-[2]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-8 pb-12 lg:pb-10 lg:pt-10 overflow-clip lg:min-h-[88vh] relative z-[2]">
            {/* Left Column */}
            <div className="flex flex-col justify-center w-full col-span-1 gap-4">
              <h1 className="font-[700] text-[32px] md:text-[56px] leading-[110%] tracking-[-3%]   text-white max-w-xl ">
                Build Your Career  with Nest Nepal
              </h1>
              <p className="text-[14px] md:text-[18px] leading-[150%] tracking-normal font-[400] text-white max-w-2xl">
                Join Nepal’s leading web hosting and cloud team. Explore jobs,
                internships, and growth opportunities with a passionate team
                where innovation, collaboration and growth come together.
              </p>

              <ul className=" space-y-4">
                {checkItems.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-x-3 items-center font-[400] text-[16px]  "
                  >
                    <button className=" bg-white rounded-full text-black  p-1 ">
                      <Check className="size-[11px] stroke-3" />
                    </button>

                    <span className=" text-white">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 ">
                <Link href="#openings">
                  <button className="bg-[#0062CA] hover:brightness-120 transition-all duration-200 rounded-md px-6 py-3 text-[16px] text-white font-medium">
                    Join Our Team
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Column - Three Images Grid */}
            <div className=" relative col-span-1 lg:justify-self-end">
              <Image
                quality={90}
                className="h-auto object-contain mx-auto lg:mx-0 w-[340px] md:w-[455px] lg:w-[630px]"
                height={531}
                width={630}
                src="/images/optimized/career/career.png"
                alt="cover"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
