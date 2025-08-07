import { dmsansfont } from "@/components/font/dmsans";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import { Phone } from "lucide-react";
import { Mail } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const CustomizedSolution = () => {
  return (
    <div className="my-12 container">
      <div className="bg-gradient-to-r from-[#0EC56A] to-[#0B9953] grid grid-cols-1 xl:grid-cols-2 rounded-xl">
        <div className="flex flex-col justify-center items-start p-10">
          <div>
            <h2
              className={
                " font-semibold text-[22px] sm:text-4xl sm:leading-[44px] md:leading-[60px] text-white py-2 " +
                poppinsfont
              }
            >
              Need a customized solution ?
            </h2>
            <p
              className={
                "text-sm sm:text-base leading-8 text-white pt-2 pb-4 max-w-[600px] font-[300] " +
                dmsansfont
              }
            >
              Every business has unique needs, and we’re here to help! Whether
              you require tailored hosting configurations, custom cloud
              solutions, or specific integrations, our experts can craft a
              solution that fits your requirements.
            </p>

            <div
              className={
                "my-4 flex gap-6 font-semibold text-sm leading-7 text-center items-center whitespace-nowrap flex-wrap " +
                poppinsfont
              }
            >
              {/* <Link
                href="tel:+977-9815-1111-99"
                className="flex gap-2 text-[#1F1F1F] bg-white rounded-md px-8 py-2 justify-center items-center hover:scale-[1.03] transition-all duration-300 ease-in-out"
                aria-label="Call us at +977-9815-1111-99"
              >
                Call us <ArrowRight size={20} aria-hidden="true" />
              </Link> */}
              <Button
                href="tel:+977-9815-1111-99"
                className="flex gap-2 items-center justify-center"
                variant="whitebg"
              >
                Call us <ArrowRight size={20} aria-hidden="true" />
              </Button>
              <div className="min-w-[1px] min-h-[60px] h-full bg-white hidden md:block"></div>
              <div className="min-h-[1px] w-full bg-white block md:hidden"></div>
              <div className="flex flex-col items-start justify-center text-white font-[400]">
                <div
                  aria-label="Email support at support@nestnepal.com"
                  className="flex items-center justify-start gap-1.5"
                >
                  <Mail size={16} aria-hidden="true" />
                  support@nestnepal.com
                </div>
                <div
                  aria-label="Call us at +977-9815-1111-99"
                  className="flex items-center justify-start gap-1"
                >
                  <Phone aria-hidden="true" size={16} />
                  +977-9815-1111-99
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden xl:flex justify-end items-end ">
          <Image
            src="/images/optimized/zoho-bigin/saleschat.png"
            height={361}
            width={650}
            alt="Sales Chat"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default CustomizedSolution;
