"use client";

import React from "react";
import { poppinsfont } from "@/components/font/poppins";
import tosData from "./tosData.json";
import Link from "next/link";
import { useEffect } from "react";
import { useRef } from "react";
import { useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(null);
  const useEffectRef = useRef(false);

  useEffect(() => {
    if (!useEffectRef.current) {
      tosData.sort((a, b) => {
        let dateA = new Date(a.updatedDate);
        let dateB = new Date(b.updatedDate);
        return dateB - dateA;
      });

      setCurrentIndex(0);

      console.log(tosData);
      useEffectRef.current = true;
    }
  }, []);

  return (
    <div>
      <section>
        <div
          className={
            "text-3xl md:text-5xl font-[600] text-[#E3E3E3] bg-[#1818B3] flex items-center justify-center flex-col text-center py-10 md:py-[84px] bg-[url(/images/other/journeybg.png)] bg-bottom bg-no-repeat bg-contain " +
            poppinsfont
          }
        >
          <div className="container">
            <h1>Terms and Conditions</h1>
            <div
              className={
                "font-[400] text-[16px] mt-8 pb-4 leading-6 " + poppinsfont
              }
            >
              Please read this agreement carefully, as it contains important
              information regarding your legal rights and remedies.
            </div>
          </div>
        </div>
        <div className="container flex flex-row flex-wrap my-10">
          <div
            className={
              "basis-full md:basis-3/12 w-full rounded-[8px] border-[1px] border-[#1818B3] h-fit p-5 flex flex-col items-start justify-center gap-4 text-[16px] text-[#393939] " +
              poppinsfont
            }
          >
            <Link
              href="/terms-of-service"
              className="font-[600] text-[#1818B3]"
            >
              Terms of Services
            </Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/refund-policy">Refund Policy</Link>
            <Link href="/moneyback">MoneyBack Policy</Link>
            <Link href="/affiliate-terms">Affiliate Terms</Link>
          </div>
          <div className="hidden md:block basis-1/12"></div>
          <div className="basis-full md:basis-8/12 mt-8 md:mt-0">
            {currentIndex !== null ? (
              <div>
               
                {currentIndex !== null &&
                  tosData[currentIndex].data.map((data, index) => (
                    <div key={index}>
                      <h2
                        className="font-semibold text-lg text-[#242424] mt-6"
                        dangerouslySetInnerHTML={{ __html: data.title }}
                      ></h2>
                      <p
                        className="font-light text-[#212529] text-sm mt-2"
                        dangerouslySetInnerHTML={{ __html: data.description }}
                      ></p>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="w-full min-h-[40vh] md:min-h-[50vh] flex items-center justify-center">
                <ClipLoader size={32} />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
