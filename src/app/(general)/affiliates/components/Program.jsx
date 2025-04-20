"use client"

import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Program = () => {
  return (
    <section className="container flex flex-col md:flex-row items-center justify-between py-12 bg-white">
      <div className="grid lg:grid-cols-2 w-full">
        <div className="space-y-6">
          <p
            className={
              "font-[600] text-base lg:text-[22px] text-[#0166FF] " +
              poppinsfont
            }
          >
            We set the Standard!
          </p>
          <h2
            className={
              "font-[600] text-3xl lg:text-4xl leading-[40px] lg:leading-[50px] text-[#010101] max-w-[524px] " +
              poppinsfont
            }
          >
            Why we are the Best Affiliate Program in Nepal ?
          </h2>

          <ul className="space-y-6">
            {[
              "We do take care of your efforts.",
              "We never compromise on quality.",
              "Free ready-made templates just for you.",
              "You can earn limitlessly.",
            ].map((text, index) => (
              <li key={index} className="flex items-center gap-3">
                <div className="">
                  <Image
                    src="/images/optimized/affiliates/like.png"
                    width={44}
                    height={44}
                    alt=""
                    className="min-h-[44px] min-w-[44px]"
                  />
                </div>
                <p
                  className={
                    "font-[500] text-lg lg:text-xl leading-8 text-[#010101] " +
                    poppinsfont
                  }
                >
                  {text}
                </p>
              </li>
            ))}
          </ul>
          {/* <Link href="/contact"> */}
          <button
            onClick={() => {
              window?.$chatwoot.toggle();
            }}
            className={
              "bg-gradient-to-r from-[#3160F0] to-[#4A84F1] text-sm text-white font-medium text-[14.5px] py-3 rounded-sm px-6 hover:scale-[1.03] transition-all duration-300 ease-in-out " +
              dmsansfont
            }
          >
            Contact Us Now
          </button>
          {/* </Link> */}
        </div>

        <div className="hidden lg:flex justify-center w-full ">
          <Image
            src="/images/optimized/affiliates/programimage.png"
            height={604}
            width={411}
            alt="Affiliate Representative"
            className="rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Program;
