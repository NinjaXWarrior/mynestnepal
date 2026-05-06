
"use client";

import Image from "next/image";
import ContactButton from "../ui/Button";
import { useState } from "react";
import Modal from "../modals/quotemodal";
import { ArrowUpRight } from "lucide-react";


export default function HeroSection() {

  const [showQuoteModal, setShowQuoteModal] = useState(false);
  return (
    <section className="bg-white px-4 sm:px-5 py-4 sm:py-5 3xl:py-16 text-center">

      <h1
        className=" font-helvetica-display font-medium text-3xl sm:text-4xl 3xl:text-[52px] leading-tight md:leading-tight tracking-[-0.02em] text-google-gradient my-4"
      >
        Google Workspace
      </h1>

      <Image
        src="/ads/icon.png"
        alt="Google Workspace Icon"
        width={246}
        height={36}
        className="mx-auto py-4 3xl:py-6 w-[180px] md:w-[246px]"
      />

      <p className=" mt-2 3xl:mt-12 font-helvetica-display font-medium text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[40px] leading-tight tracking-[-0.015em] text-gray-900 max-w-5xl mx-auto ">
        <span className="text-google-blue">किन केही </span>
        Businesses efficiently
        <span className="text-google-blue"> चल्छन्, र केही </span>
        daily operations मा struggle
        <span className="text-google-blue"> गर्छन्</span>?
      </p>

      <div className="mt-8 sm:mt-10 inline-block md:hidden">
        <Image
          src="/ads/coupon.svg"
          alt="Special Discount Ticket"
          width={250}
          height={80}
          className="w-[200px] sm:w-[230px] md:w-[250px] lg:w-[300px] drop-shadow-md"
          priority
        />
      </div>

      <p className="mt-3 2xl:mt-4 text-base sm:text-lg md:text-xl text-gray-900 max-w-3xl mx-auto font-helvetica-display">
        Reason luck, ads वा team size होइन. Reason हो right partner with right tools.
      </p>

      <div className="mt-8 hidden mx-auto  justify-center items-center  md:flex sm:mt-10 ">
        <Image
          src="/ads/coupon.svg"
          alt="Special Discount Ticket"
          width={250}
          height={80}
          className="w-[200px] sm:w-[230px] md:w-[250px] lg:w-[300px] drop-shadow-md"
          priority
        />
      </div>

      <div className="hidden max-w-7xl mx-auto md:block">
        <p className="mt-5 3xl:mt-10 text-base sm:text-lg md:text-xl text-gray-900 max-w-3xl mx-auto font-helvetica-display">
          Everything Your Business Needs to Work Smarter. A complete Google Workspace setup done right by Nest Nepal.
        </p>

        <div className="mt-5 3xl:mt-10 flex flex-col  sm:flex-row max-w-lg mx-auto justify-center gap-4 sm:gap-5 md:gap-7">

          <ContactButton
            variant="green"
            size="pill"
            className="px-5 py-2 text-sm sm:text-base md:text-lg min-w-[150px] sm:min-w-[170px] shadow-sm"
          />

            <ContactButton
              variant="solidBlue"
              size="big"
              href="#contact"
              iconSrc={null}
              text={
                <div className="flex gap-2 items-center group">
                  Get a quotation{" "}
                  <span className="inline-block text-sm sm:text-base md:text-lg font-light group-hover:rotate-45 transition-all  translate-y-[-1px] leading-none">
                    <ArrowUpRight />
                  </span>
                </div>
              }
              className="px-5 py-2 text-sm sm:text-base md:text-lg min-w-[150px] sm:min-w-[170px] shadow-sm flex items-center justify-center gap-1.5 sm:gap-2"
              onClick={() => null}
            />

        </div>

      </div>

      {showQuoteModal && <Modal isModalOpen={showQuoteModal} setIsModalOpen={() => setShowQuoteModal(false)} />}    </section>
  );
}