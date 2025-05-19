"use client";
import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Image from "next/image";
const Error = () => {
  return (
    <div>
      <Header />
      <div className="relative py-12">
        <div className="absolute bottom-0 left-0 z-[-1]">
          <Image
            src="/images/optimized/not-found/shadow1.png"
            alt="shadow1"
            width={600}
            height={600}
            className=""
          />
        </div>
        <div className="absolute top-0 right-0 z-[-1]">
          <Image
            src="/images/optimized/not-found/shadow2.png"
            alt="shadow2"
            width={600}
            height={600}
            className=""
          />
        </div>
        <div className="container grid grid-cols-1 lg:grid-cols-2 items-center">
          <div className="flex justify-center items-center">
            <Image
              src="/images/optimized/not-found/not-found.png"
              alt="404 Illustration"
              width={1500}
              height={1000}
              className=""
            />
          </div>
          {/* Right Side - Text */}
          <div className="flex flex-col items-center justify-center w-full text-center">
            <h1
              className={
                "text-[150px] lg:text-[200px] font-[800] bg-[linear-gradient(183.1deg,_#5495F1_8.16%,_#2649F0_79.94%)] bg-clip-text text-transparent leading-none " +
                poppinsfont
              }
            >
              4<span className="text-[#5265AE]">0</span>4
            </h1>
            <p
              className={
                "text-xl md:text-2xl lg:text-3xl font-[500] text-[#6E82B7] max-w-xl " +
                montserratfont
              }
            >
              Oops... The page you were looking for doesn’t exist. Visit our
              homepage or search.
            </p>
            <button
              onClick={() => router.push("/")}
              className={
                "bg-[linear-gradient(90deg,_#2447EF_0%,_#4868FF_100%)] text-white lg:text-nowrap font-medium text-[14.5px] py-3 rounded-lg px-6 hover:scale-[1.03] transition-all ease-in-out duration-300 whitespace-nowrap mt-4 " +
                dmsansfont
              }
            >
              Back to homepage
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Error;
