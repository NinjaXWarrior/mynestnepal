import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import { Phone } from "lucide-react";
import { Mail } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Solutions = () => {
  return (
    <div className="my-12 container">
      <div className="bg-[#BFD8FF] grid grid-cols-1 xl:grid-cols-2 rounded-xl">
        <div className="flex flex-col justify-center items-start p-10">
          <div>
            <h2
              className={
                "font-semibold text-[22px] sm:text-4xl lg:text-[52px] sm:leading-[44px] md:leading-[60px] text-[#194589] py-2 " +
                poppinsfont
              }
            >
              Let’s work together
            </h2>
            <p
              className={
                "text-sm sm:text-base lg:text-lg text-[#194589] leading-8 sm:pt-2 pb-4 max-w-[600px] font-[300] " +
                dmsansfont
              }
            >
              Our expert support team is available 24/7 to assist you—guiding
              you to the best hosting solution for your needs. Don’t hesitate to
              contact us anytime!
            </p>

            <div
              className={
                "my-4 flex gap-6 font-semibold text-sm leading-7 text-center items-center whitespace-nowrap flex-wrap " +
                poppinsfont
              }
            >
              {/* <Link
                href="tel:+977-9815-1111-99"
                className="flex gap-2 text-[#194589] bg-white rounded-md px-8 py-2 justify-center items-center hover:scale-[1.03] transition-all duration-300 ease-in-out"
                aria-label="Call us at +977 9815 1111 99"
              >
                Message Us <ArrowRight aria-hidden="true" size={20} />
              </Link> */}
              <Button
                variant="whitebg"
                href="tel:+977-9815-1111-99"
                aria-label="Call us at +977 9815 1111 99"
                className="flex gap-2 items-center justify-center"
              >
                Message Us <ArrowRight aria-hidden="true" size={20} />
              </Button>
              <div className="min-w-[1px] min-h-[60px] h-full bg-white hidden md:block"></div>
              <div className="min-h-[1px] w-full bg-white block md:hidden"></div>
              <div
                role="contentinfo"
                aria-label="Contact information"
                className="flex flex-col items-start justify-center text-[#194589] font-[400]"
              >
                <div className="flex items-center justify-start gap-1.5">
                  <Mail size={16} aria-hidden="true" />
                  support@nestwebhost.com
                </div>
                <div className="flex items-center justify-start gap-1">
                  <Phone size={16} aria-hidden="true" />
                  +977-9815-1111-99
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden xl:flex justify-center items-end py-2 ">
          <Image
            src="/images/optimized/copilot/customizedsolutionimage.png"
            height={361}
            width={490}
            alt="Sales Chat"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Solutions;
