"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("google-partner");
  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="relative py-12">
        <div className="hidden 2xl:flex">
          <div className="absolute left-[25%] top-8">
            <Image
              src="/images/google-partner/circle.png"
              width={200}
              height={152}
              alt="circle"
            />
          </div>
          <div className="absolute left-0 top-8">
            <Image
              src="/images/google-partner/zigzag.png"
              width={64}
              height={64}
              alt="b"
            />
          </div>
          <div className="absolute left-0 bottom-8">
            <Image
              src="/images/google-partner/square.png"
              width={110}
              height={182}
              alt="c"
            />
          </div>
          <div className="absolute bottom-8 left-[25%]">
            <Image
              src="/images/google-partner/triangle.png"
              width={73}
              height={96}
              alt="d"
            />
          </div>
          <div className="absolute top-0 right-0">
            <Image
              src="/images/google-partner/green.png"
              width={200}
              height={150}
              alt="d"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 container z-[2] relative">
          <div className="flex flex-col justify-center">
            <div className="">
              <div>
                <p
                  className={
                    " font-[800] text-3xl md:text:4xl lg:text-[50px] lg:leading-[52px] text-[#0B0D0F] max-w-[500px] py-6 " +
                    montserratfont
                  }
                >
                  Migrate, Secure & Scale with Nest Nepal
                </p>
                <p
                  className={
                    "font-[400] text-base lg:text-lg leading-7 text-[#404040] max-w-[500px] pb-6 " +
                    dmsansfont
                  }
                >
                  We are your trusted Google Cloud Partner in Nepal, dedicated
                  to helping businesses. Whether it’s setting up Google
                  Workspace, managing cloud hosting, or guiding your GCP
                  journey, we make it simple and reliable.
                </p>
              </div>
            </div>
            <div
              className={
                "flex flex-col sm:flex-row text-center gap-4 font-[600] text-base " +
                dmsansfont
              }
            >
              <Link
                href="#whynest"
                className="px-6 py-2 font-[500] bg-[#2C77F4] text-white rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out"
              >
                Learn More
              </Link>
              <button
                onClick={() => setIsModalOpen(true)}
                className=" flex items-center gap-4 px-6 py-2 justify-center border border-[#EBEBEB] text-[#242424] rounded-md hover:scale-[1.03] transition-all duration-300 ease-in-out"
              >
                Get a quotation
                <span className="">
                  <MoveUpRight size={14} />
                </span>
              </button>
            </div>
          </div>
          <div className="hidden lg:flex">
            <Image
              src="/images/google-partner/googleheronew.png"
              height={721}
              width={1003}
              alt="GPR"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
